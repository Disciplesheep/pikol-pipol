/**
 * Authentication service — wraps Firebase Auth.
 * All auth mutations go through here so swapping providers
 * (e.g. Firebase → Supabase) only requires changes in this file.
 */
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  type User,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './firebase';
import { RATING_START } from '@/utils/rating';
import type { Player } from '@/types';

// ── Auth operations ──────────────────────────────────────────────────────────

export async function registerWithEmail(email: string, password: string, displayName: string): Promise<User> {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(user, { displayName });
  await createPlayerProfile(user, displayName);
  return user;
}

export async function loginWithEmail(email: string, password: string): Promise<User> {
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  return user;
}

export async function loginWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  const { user } = await signInWithPopup(auth, provider);
  // Create profile if first sign-in
  const exists = await getDoc(doc(db, 'players', user.uid));
  if (!exists.exists()) {
    await createPlayerProfile(user, user.displayName ?? 'Player');
  }
  return user;
}

export async function signOut(): Promise<void> {
  await firebaseSignOut(auth);
}

export async function resetPassword(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email);
}

export function onAuthChange(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

// ── Player profile creation ──────────────────────────────────────────────────

async function createPlayerProfile(user: User, name: string): Promise<void> {
  const profile: Omit<Player, 'id'> & { createdAt: ReturnType<typeof serverTimestamp> } = {
    name,
    avatar:       name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
    rating:       RATING_START,
    skillLevel:   'Beginner',
    wins:         0,
    losses:       0,
    totalMatches: 0,
    joinedAt:     new Date().toISOString(),
    location:     '',
    createdAt:    serverTimestamp(),
  };
  await setDoc(doc(db, 'players', user.uid), profile);
}

export async function getPlayerProfile(uid: string): Promise<Player | null> {
  const snap = await getDoc(doc(db, 'players', uid));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Player;
}

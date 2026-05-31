import {
  collection, doc, getDoc, getDocs, updateDoc,
  query, orderBy, limit, where,
  type QueryDocumentSnapshot,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Player } from '@/types';

const COL = 'players';

export async function getPlayer(id: string): Promise<Player | null> {
  const snap = await getDoc(doc(db, COL, id));
  return snap.exists() ? ({ id: snap.id, ...snap.data() } as Player) : null;
}

export async function getLeaderboard(n = 20): Promise<Player[]> {
  const q = query(collection(db, COL), orderBy('rating', 'desc'), limit(n));
  const snap = await getDocs(q);
  return snap.docs.map((d: QueryDocumentSnapshot) => ({ id: d.id, ...d.data() } as Player));
}

export async function searchPlayersByName(name: string): Promise<Player[]> {
  const q = query(
    collection(db, COL),
    where('name', '>=', name),
    where('name', '<=', name + '\uf8ff'),
    limit(10),
  );
  const snap = await getDocs(q);
  return snap.docs.map((d: QueryDocumentSnapshot) => ({ id: d.id, ...d.data() } as Player));
}

export async function updatePlayerRating(playerId: string, newRating: number): Promise<void> {
  await updateDoc(doc(db, COL, playerId), { rating: newRating, updatedAt: new Date().toISOString() });
}

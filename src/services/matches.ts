import {
  collection, doc, addDoc, getDoc, getDocs, updateDoc,
  query, where, orderBy, limit, serverTimestamp,
  type QueryDocumentSnapshot,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Match } from '@/types';

const COL = 'matches';

export async function createMatch(match: Omit<Match, 'id'>): Promise<string> {
  const ref = await addDoc(collection(db, COL), { ...match, createdAt: serverTimestamp() });
  return ref.id;
}

export async function getMatch(id: string): Promise<Match | null> {
  const snap = await getDoc(doc(db, COL, id));
  return snap.exists() ? ({ id: snap.id, ...snap.data() } as Match) : null;
}

export async function getUpcomingMatchesForPlayer(playerId: string): Promise<Match[]> {
  const q = query(
    collection(db, COL),
    where('status', 'in', ['scheduled', 'live']),
    where('playerIds', 'array-contains', playerId),
    orderBy('scheduledAt', 'asc'),
    limit(10),
  );
  const snap = await getDocs(q);
  return snap.docs.map((d: QueryDocumentSnapshot) => ({ id: d.id, ...d.data() } as Match));
}

export async function updateMatchScore(
  matchId: string, team1Score: number, team2Score: number,
  status: Match['status'], winnerId?: string,
): Promise<void> {
  await updateDoc(doc(db, COL, matchId), {
    'team1.score': team1Score, 'team2.score': team2Score, status,
    ...(winnerId ? { winnerId } : {}),
    updatedAt: serverTimestamp(),
  });
}

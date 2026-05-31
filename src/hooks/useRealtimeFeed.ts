/**
 * useRealtimeFeed — subscribes to the social feed in real time.
 * Mock mode: returns static feed. Production: Firestore onSnapshot.
 */
import { useEffect, useState } from 'react';
import type { FeedItem } from '@/types';
import { MOCK_FEED } from '@/data/mockFeed';

const MOCK_MODE = false;

export function useRealtimeFeed(limit = 20) {
  const [items,   setItems]   = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState<string | null>(null);

  useEffect(() => {
    if (MOCK_MODE) {
      setItems(MOCK_FEED.slice(0, limit));
      setLoading(false);
      return;
    }

    let active = true;

    import('firebase/firestore').then(({ collection, query, orderBy, limit: fsLimit, onSnapshot }) =>
      import('@/services/firebase').then(({ db }) => {
        if (!active) return;

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const q = query(
          collection(db, 'feed'),
          orderBy('createdAt', 'desc'),
          fsLimit(limit),
        );

        const unsub = onSnapshot(
          q,
          (snap: import('firebase/firestore').QuerySnapshot) => {
            if (!active) return;
            const newItems = snap.docs.map((d: import('firebase/firestore').QueryDocumentSnapshot) => ({ id: d.id, ...d.data() } as FeedItem));
            setItems(newItems);
            setLoading(false);
          },
          (err: Error) => {
            if (!active) return;
            setError(err.message);
            setLoading(false);
          },
        );

        return () => { active = false; unsub(); };
      })
    );

    return () => { active = false; };
  }, [limit]);

  return { items, loading, error };
}


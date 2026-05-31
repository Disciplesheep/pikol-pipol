import { useState, useEffect } from 'react';
import { MOCK_NOTIFICATIONS } from '@/data/mockNotifications';

export function useUnreadCount(): number {
  const [count, setCount] = useState(
    MOCK_NOTIFICATIONS.filter(n => !n.read).length,
  );

  useEffect(() => {
    // TODO: subscribe to Firestore notifications/{uid}/items where read == false
    // const unsub = onSnapshot(q, snap => setCount(snap.size));
    // return unsub;
    void setCount; // suppress unused warning until Firestore is wired
  }, []);

  return count;
}

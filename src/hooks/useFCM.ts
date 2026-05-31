/**
 * Firebase Cloud Messaging — push notification setup.
 *
 * Handles:
 *  - Requesting notification permission
 *  - Getting FCM token and saving to Firestore (for server-side sends)
 *  - Handling foreground messages
 *
 * On native (Capacitor): use @capacitor/push-notifications instead.
 * This hook handles the web PWA case only.
 *
 * TODO: Add VITE_FIREBASE_VAPID_KEY to .env.local
 */
import { useEffect, useCallback, useState } from 'react';
import { useIsNative } from './usePlatform';
import { useAuthStore } from '@/store/authStore';

export type NotificationPermission = 'default' | 'granted' | 'denied';

export function useFCM() {
  const isNative = useIsNative();
  const user     = useAuthStore(s => s.user);
  const [permission, setPermission] = useState<NotificationPermission>(
    typeof Notification !== 'undefined' ? Notification.permission : 'default',
  );
  const [token, setToken] = useState<string | null>(null);

  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (isNative) {
      // On native, permission is handled by @capacitor/push-notifications
      // See: https://capacitorjs.com/docs/apis/push-notifications
      console.info('[FCM] Native: use @capacitor/push-notifications');
      return false;
    }

    if (!('Notification' in window)) {
      console.warn('[FCM] Notifications not supported');
      return false;
    }

    const result = await Notification.requestPermission();
    setPermission(result);
    return result === 'granted';
  }, [isNative]);

  const getToken = useCallback(async (): Promise<string | null> => {
    if (permission !== 'granted' || !user) return null;

    try {
      const { getMessaging, getToken: getFCMToken } = await import('firebase/messaging');
      const { default: app } = await import('@/services/firebase');
      const messaging = getMessaging(app);

      const fcmToken = await getFCMToken(messaging, {
        vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
      });

      if (fcmToken) {
        setToken(fcmToken);
        // Save token to Firestore so the server can send targeted pushes
        const firestoreModule = await import('firebase/firestore');
        const { doc, setDoc } = firestoreModule;
        const { db } = await import('@/services/firebase');
        await setDoc(
          doc(db, 'players', user.uid, 'fcmTokens', fcmToken),
          { token: fcmToken, platform: 'web', createdAt: new Date().toISOString() },
          { merge: true },
        );
        return fcmToken;
      }
    } catch (err) {
      console.error('[FCM] Failed to get token:', err);
    }
    return null;
  }, [permission, user]);

  // Auto-register when permission is granted and user is signed in
  useEffect(() => {
    if (permission === 'granted' && user && !token) {
      getToken();
    }
  }, [permission, user, token, getToken]);

  return { permission, token, requestPermission, getToken };
}


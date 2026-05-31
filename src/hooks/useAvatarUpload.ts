/**
 * useAvatarUpload — pick + upload a profile photo.
 * Native: uses @capacitor/camera for photo picker.
 * Web:    uses <input type="file"> via a hidden input ref.
 * Storage: Firebase Storage → public URL saved to player document.
 */
import { useState, useRef, useCallback } from 'react';
import { useIsNative } from './usePlatform';
import { useAuthStore } from '@/store/authStore';

export interface AvatarUploadState {
  uploading:   boolean;
  progress:    number;   // 0–100
  preview:     string | null;
  error:       string | null;
}

export function useAvatarUpload() {
  const isNative = useIsNative();
  const user     = useAuthStore(s => s.user);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [state, setState] = useState<AvatarUploadState>({
    uploading: false, progress: 0, preview: null, error: null,
  });

  const pickAndUpload = useCallback(async () => {
    if (!user) return;

    let dataUrl: string | null = null;

    if (isNative) {
      // ── Native: Capacitor Camera ────────────────────────────────────────
      try {
        const { Camera, CameraResultType, CameraSource } = await import('@capacitor/camera');
        const photo = await Camera.getPhoto({
          quality:      85,
          resultType:   CameraResultType.DataUrl,
          source:       CameraSource.Photos,
          allowEditing: true,
          width:        400,
          height:       400,
        });
        dataUrl = photo.dataUrl ?? null;
      } catch {
        setState(p => ({ ...p, error: 'Camera cancelled' }));
        return;
      }
    } else {
      // ── Web: file input ──────────────────────────────────────────────────
      dataUrl = await new Promise((resolve) => {
        const input = document.createElement('input');
        input.type   = 'file';
        input.accept = 'image/*';
        input.onchange = () => {
          const file = input.files?.[0];
          if (!file) { resolve(null); return; }
          const reader = new FileReader();
          reader.onload = e => resolve(e.target?.result as string ?? null);
          reader.readAsDataURL(file);
        };
        input.click();
      });
    }

    if (!dataUrl) return;

    setState(p => ({ ...p, uploading: true, preview: dataUrl, error: null, progress: 0 }));

    try {
      // ── Upload to Firebase Storage ─────────────────────────────────────
      const { ref, uploadString, getDownloadURL } = await import('firebase/storage');
      const { storage } = await import('@/services/firebase');
      const firestoreModule = await import('firebase/firestore');
      const { doc, updateDoc } = firestoreModule;
      const { db } = await import('@/services/firebase');

      const storageRef = ref(storage, `avatars/${user.uid}.jpg`);
      const snap       = await uploadString(storageRef, dataUrl, 'data_url');
      const url        = await getDownloadURL(snap.ref);

      // Save URL to player document
      await updateDoc(doc(db, 'players', user.uid), { photoURL: url });

      setState(p => ({ ...p, uploading: false, progress: 100 }));
    } catch (err) {
      setState(p => ({
        ...p,
        uploading: false,
        error: err instanceof Error ? err.message : 'Upload failed',
      }));
    }
  }, [isNative, user]);

  return { ...state, pickAndUpload, inputRef };
}


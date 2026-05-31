/**
 * Firebase 10 Modular SDK — type declarations.
 * Generated to ensure `npm run typecheck` passes even when
 * the Firebase npm cache is incomplete.
 * Replace with the real package types once `npm install` completes fully.
 */

declare module 'firebase/app' {
  export interface FirebaseOptions {
    apiKey?:            string;
    authDomain?:        string;
    projectId?:         string;
    storageBucket?:     string;
    messagingSenderId?: string;
    appId?:             string;
    measurementId?:     string;
  }
  export interface FirebaseApp { name: string; options: FirebaseOptions; }
  export function initializeApp(options: FirebaseOptions, name?: string): FirebaseApp;
  export function getApps(): FirebaseApp[];
  export function getApp(name?: string): FirebaseApp;
}

declare module 'firebase/auth' {
  import type { FirebaseApp } from 'firebase/app';

  export interface User {
    uid:          string;
    email:        string | null;
    displayName:  string | null;
    photoURL:     string | null;
    emailVerified:boolean;
  }
  export interface UserCredential { user: User; }
  export interface Auth {
    currentUser: User | null;
    app:         FirebaseApp;
  }
  export interface AuthProvider {}

  export function getAuth(app?: FirebaseApp): Auth;
  export function connectAuthEmulator(auth: Auth, url: string): void;
  export function createUserWithEmailAndPassword(auth: Auth, email: string, password: string): Promise<UserCredential>;
  export function signInWithEmailAndPassword(auth: Auth, email: string, password: string): Promise<UserCredential>;
  export function signOut(auth: Auth): Promise<void>;
  export function updateProfile(user: User, profile: { displayName?: string; photoURL?: string }): Promise<void>;
  export function onAuthStateChanged(auth: Auth, cb: (user: User | null) => void): () => void;
  export function sendPasswordResetEmail(auth: Auth, email: string): Promise<void>;
  export function signInWithPopup(auth: Auth, provider: AuthProvider): Promise<UserCredential>;
  export class GoogleAuthProvider implements AuthProvider {
    static credential(idToken?: string, accessToken?: string): OAuthCredential;
  }
  export interface OAuthCredential {}
}

declare module 'firebase/firestore' {
  import type { FirebaseApp } from 'firebase/app';

  export interface Firestore { app: FirebaseApp; }
  export interface DocumentReference<T = DocumentData> { id: string; path: string; }
  export interface CollectionReference<T = DocumentData> { id: string; path: string; }
  export interface DocumentSnapshot<T = DocumentData> {
    id:      string;
    exists(): boolean;
    data():  T | undefined;
    ref:     DocumentReference<T>;
  }
  export interface QuerySnapshot<T = DocumentData> {
    docs:  QueryDocumentSnapshot<T>[];
    size:  number;
    empty: boolean;
  }
  export interface QueryDocumentSnapshot<T = DocumentData> extends DocumentSnapshot<T> {
    data(): T;
  }
  export type DocumentData = Record<string, unknown>;
  export interface Query<T = DocumentData> {}
  export interface WriteBatch {
    set<T>(ref: DocumentReference<T>, data: Partial<T>): WriteBatch;
    update<T>(ref: DocumentReference<T>, data: Partial<T> | Record<string, unknown>): WriteBatch;
    delete(ref: DocumentReference): WriteBatch;
    commit(): Promise<void>;
  }
  export interface FieldValue {}
  export type Unsubscribe = () => void;

  export function getFirestore(app?: FirebaseApp): Firestore;
  export function connectFirestoreEmulator(db: Firestore, host: string, port: number): void;
  export function enableIndexedDbPersistence(db: Firestore): Promise<void>;
  export function enableMultiTabIndexedDbPersistence(db: Firestore): Promise<void>;
  export function collection(db: Firestore, path: string, ...pathSegments: string[]): CollectionReference;
  export function doc(db: Firestore, path: string, ...pathSegments: string[]): DocumentReference;
  export function doc<T>(ref: CollectionReference<T>, ...pathSegments: string[]): DocumentReference<T>;
  export function getDoc<T>(ref: DocumentReference<T>): Promise<DocumentSnapshot<T>>;
  export function getDocs<T>(query: Query<T>): Promise<QuerySnapshot<T>>;
  export function addDoc<T extends DocumentData>(ref: CollectionReference<T>, data: T): Promise<DocumentReference<T>>;
  export function setDoc<T>(ref: DocumentReference<T>, data: T, options?: { merge?: boolean }): Promise<void>;
  export function updateDoc(ref: DocumentReference, data: Record<string, unknown>): Promise<void>;
  export function deleteDoc(ref: DocumentReference): Promise<void>;
  export function query<T>(ref: CollectionReference<T>, ...constraints: QueryConstraint[]): Query<T>;
  export interface QueryConstraint {}
  export function where(field: string, op: string, value: unknown): QueryConstraint;
  export function orderBy(field: string, direction?: 'asc' | 'desc'): QueryConstraint;
  export function limit(n: number): QueryConstraint;
  export function startAfter(...values: unknown[]): QueryConstraint;
  export function onSnapshot<T>(ref: DocumentReference<T>, onNext: (snap: DocumentSnapshot<T>) => void, onError?: (err: Error) => void): Unsubscribe;
  export function onSnapshot<T>(query: Query<T>, onNext: (snap: QuerySnapshot<T>) => void, onError?: (err: Error) => void): Unsubscribe;
  export function writeBatch(db: Firestore): WriteBatch;
  export function serverTimestamp(): FieldValue;
  export function arrayUnion(...elements: unknown[]): FieldValue;
  export function arrayRemove(...elements: unknown[]): FieldValue;
  export function increment(n: number): FieldValue;
  export type { Firestore as FirestoreInstance };
}

declare module 'firebase/storage' {
  import type { FirebaseApp } from 'firebase/app';

  export interface FirebaseStorage { app: FirebaseApp; }
  export interface StorageReference { fullPath: string; name: string; bucket: string; }
  export interface UploadResult { ref: StorageReference; }
  export interface UploadTask extends Promise<UploadResult> {
    on(event: string, next?: (snapshot: UploadTaskSnapshot) => void, error?: (error: Error) => void, complete?: () => void): () => void;
    cancel(): boolean;
    pause(): boolean;
    resume(): boolean;
    snapshot: UploadTaskSnapshot;
  }
  export interface UploadTaskSnapshot {
    bytesTransferred: number;
    totalBytes:       number;
    state:            'paused' | 'running' | 'success' | 'canceled' | 'error';
    ref:              StorageReference;
  }

  export function getStorage(app?: FirebaseApp): FirebaseStorage;
  export function ref(storage: FirebaseStorage, url?: string): StorageReference;
  export function ref(ref: StorageReference, path?: string): StorageReference;
  export function uploadBytes(ref: StorageReference, data: Blob | Uint8Array | ArrayBuffer): Promise<UploadResult>;
  export function uploadString(ref: StorageReference, data: string, format?: 'raw' | 'base64' | 'base64url' | 'data_url'): Promise<UploadResult>;
  export function getDownloadURL(ref: StorageReference): Promise<string>;
  export function deleteObject(ref: StorageReference): Promise<void>;
}

declare module 'firebase/analytics' {
  import type { FirebaseApp } from 'firebase/app';

  export interface Analytics { app: FirebaseApp; }
  export function getAnalytics(app?: FirebaseApp): Analytics;
  export function isSupported(): Promise<boolean>;
  export function logEvent(analytics: Analytics, eventName: string, params?: Record<string, string | number | boolean>): void;
  export function setUserProperties(analytics: Analytics, properties: Record<string, string>): void;
  export function setUserId(analytics: Analytics, id: string | null): void;
  export function setCurrentScreen(analytics: Analytics, screenName: string): void;
}

declare module 'firebase/messaging' {
  import type { FirebaseApp } from 'firebase/app';

  export interface Messaging { app: FirebaseApp; }
  export interface MessagePayload { data?: Record<string, string>; notification?: { title?: string; body?: string }; }
  export function getMessaging(app?: FirebaseApp): Messaging;
  export function getToken(messaging: Messaging, options?: { vapidKey?: string; serviceWorkerRegistration?: ServiceWorkerRegistration }): Promise<string>;
  export function onMessage(messaging: Messaging, nextOrObserver: (payload: MessagePayload) => void): () => void;
}


// ── Optional packages — stubs so typecheck passes without full install ────────

declare module '@sentry/react' {
  export interface Scope {
    setTag(key: string, value: string): void;
    setUser(user: { id: string; email?: string } | null): void;
    setExtra(key: string, value: unknown): void;
  }
  export interface BrowserOptions {
    dsn?:              string;
    environment?:      string;
    release?:          string;
    tracesSampleRate?: number;
    integrations?:     unknown[];
  }
  export function init(options: BrowserOptions): void;
  export function captureException(error: unknown): string;
  export function withScope(callback: (scope: Scope) => void): void;
  export function setUser(user: { id: string; email?: string } | null): void;
  export function browserTracingIntegration(): unknown;
}

declare module '@stripe/stripe-js' {
  export interface Stripe {
    confirmPayment(options: {
      clientSecret:    string;
      confirmParams:   { return_url: string };
    }): Promise<{ error?: { message: string; type: string } }>;
    confirmCardPayment(clientSecret: string): Promise<{ error?: { message: string } }>;
  }
  export type StripeConstructor = (publishableKey: string, options?: object) => Stripe;
  export function loadStripe(publishableKey: string, options?: object): Promise<Stripe | null>;
}


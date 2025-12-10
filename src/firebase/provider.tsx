'use client';
import type { FirebaseApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';
import { createContext, useContext, useMemo } from 'react';

type Firebase = {
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
};

const FirebaseContext = createContext<Firebase | undefined>(undefined);

/**
 * Provides the Firebase context to the application.
 */
export function FirebaseProvider({
  children,
  ...firebase
}: React.PropsWithChildren<Firebase>) {
  const value = useMemo(() => firebase, [firebase]);
  return (
    <FirebaseContext.Provider value={value}>{children}</FirebaseContext.Provider>
  );
}

/**
 * Returns the Firebase context, which includes the app, auth, and firestore.
 *
 * This hook is useful when you need to access multiple Firebase services at
 * once. For example, when you need to use both auth and firestore.
 *
 * If you only need to access a single service, you can use the more specific
 * hooks like `useFirebaseApp`, `useAuth`, and `useFirestore`.
 *
 * This hook must be used within a `FirebaseProvider`.
 */
export function useFirebase() {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
}

/**
 * Returns the Firebase app instance.
 * This hook must be used within a `FirebaseProvider`.
 */
export function useFirebaseApp() {
  return useFirebase().app;
}

/**
 * Returns the Firebase auth instance.
 * This hook must be used within a `FirebaseProvider`.
 */
export function useAuth() {
  return useFirebase().auth;
}

/**
 * Returns the Firebase firestore instance.
 * This hook must be used within a `FirebaseProvider`.
 */
export function useFirestore() {
  return useFirebase().firestore;
}

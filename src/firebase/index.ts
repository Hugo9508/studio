import { getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

import { firebaseConfig } from './config';
import {
  useCollection,
  useCollectionOnce,
  useCollectionRef,
} from './firestore/use-collection';
import { useDoc, useDocOnce, useDocRef } from './firestore/use-doc';
import {
  FirebaseProvider,
  useAuth,
  useFirebase,
  useFirebaseApp,
  useFirestore,
} from './provider';
import { FirebaseClientProvider } from './client-provider';
import { useUser } from './auth/use-user';

/**
 * Initializes the Firebase app, returning the app, auth, and firestore instances.
 *
 * This function is idempotent, meaning it will only initialize the app once.
 */
export function initializeFirebase() {
  const apps = getApps();
  const app = apps.length > 0 ? apps[0] : initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const firestore = getFirestore(app);

  return { app, auth, firestore };
}

export {
  // React Context
  FirebaseProvider,
  FirebaseClientProvider,
  // Hooks
  useCollection,
  useCollectionOnce,
  useCollectionRef,
  useDoc,
  useDocOnce,
  useDocRef,
  useUser,
  useFirebase,
  useFirebaseApp,
  useFirestore,
  useAuth,
};

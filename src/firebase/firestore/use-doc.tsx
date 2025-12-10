'use client';
import type { DocumentData, DocumentReference } from 'firebase/firestore';
import { useDocument as useDocHook } from 'react-firebase-hooks/firestore';

/**
 * A hook to get a real-time stream of a document.
 *
 * This hook must be used within a `FirebaseProvider`.
 *
 * @param docRef The document reference to stream.
 * @returns The document snapshot, a loading boolean, and any error.
 *
 * @example
 * ```tsx
 * import { doc } from 'firebase/firestore';
 * import { useFirestore, useDoc } from '@/firebase';
 *
 * function MyComponent() {
 *   const firestore = useFirestore();
 *   const docRef = doc(firestore, 'my-collection', 'my-doc');
 *   const [snapshot, loading, error] = useDoc(docRef);
 *
 *   // ...
 * }
 * ```
 */
export function useDoc(docRef: DocumentReference) {
  return useDocHook(docRef);
}

/**
 * A hook to get a document once.
 *
 * This hook must be used within a `FirebaseProvider`.
 *
 * @param docRef The document reference to get.
 * @returns The document snapshot, a loading boolean, and any error.
 *
 * @example
 * ```tsx
 * import { doc } from 'firebase/firestore';
 * import { useFirestore, useDocOnce } from '@/firebase';
 *
 * function MyComponent() {
 *   const firestore = useFirestore();
 *   const docRef = doc(firestore, 'my-collection', 'my-doc');
 *   const [snapshot, loading, error] = useDocOnce(docRef);
 *
 *   // ...
 * }
 * ```
 */
export function useDocOnce(docRef: DocumentReference) {
  return useDocHook(docRef, { once: true });
}

/**
Read more here:
https://github.com/CSFrequency/react-firebase-hooks/tree/master/firestore#usedocument
*/

/**
 * A hook to get the reference to a document.
 *
 * This hook must be used within a `FirebaseProvider`.
 *
 * @param path The path to the document.
 * @param pathSegments The path segments to the document.
 * @returns The document reference.
 *
 * @example
 * ```tsx
 * import { useDocRef } from '@/firebase';
 *
 * function MyComponent() {
 *  const docRef = useDocRef('my-collection', 'my-doc');
 *
 * return (...);
 * }
 * ```
 */
export function useDocRef<T = DocumentData>(...path: [string, ...string[]]) {
  const { doc } = require('firebase/firestore');
  const firestore = require('../provider').useFirestore();
  const [collection, ...rest] = path;
  return doc(firestore, collection, ...rest) as DocumentReference<T>;
}

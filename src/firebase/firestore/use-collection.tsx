'use client';
import type { CollectionReference, DocumentData } from 'firebase/firestore';
import { useCollection as useCollectionHook } from 'react-firebase-hooks/firestore';

/**
 * A hook to get a real-time stream of documents from a collection.
 *
 * This hook must be used within a `FirebaseProvider`.
 *
 * @param collectionRef The collection reference to stream.
 * @returns The collection snapshot, a loading boolean, and any error.
 *
 * @example
 * ```tsx
 * import { collection } from 'firebase/firestore';
 * import { useFirestore, useCollection } from '@/firebase';
 *
 * function MyComponent() {
 *   const firestore = useFirestore();
 *   const collectionRef = collection(firestore, 'my-collection');
 *   const [snapshot, loading, error] = useCollection(collectionRef);
 *
 *   if (loading) {
 *     return <div>Loading...</div>;
 *   }
 *
 *   if (error) {
 *     return <div>Error: {error.message}</div>;
 *   }
 *
 *   return (
 *     <div>
 *       {snapshot && snapshot.docs.map(doc => (
 *         <div key={doc.id}>{doc.data().name}</div>
 *       ))}
 *     </div>
 *   );
 * }
 * ```
 */
export function useCollection(collectionRef: CollectionReference) {
  return useCollectionHook(collectionRef);
}

/**
 * A hook to get the documents from a collection once.
 *
 * This hook must be used within a `FirebaseProvider`.
 *
 * @param collectionRef The collection reference to get.
 * @returns The collection snapshot, a loading boolean, and any error.
 *
 * @example
 * ```tsx
 * import { collection } from 'firebase/firestore';
 * import { useFirestore, useCollectionOnce } from '@/firebase';
 *
 * function MyComponent() {
 *   const firestore = useFirestore();
 *   const collectionRef = collection(firestore, 'my-collection');
 *   const [snapshot, loading, error] = useCollectionOnce(collectionRef);
 *
 *   // ...
 * }
 * ```
 */
export function useCollectionOnce(collectionRef: CollectionReference) {
  return useCollectionHook(collectionRef, { once: true });
}

/**
Read more here:
https://github.com/CSFrequency/react-firebase-hooks/tree/master/firestore#usecollection
*/

/**
 * A hook to get the reference to a collection.
 *
 * This hook must be used within a `FirebaseProvider`.
 *
 * @param path The path to the collection.
 * @param pathSegments The path segments to the collection.
 * @returns The collection reference.
 *
 * @example
 * ```tsx
 * import { useCollectionRef } from '@/firebase';
 *
 * function MyComponent() {
 *  const collectionRef = useCollectionRef('my-collection');
 *
 *  return (...);
 * }
 * ```
 */
export function useCollectionRef<T = DocumentData>(
  ...path: [string, ...string[]]
) {
  const { collection } = require('firebase/firestore');
  const firestore = require('../provider').useFirestore();
  return collection(firestore, ...path) as CollectionReference<T>;
}

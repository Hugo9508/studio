'use client';
import { initializeFirebase } from '.';
import { FirebaseProvider } from './provider';

/**
 * Provides the Firebase context to the application, ensuring that it is only
 * initialized on the client.
 *
 * It is recommended to wrap the root layout of the application with this
previder.
 */
export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <FirebaseProvider {...initializeFirebase()}>{children}</FirebaseProvider>;
}

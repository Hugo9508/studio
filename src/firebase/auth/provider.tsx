'use client';
import { useAuth, useUser } from '..';
import { signInAnonymously } from 'firebase/auth';
import { useEffect } from 'react';

/**
 * A provider that ensures the user is authenticated.
 *
 * This provider will sign in the user anonymously if they are not already
 * signed in. This is useful for apps that want to allow users to use the app
 * without creating an account, but still want to be able to identify them
 * for the purpose of security rules.
 *
 * This provider must be used within a `FirebaseProvider`.
 */
export function FirebaseAuth({ children }: { children: React.ReactNode }) {
  const auth = useAuth();
  const [user, loading] = useUser();

  useEffect(() => {
    if (loading || user) {
      return;
    }
    signInAnonymously(auth);
  }, [auth, loading, user]);

  return <>{children}</>;
}

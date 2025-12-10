'use client';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useAuth } from '../provider';

/**
 * A hook to get the current authenticated user.
 *
 * This hook must be used within a `FirebaseProvider`.
 *
 * @returns The current user, a loading boolean, and any error that occurred.
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const [user, loading, error] = useUser();
 *
 *   if (loading) {
 *     return <div>Loading...</div>;
 *   }
 *
 *   if (error) {
 *     return <div>Error: {error.message}</div>;
 *   }
 *
 *   if (user) {
 *     return <div>Welcome, {user.displayName}!</div>;
 *   }
 *
 *   return <div>Please sign in.</div>;
 * }
 * ```
 */
export function useUser() {
  const auth = useAuth();
  return useAuthState(auth);
}

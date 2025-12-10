/**
 * A custom error class for Firestore permission errors.
 *
 * This class is used to provide more context to the user when a Firestore
 * permission error occurs. It includes the path of the document or collection
 * that was being accessed, the operation that was being performed, and the
 * data that was being sent to Firestore.
 *
 * This allows the user to see exactly what caused the permission error,
 * which can be helpful for debugging security rules.
 */
export class FirestorePermissionError extends Error {
  constructor(public context: SecurityRuleContext) {
    const message = `FirestoreError: Missing or insufficient permissions: The following request was denied by Firestore Security Rules:\n${JSON.stringify(
      context,
      null,
      2,
    )}`;
    super(message);
    this.name = 'FirestorePermissionError';
  }
}

export type SecurityRuleContext = {
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete' | 'write';
  requestResourceData?: any;
};

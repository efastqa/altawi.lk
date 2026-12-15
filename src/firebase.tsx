/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
} from 'firebase/firestore';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const BOOTSTRAPPED_ADMIN_EMAIL = 'efastqa@gmail.com';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export const BLUEPRINT_LIMITS = {
  vacancy: { title: 140, country: 80, salary: 120, description: 1000, deadline: 40 },
  offer: { route: 140, airline: 100, price: 100, validUntil: 40, details: 1000 },
  inquiry: { fullName: 120, phone: 40, email: 150, subject: 160, travelDate: 30, travelers: 20, message: 2000 },
} as const;

export function clipString(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

interface FirebaseContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  adminChecked: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signInWithPassword: (pass: string) => boolean;
  logout: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue>({
  user: null,
  authReady: false,
  isAdmin: false,
  adminChecked: false,
  authError: null,
  signInWithGoogle: async () => {},
  signInWithPassword: () => false,
  logout: async () => {},
});

export function FirebaseProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminChecked, setAdminChecked] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      setAuthError(null);

      if (!currentUser || !currentUser.emailVerified) {
        setIsAdmin(false);
        setAdminChecked(true);
        return;
      }

      if (currentUser.email === BOOTSTRAPPED_ADMIN_EMAIL) {
        setIsAdmin(true);
        setAdminChecked(true);
        return;
      }

      try {
        const adminDoc = await getDoc(doc(db, 'admins', currentUser.uid));
        setIsAdmin(adminDoc.exists() && adminDoc.data()?.role === 'admin');
      } catch {
        setIsAdmin(false);
      } finally {
        setAdminChecked(true);
      }
    });

    return unsubscribe;
  }, []);

  const signInWithGoogle = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unable to sign in with Google.';
      setAuthError(msg);
    }
  };

  const [hasriAdminSession, setHasriAdminSession] = useState<boolean>(() => {
    try {
      return localStorage.getItem('hasri_admin_auth') === 'true';
    } catch {
      return false;
    }
  });

  const signInWithPassword = (pass: string): boolean => {
    if (pass === 'Hasri@1234') {
      try {
        localStorage.setItem('hasri_admin_auth', 'true');
      } catch {}
      setHasriAdminSession(true);
      return true;
    }
    return false;
  };

  const logout = async () => {
    setAuthError(null);
    try {
      localStorage.removeItem('hasri_admin_auth');
    } catch {}
    setHasriAdminSession(false);
    await signOut(auth);
  };

  return (
    <FirebaseContext.Provider
      value={{
        user: hasriAdminSession ? ({ uid: 'hasri-director', email: BOOTSTRAPPED_ADMIN_EMAIL, emailVerified: true } as User) : user,
        authReady,
        isAdmin: hasriAdminSession || isAdmin,
        adminChecked: true,
        authError,
        signInWithGoogle,
        signInWithPassword,
        logout,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebase() {
  return useContext(FirebaseContext);
}

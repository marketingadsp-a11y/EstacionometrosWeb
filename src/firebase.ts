import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  User,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import { CmsState } from './types/cms';

// Initialize Firebase strictly with the provisioned estacionometros-web config
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const PORTAL_CONFIG_COLLECTION = 'portal_config';
export const PORTAL_CONFIG_DOC_ID = 'main';
export const PORTAL_CONFIG_PATH = `${PORTAL_CONFIG_COLLECTION}/${PORTAL_CONFIG_DOC_ID}`;

// Blueprint validation constants (synced verbatim with firebase-blueprint.json & firestore.rules)
export const BLUEPRINT_LIMITS = {
  MAX_VERSION_LEN: 32,
  MAX_UID_LEN: 128,
  MAX_EMAIL_LEN: 256,
  MAX_CUSTOM_SECTIONS: 50,
  ID_PATTERN: /^[a-zA-Z0-9_\-]+$/,
} as const;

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

// Validate connection to Firestore on boot
async function testConnection() {
  try {
    await getDocFromServer(doc(db, PORTAL_CONFIG_COLLECTION, PORTAL_CONFIG_DOC_ID));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

/**
 * Sanitizes outgoing PortalConfig payload to guarantee compliance with
 * firebase-blueprint.json and firestore.rules volumetric & structural constraints.
 */
export function sanitizePortalConfigPayload(state: CmsState, user: User) {
  const rawUid = (user.uid || 'admin').slice(0, BLUEPRINT_LIMITS.MAX_UID_LEN);
  const safeUid = BLUEPRINT_LIMITS.ID_PATTERN.test(rawUid)
    ? rawUid
    : rawUid.replace(/[^a-zA-Z0-9_\-]/g, '_');

  const safeVersion = (state.version || '2026.10.1').slice(
    0,
    BLUEPRINT_LIMITS.MAX_VERSION_LEN
  );

  const safeEmail = (user.email || '').slice(0, BLUEPRINT_LIMITS.MAX_EMAIL_LEN);
  const boundedCustomSections = Array.isArray(state.customSections)
    ? state.customSections.slice(0, BLUEPRINT_LIMITS.MAX_CUSTOM_SECTIONS)
    : [];

  return {
    version: safeVersion,
    updatedByUid: safeUid,
    updatedByEmail: safeEmail,
    institution: JSON.parse(JSON.stringify(state.institution)),
    contact: JSON.parse(JSON.stringify(state.contact)),
    theme: JSON.parse(JSON.stringify(state.theme)),
    services: JSON.parse(JSON.stringify(state.services)),
    transparency: JSON.parse(JSON.stringify(state.transparency)),
    supportGallery: JSON.parse(JSON.stringify(state.supportGallery)),
    customSections: JSON.parse(JSON.stringify(boundedCustomSections)),
  };
}

/**
 * Subscribes to live updates of `/portal_config/main` in Firestore (`estacionometros-web`).
 * Public visitors and administrators alike receive live updates automatically.
 */
export function subscribeToPortalConfig(
  onData: (remoteState: CmsState, meta: { updatedByEmail?: string; updatedAt?: string }) => void,
  onSyncReady?: () => void
) {
  const docRef = doc(db, PORTAL_CONFIG_COLLECTION, PORTAL_CONFIG_DOC_ID);
  return onSnapshot(
    docRef,
    (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        if (data && data.institution && data.services && data.transparency) {
          const parsedState: CmsState = {
            version: data.version || '2026.10.1',
            institution: data.institution,
            contact: data.contact,
            theme: data.theme,
            services: data.services,
            transparency: data.transparency,
            supportGallery: data.supportGallery,
            customSections: Array.isArray(data.customSections) ? data.customSections : [],
          };
          let updatedAtStr: string | undefined;
          if (data.updatedAt && typeof data.updatedAt.toDate === 'function') {
            updatedAtStr = data.updatedAt.toDate().toLocaleString('es-MX');
          }
          onData(parsedState, {
            updatedByEmail: data.updatedByEmail,
            updatedAt: updatedAtStr,
          });
        }
      }
      onSyncReady?.();
    },
    (error) => {
      onSyncReady?.();
      handleFirestoreError(error, OperationType.GET, PORTAL_CONFIG_PATH);
    }
  );
}

/**
 * Saves the complete CmsState to `/portal_config/main` in Firestore (`estacionometros-web`).
 * Preserves immutable `createdAt` on updates and sets `updatedAt` to `serverTimestamp()`.
 */
export async function savePortalConfigToFirestore(state: CmsState): Promise<void> {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error('Debes iniciar sesión como administrador en /admin para guardar en Firebase.');
  }

  const docRef = doc(db, PORTAL_CONFIG_COLLECTION, PORTAL_CONFIG_DOC_ID);
  const sanitized = sanitizePortalConfigPayload(state, currentUser);

  let exists = false;
  try {
    const snap = await getDoc(docRef);
    exists = snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, PORTAL_CONFIG_PATH);
  }

  if (exists) {
    try {
      await updateDoc(docRef, {
        ...sanitized,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, PORTAL_CONFIG_PATH);
    }
  } else {
    try {
      await setDoc(docRef, {
        ...sanitized,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, PORTAL_CONFIG_PATH);
    }
  }
}

export async function signInAdminWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(auth, provider);
  return cred.user;
}

export async function signOutAdmin(): Promise<void> {
  await signOut(auth);
}

export { onAuthStateChanged };
export type { User };

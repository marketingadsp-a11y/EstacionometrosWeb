import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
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

export const ADMIN_ACCOUNTS_COLLECTION = 'admin_accounts';
export const ADMIN_ACCOUNT_DOC_ID = 'primary';
export const ADMIN_ACCOUNT_PATH = `${ADMIN_ACCOUNTS_COLLECTION}/${ADMIN_ACCOUNT_DOC_ID}`;

const ADMIN_SESSION_STORAGE_KEY = 'opd_zapotlan_admin_session_v1';

// Blueprint validation constants (synced verbatim with firebase-blueprint.json & firestore.rules)
export const BLUEPRINT_LIMITS = {
  MAX_VERSION_LEN: 32,
  MIN_USERNAME_LEN: 3,
  MAX_USERNAME_LEN: 64,
  USERNAME_PATTERN: /^[a-zA-Z0-9_.\-@]+$/,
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
 * Computes a 64-character lowercase hex SHA-256 digest of `salt:username:password`.
 */
export async function computePasswordHash(
  username: string,
  password: string,
  salt: string
): Promise<string> {
  const normalizedInput = `${salt}:${username.trim()}:${password}`;
  const encoder = new TextEncoder();
  const data = encoder.encode(normalizedInput);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

function generateHexSalt(byteLength = 16): string {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export interface AdminSession {
  username: string;
}

export function getActiveAdminSession(): AdminSession | null {
  try {
    const raw = sessionStorage.getItem(ADMIN_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.username === 'string' && parsed.username.length >= 3) {
      return { username: parsed.username };
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function setActiveAdminSession(session: AdminSession | null): void {
  try {
    if (!session) {
      sessionStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
    } else {
      sessionStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify(session));
    }
  } catch {
    // ignore storage errors
  }
}

/**
 * Checks whether the one-time administrator account (`/admin_accounts/primary`)
 * already exists in Firestore (`estacionometros-web`).
 */
export async function checkAdminAccountExists(): Promise<boolean> {
  const docRef = doc(db, ADMIN_ACCOUNTS_COLLECTION, ADMIN_ACCOUNT_DOC_ID);
  try {
    const snap = await getDocFromServer(docRef);
    return snap.exists();
  } catch {
    try {
      const fallbackSnap = await getDoc(docRef);
      return fallbackSnap.exists();
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, ADMIN_ACCOUNT_PATH);
    }
  }
}

/**
 * Registers the administrator for the first and only time in `/admin_accounts/primary`.
 * Once created in Firestore, `firestore.rules` blocks any future creation or overwrite.
 */
export async function registerFirstAdmin(
  rawUsername: string,
  rawPassword: string
): Promise<AdminSession> {
  const cleanUsername = rawUsername.trim();
  if (
    cleanUsername.length < BLUEPRINT_LIMITS.MIN_USERNAME_LEN ||
    cleanUsername.length > BLUEPRINT_LIMITS.MAX_USERNAME_LEN ||
    !BLUEPRINT_LIMITS.USERNAME_PATTERN.test(cleanUsername)
  ) {
    throw new Error('El usuario debe tener entre 3 y 64 caracteres (letras, números, guion o punto).');
  }
  if (!rawPassword || rawPassword.length < 4) {
    throw new Error('La contraseña debe tener al menos 4 caracteres.');
  }

  const docRef = doc(db, ADMIN_ACCOUNTS_COLLECTION, ADMIN_ACCOUNT_DOC_ID);
  let alreadyExists = false;
  try {
    const existingSnap = await getDoc(docRef);
    alreadyExists = existingSnap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, ADMIN_ACCOUNT_PATH);
  }

  if (alreadyExists) {
    throw new Error('Ya existe un administrador registrado. Inicia sesión.');
  }

  const salt = generateHexSalt(16);
  const passwordHash = await computePasswordHash(cleanUsername, rawPassword, salt);

  try {
    await setDoc(docRef, {
      username: cleanUsername,
      passwordHash,
      salt,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, ADMIN_ACCOUNT_PATH);
  }

  const session: AdminSession = { username: cleanUsername };
  setActiveAdminSession(session);
  return session;
}

/**
 * Verifies username & password against `/admin_accounts/primary` in Firestore.
 */
export async function loginAdminWithCredentials(
  rawUsername: string,
  rawPassword: string
): Promise<AdminSession> {
  const cleanUsername = rawUsername.trim();
  if (!cleanUsername || !rawPassword) {
    throw new Error('Ingresa tu usuario y contraseña.');
  }

  const docRef = doc(db, ADMIN_ACCOUNTS_COLLECTION, ADMIN_ACCOUNT_DOC_ID);
  let snap;
  try {
    snap = await getDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, ADMIN_ACCOUNT_PATH);
  }

  if (!snap.exists()) {
    throw new Error('Aún no existe un administrador registrado.');
  }

  const data = snap.data();
  const storedUsername = String(data.username || '');
  const storedHash = String(data.passwordHash || '');
  const storedSalt = String(data.salt || '');

  const candidateHash = await computePasswordHash(cleanUsername, rawPassword, storedSalt);
  if (cleanUsername !== storedUsername || candidateHash !== storedHash) {
    throw new Error('Usuario o contraseña incorrectos.');
  }

  const session: AdminSession = { username: storedUsername };
  setActiveAdminSession(session);
  return session;
}

export function logoutAdminSession(): void {
  setActiveAdminSession(null);
}

/**
 * Sanitizes outgoing PortalConfig payload to guarantee compliance with
 * firebase-blueprint.json and firestore.rules volumetric & structural constraints.
 */
export function sanitizePortalConfigPayload(state: CmsState, adminUsername: string) {
  const rawUser = (adminUsername || 'admin')
    .trim()
    .slice(0, BLUEPRINT_LIMITS.MAX_USERNAME_LEN);
  const safeUsername = BLUEPRINT_LIMITS.USERNAME_PATTERN.test(rawUser)
    ? rawUser
    : rawUser.replace(/[^a-zA-Z0-9_.\-@]/g, '_');

  const safeVersion = (state.version || '2026.10.1').slice(
    0,
    BLUEPRINT_LIMITS.MAX_VERSION_LEN
  );

  const boundedCustomSections = Array.isArray(state.customSections)
    ? state.customSections.slice(0, BLUEPRINT_LIMITS.MAX_CUSTOM_SECTIONS)
    : [];

  return {
    version: safeVersion,
    updatedByUsername: safeUsername,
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
  onData: (
    remoteState: CmsState,
    meta: { updatedByUsername?: string; updatedAt?: string }
  ) => void,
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
            updatedByUsername: data.updatedByUsername,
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
export async function savePortalConfigToFirestore(
  state: CmsState,
  adminUsername?: string
): Promise<void> {
  const activeUsername = adminUsername || getActiveAdminSession()?.username;
  if (!activeUsername) {
    throw new Error('Debes iniciar sesión en /admin para guardar cambios.');
  }

  const docRef = doc(db, PORTAL_CONFIG_COLLECTION, PORTAL_CONFIG_DOC_ID);
  const sanitized = sanitizePortalConfigPayload(state, activeUsername);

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

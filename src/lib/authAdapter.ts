import {
  ConfirmationResult,
  RecaptchaVerifier,
  User as FirebaseUser,
  isSignInWithEmailLink,
  onAuthStateChanged,
  sendSignInLinkToEmail,
  signInWithEmailLink,
  signInWithPhoneNumber,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db, googleProvider } from './firebase';

export interface DeviceSession {
  deviceId: string;
  label: string;
  lastActiveAt: string;
}

export interface AuthUser {
  uid: string;
  mobile?: string;
  email?: string;
  emailVerified: boolean;
  authMethods: ('mobile' | 'email' | 'google')[];
  devices: DeviceSession[];
  updatedAt: string;
}

export const MAX_DEVICES_PER_USER = 3;
const DEVICE_ID_KEY = 'scripbrief_device_id_v1';
const EMAIL_LINK_STORAGE_KEY = 'scripbrief_email_for_signin';

export function getCurrentDeviceId(): string {
  let id = localStorage.getItem(DEVICE_ID_KEY);
  if (!id) {
    id = `dev_${crypto.randomUUID().slice(0, 8)}`;
    localStorage.setItem(DEVICE_ID_KEY, id);
  }
  return id;
}

export function getCurrentDeviceLabel(): string {
  const ua = navigator.userAgent;
  const os = ua.includes('Windows')
    ? 'Windows'
    : ua.includes('Mac')
      ? 'Mac'
      : ua.includes('Android')
        ? 'Android'
        : ua.includes('iPhone') || ua.includes('iPad')
          ? 'iOS'
          : 'Linux';
  const browser = ua.includes('Edg')
    ? 'Edge'
    : ua.includes('Chrome')
      ? 'Chrome'
      : ua.includes('Safari')
        ? 'Safari'
        : 'Browser';
  return `${browser} on ${os}`;
}

export type LoginResult =
  | { status: 'ok'; user: AuthUser; needsEmailCapture: boolean }
  | { status: 'device_limit_reached'; user: AuthUser };

async function syncUserDeviceInFirestore(
  fbUser: FirebaseUser,
  method: 'mobile' | 'email' | 'google'
): Promise<LoginResult> {
  const userRef = doc(db, 'users', fbUser.uid);
  const snap = await getDoc(userRef);
  const deviceId = getCurrentDeviceId();
  const label = getCurrentDeviceLabel();
  const nowStr = new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  const isoNow = new Date().toISOString();

  let profile: AuthUser;

  if (snap.exists()) {
    const data = snap.data() as AuthUser;
    const methods = Array.from(new Set([...(data.authMethods || []), method])) as AuthUser['authMethods'];
    const existingDevice = (data.devices || []).find((d) => d.deviceId === deviceId);

    if (!existingDevice && (data.devices || []).length >= MAX_DEVICES_PER_USER) {
      return { status: 'device_limit_reached', user: data };
    }

    const nextDevices = existingDevice
      ? data.devices.map((d) => (d.deviceId === deviceId ? { ...d, label, lastActiveAt: nowStr } : d))
      : [...(data.devices || []), { deviceId, label, lastActiveAt: nowStr }];

    profile = {
      uid: fbUser.uid,
      ...(fbUser.phoneNumber || data.mobile ? { mobile: fbUser.phoneNumber || data.mobile } : {}),
      ...(fbUser.email || data.email ? { email: fbUser.email || data.email } : {}),
      emailVerified: Boolean(fbUser.emailVerified || data.emailVerified),
      authMethods: methods.slice(0, 5),
      devices: nextDevices,
      updatedAt: isoNow,
    };

    await updateDoc(userRef, {
      ...(profile.mobile ? { mobile: profile.mobile } : {}),
      ...(profile.email ? { email: profile.email } : {}),
      emailVerified: profile.emailVerified,
      authMethods: profile.authMethods,
      devices: profile.devices,
      updatedAt: profile.updatedAt,
    });
  } else {
    profile = {
      uid: fbUser.uid,
      ...(fbUser.phoneNumber ? { mobile: fbUser.phoneNumber } : {}),
      ...(fbUser.email ? { email: fbUser.email } : {}),
      emailVerified: Boolean(fbUser.emailVerified),
      authMethods: [method],
      devices: [{ deviceId, label, lastActiveAt: nowStr }],
      updatedAt: isoNow,
    };
    await setDoc(userRef, profile);
  }

  return {
    status: 'ok',
    user: profile,
    needsEmailCapture: !profile.email,
  };
}

export async function signInWithGooglePopup(): Promise<LoginResult> {
  const cred = await signInWithPopup(auth, googleProvider);
  return syncUserDeviceInFirestore(cred.user, 'google');
}

export async function sendMobileOtp(
  mobile: string,
  recaptchaContainerId: string
): Promise<ConfirmationResult> {
  const clean = mobile.replace(/\D/g, '');
  if (clean.length < 10) {
    throw new Error('Enter a valid 10-digit mobile number.');
  }
  const formatted = mobile.trim().startsWith('+') ? mobile.trim() : `+91${clean.slice(-10)}`;
  const verifier = new RecaptchaVerifier(auth, recaptchaContainerId, { size: 'invisible' });
  return signInWithPhoneNumber(auth, formatted, verifier);
}

export async function verifyMobileOtp(
  confirmation: ConfirmationResult,
  otp: string
): Promise<LoginResult> {
  if (!otp.trim()) throw new Error('Enter the 6-digit OTP.');
  const cred = await confirmation.confirm(otp.trim());
  return syncUserDeviceInFirestore(cred.user, 'mobile');
}

export async function sendEmailMagicLink(email: string): Promise<void> {
  const cleanEmail = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Enter a valid email address.');
  }
  await sendSignInLinkToEmail(auth, cleanEmail, {
    url: window.location.origin,
    handleCodeInApp: true,
  });
  localStorage.setItem(EMAIL_LINK_STORAGE_KEY, cleanEmail);
}

export async function tryCompleteEmailLinkSignIn(): Promise<LoginResult | null> {
  if (!isSignInWithEmailLink(auth, window.location.href)) return null;
  let email = localStorage.getItem(EMAIL_LINK_STORAGE_KEY);
  if (!email) {
    email = window.prompt('Please confirm your email address to complete sign-in:') || '';
  }
  if (!email.trim()) return null;
  const cred = await signInWithEmailLink(auth, email.trim(), window.location.href);
  localStorage.removeItem(EMAIL_LINK_STORAGE_KEY);
  window.history.replaceState({}, document.title, window.location.pathname);
  return syncUserDeviceInFirestore(cred.user, 'email');
}

export async function captureUserEmail(uid: string, email: string): Promise<AuthUser> {
  const cleanEmail = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Enter a valid email address (e.g. name@gmail.com).');
  }
  const userRef = doc(db, 'users', uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) throw new Error('User profile not found.');
  const data = snap.data() as AuthUser;
  const methods = Array.from(new Set([...(data.authMethods || []), 'email'])) as AuthUser['authMethods'];
  const isoNow = new Date().toISOString();

  await updateDoc(userRef, {
    email: cleanEmail,
    emailVerified: true,
    authMethods: methods.slice(0, 5),
    updatedAt: isoNow,
  });

  return {
    ...data,
    email: cleanEmail,
    emailVerified: true,
    authMethods: methods.slice(0, 5),
    updatedAt: isoNow,
  };
}

export async function removeDeviceFromUser(uid: string, deviceIdToRemove: string): Promise<AuthUser | null> {
  const userRef = doc(db, 'users', uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) return null;
  const data = snap.data() as AuthUser;
  const nextDevices = (data.devices || []).filter((d) => d.deviceId !== deviceIdToRemove);
  const isoNow = new Date().toISOString();

  await updateDoc(userRef, {
    devices: nextDevices,
    updatedAt: isoNow,
  });
  return { ...data, devices: nextDevices, updatedAt: isoNow };
}

export async function signOutCurrentDevice(uid?: string): Promise<void> {
  if (uid) {
    await removeDeviceFromUser(uid, getCurrentDeviceId());
  }
  await signOut(auth);
}

export function subscribeToAuthSession(
  onUser: (user: AuthUser | null) => void,
  onDeviceBlocked: (user: AuthUser) => void
): () => void {
  return onAuthStateChanged(auth, async (fbUser) => {
    if (!fbUser) {
      onUser(null);
      return;
    }
    try {
      const userRef = doc(db, 'users', fbUser.uid);
      const snap = await getDoc(userRef);
      if (!snap.exists()) {
        const providerId = fbUser.providerData[0]?.providerId;
        const method =
          providerId === 'google.com' ? 'google' : providerId === 'phone' ? 'mobile' : 'email';
        const res = await syncUserDeviceInFirestore(fbUser, method);
        if (res.status === 'device_limit_reached') onDeviceBlocked(res.user);
        else onUser(res.user);
        return;
      }
      const data = snap.data() as AuthUser;
      const deviceId = getCurrentDeviceId();
      const hasDevice = (data.devices || []).some((d) => d.deviceId === deviceId);
      if (hasDevice) {
        onUser(data);
      } else if ((data.devices || []).length < MAX_DEVICES_PER_USER) {
        const providerId = fbUser.providerData[0]?.providerId;
        const method =
          providerId === 'google.com' ? 'google' : providerId === 'phone' ? 'mobile' : 'email';
        const res = await syncUserDeviceInFirestore(fbUser, method);
        if (res.status === 'device_limit_reached') onDeviceBlocked(res.user);
        else onUser(res.user);
      } else {
        onDeviceBlocked(data);
      }
    } catch {
      onUser(null);
    }
  });
}

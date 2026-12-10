export interface DeviceSession {
  deviceId: string;
  label: string;
  lastActiveAt: string;
}

export interface AuthUser {
  id: string;
  mobile?: string;
  email?: string;
  emailVerified: boolean;
  authMethods: ('mobile' | 'email' | 'google')[];
  devices: DeviceSession[];
}

export const MAX_DEVICES_PER_USER = 3;
const USERS_KEY = 'scripbrief_auth_users_v1';
const SESSION_KEY = 'scripbrief_active_session_v1';
const DEVICE_ID_KEY = 'scripbrief_device_id_v1';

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

function loadUsers(): AuthUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as AuthUser[]) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: AuthUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getActiveUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const { userId } = JSON.parse(raw) as { userId: string };
    const user = loadUsers().find((u) => u.id === userId) ?? null;
    if (!user) return null;
    const deviceId = getCurrentDeviceId();
    if (!user.devices.some((d) => d.deviceId === deviceId)) return null;
    return user;
  } catch {
    return null;
  }
}

export function signOutCurrentDevice() {
  const active = getActiveUser();
  if (active) {
    const deviceId = getCurrentDeviceId();
    const users = loadUsers().map((u) =>
      u.id === active.id
        ? { ...u, devices: u.devices.filter((d) => d.deviceId !== deviceId) }
        : u
    );
    saveUsers(users);
  }
  localStorage.removeItem(SESSION_KEY);
}

export function removeDeviceFromUser(userId: string, deviceIdToRemove: string): AuthUser | null {
  const users = loadUsers();
  let updatedUser: AuthUser | null = null;
  const nextUsers = users.map((u) => {
    if (u.id !== userId) return u;
    updatedUser = {
      ...u,
      devices: u.devices.filter((d) => d.deviceId !== deviceIdToRemove),
    };
    return updatedUser;
  });
  saveUsers(nextUsers);
  return updatedUser;
}

export type LoginResult =
  | { status: 'ok'; user: AuthUser; needsEmailCapture: boolean }
  | { status: 'device_limit_reached'; user: AuthUser };

function attachCurrentDevice(user: AuthUser): LoginResult {
  const deviceId = getCurrentDeviceId();
  const label = getCurrentDeviceLabel();
  const now = new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

  const existing = user.devices.find((d) => d.deviceId === deviceId);
  let nextDevices: DeviceSession[];

  if (existing) {
    nextDevices = user.devices.map((d) =>
      d.deviceId === deviceId ? { ...d, lastActiveAt: now, label } : d
    );
  } else if (user.devices.length >= MAX_DEVICES_PER_USER) {
    return { status: 'device_limit_reached', user };
  } else {
    nextDevices = [...user.devices, { deviceId, label, lastActiveAt: now }];
  }

  const updated: AuthUser = { ...user, devices: nextDevices };
  const users = loadUsers();
  const existsInStore = users.some((u) => u.id === updated.id);
  saveUsers(existsInStore ? users.map((u) => (u.id === updated.id ? updated : u)) : [updated, ...users]);
  localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: updated.id }));

  return {
    status: 'ok',
    user: updated,
    needsEmailCapture: !updated.email,
  };
}

export function loginWithMobileOtp(mobile: string, otp: string): LoginResult {
  const cleanMobile = mobile.replace(/\D/g, '');
  if (cleanMobile.length < 10) throw new Error('Enter a valid 10-digit mobile number.');
  if (otp.trim() !== '123456') throw new Error('Invalid OTP. Use demo OTP 123456.');

  const users = loadUsers();
  let user = users.find((u) => u.mobile === cleanMobile);
  if (!user) {
    user = {
      id: `usr_${crypto.randomUUID().slice(0, 8)}`,
      mobile: cleanMobile,
      emailVerified: false,
      authMethods: ['mobile'],
      devices: [],
    };
  }
  return attachCurrentDevice(user);
}

export function captureUserEmail(userId: string, email: string): AuthUser {
  const cleanEmail = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Enter a valid email address (e.g. name@gmail.com).');
  }
  const users = loadUsers();
  const duplicate = users.find((u) => u.email === cleanEmail && u.id !== userId);
  if (duplicate) {
    throw new Error('This email is already linked to another account.');
  }
  let updatedUser: AuthUser | null = null;
  const nextUsers = users.map((u) => {
    if (u.id !== userId) return u;
    const methods = Array.from(new Set([...u.authMethods, 'email'])) as AuthUser['authMethods'];
    updatedUser = { ...u, email: cleanEmail, emailVerified: true, authMethods: methods };
    return updatedUser;
  });
  saveUsers(nextUsers);
  if (!updatedUser) throw new Error('User session not found.');
  return updatedUser;
}

export function loginWithEmailOtp(email: string, otp: string): LoginResult {
  const cleanEmail = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Enter a valid email address.');
  }
  if (otp.trim() !== '123456') throw new Error('Invalid OTP. Use demo OTP 123456.');

  const users = loadUsers();
  const user = users.find((u) => u.email === cleanEmail);
  if (!user) {
    throw new Error('No account found for this email. First login must be with Mobile Number + OTP.');
  }
  return attachCurrentDevice(user);
}

export function loginWithGoogleEmail(gmail: string): LoginResult {
  const cleanEmail = gmail.trim().toLowerCase();
  if (!cleanEmail.includes('@')) throw new Error('Enter a valid Gmail / Google Workspace email.');

  const users = loadUsers();
  let user = users.find((u) => u.email === cleanEmail);
  if (!user) {
    user = {
      id: `usr_${crypto.randomUUID().slice(0, 8)}`,
      email: cleanEmail,
      emailVerified: true,
      authMethods: ['google'],
      devices: [],
    };
  } else if (!user.authMethods.includes('google')) {
    user = { ...user, authMethods: [...user.authMethods, 'google'] };
  }
  return attachCurrentDevice(user);
}

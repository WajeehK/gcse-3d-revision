/**
 * Auth adapter.
 *
 * Every page talks to `auth` only through this interface:
 *   ready()                         -> Promise<void>   resolves once the session is known
 *   current()                       -> user | null     { id, name, email, profile }
 *   signUp({ name, email, password }) -> Promise<user>
 *   signIn({ email, password })     -> Promise<user>
 *   signOut()                       -> Promise<void>
 *   updateName(name)                -> Promise<user>
 *   saveProfile(patch)              -> Promise<user>   merges into user.profile (subjects, boards, tiers)
 *   deleteAccount()                 -> Promise<void>
 *   onChange(cb)                    -> unsubscribe fn
 *
 * Current implementation: LocalAdapter. Accounts live in this browser's localStorage and
 * passwords are salted and hashed with PBKDF2-SHA-256 (WebCrypto). Accounts are therefore per-device.
 *
 * ── Swapping in Firebase later ──────────────────────────────────────────────
 * 1. npm i firebase, then create FirebaseAdapter below with the same methods:
 *      signUp   -> createUserWithEmailAndPassword + updateProfile({ displayName })
 *      signIn   -> signInWithEmailAndPassword
 *      signOut  -> signOut(getAuth())
 *      ready    -> first onAuthStateChanged callback
 *      profile  -> store in Firestore at users/{uid} (getDoc / setDoc merge)
 *      current  -> cached { id: uid, name, email, profile } kept in sync by onAuthStateChanged
 * 2. Change the export at the bottom to `export const auth = FirebaseAdapter;`
 * Nothing else in the app needs to change.
 */

const USERS = 'folio:users';
const SESSION = 'folio:session';
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function hash(password, saltB64) {
  const salt = saltB64 ? unb64(saltB64) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 150000 }, key, 256);
  return { salt: b64(salt), hash: b64(bits) };
}
const pub = (u) => u && { id: u.id, name: u.name, email: u.email, createdAt: u.createdAt, profile: u.profile || {} };
export class AuthError extends Error { constructor(code, msg) { super(msg); this.code = code; } }

const listeners = new Set();
const emit = () => { const u = LocalAdapter.current(); listeners.forEach((cb) => cb(u)); };

const LocalAdapter = {
  ready: () => Promise.resolve(),
  current() {
    const id = read(SESSION, null); if (!id) return null;
    return pub(Object.values(read(USERS, {})).find((u) => u.id === id)) || null;
  },
  async signUp({ name, email, password }) {
    email = String(email || '').trim().toLowerCase(); name = String(name || '').trim();
    if (!name) throw new AuthError('name', 'Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new AuthError('email', 'Enter a valid email address.');
    if (String(password).length < 8) throw new AuthError('password', 'Use at least 8 characters.');
    const users = read(USERS, {});
    if (users[email]) throw new AuthError('email', 'An account with this email already exists. Log in instead.');
    const h = await hash(password);
    users[email] = { id: crypto.randomUUID(), name, email, ...h, createdAt: Date.now(), profile: {} };
    write(USERS, users); write(SESSION, users[email].id); emit();
    return pub(users[email]);
  },
  async signIn({ email, password }) {
    email = String(email || '').trim().toLowerCase();
    const u = read(USERS, {})[email];
    if (!u || (await hash(password, u.salt)).hash !== u.hash) throw new AuthError('credentials', 'That email and password don’t match.');
    write(SESSION, u.id); emit();
    return pub(u);
  },
  async signOut() { localStorage.removeItem(SESSION); emit(); },
  async saveProfile(patch) {
    const users = read(USERS, {}), me = this.current(); if (!me) throw new AuthError('session', 'Not signed in.');
    const u = users[me.email]; u.profile = { ...u.profile, ...patch }; write(USERS, users); emit();
    return pub(u);
  },
  async updateName(name) {
    const users = read(USERS, {}), me = this.current(); if (!me || !String(name).trim()) return me;
    users[me.email].name = String(name).trim(); write(USERS, users); emit(); return pub(users[me.email]);
  },
  async deleteAccount() {
    const users = read(USERS, {}), me = this.current(); if (!me) return;
    delete users[me.email]; write(USERS, users); localStorage.removeItem(SESSION); emit();
  },
  onChange(cb) { listeners.add(cb); return () => listeners.delete(cb); },
};

export const auth = LocalAdapter;

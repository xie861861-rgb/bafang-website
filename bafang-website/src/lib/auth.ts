import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import * as db from './db';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'bafang-cloud-secret-key-2025-change-in-production'
);

export type { User, Subscription } from './db';

export async function createToken(payload: { userId: string; email: string; role: string }) {
  return new SignJWT(payload as any)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(JWT_SECRET);
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload;
  } catch {
    return null;
  }
}

export async function getCurrentUser(): Promise<db.User | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth-token')?.value;
  
  if (!token) return null;
  
  const payload = await verifyToken(token);
  if (!payload) return null;
  
  // Get full user from database
  const users = db.getAllUsers();
  const user = users.find(u => u.id === payload.userId);
  
  return user || null;
}

export async function setAuthCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set('auth-token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });
}

export async function removeAuthCookie() {
  const cookieStore = await cookies();
  cookieStore.delete('auth-token');
}

export function findUserByEmail(email: string) {
  return db.findUserByEmail(email);
}

export function findUserByPhone(phone: string) {
  return db.findUserByPhone(phone);
}

export function findUserByWechat(openid: string) {
  return db.findUserByWechat(openid);
}

export function createUser(email: string, password: string, name: string, phone?: string) {
  return db.createUser(email, password, name, phone);
}

export function createWechatUser(openid: string, name: string, avatar?: string) {
  return db.createWechatUser(openid, name, avatar);
}

export function getUserSubscriptions(userId: string) {
  return db.getUserSubscriptions(userId);
}

export function getAllSubscriptions() {
  return db.getAllSubscriptions();
}

export function getAllUsers() {
  return db.getAllUsers();
}

export function createSubscription(data: Omit<db.Subscription, 'id'>) {
  return db.createSubscription(data);
}

export function updateSubscription(id: string, data: Partial<db.Subscription>) {
  return db.updateSubscription(id, data);
}

export function deleteSubscription(id: string) {
  return db.deleteSubscription(id);
}

export { generateVerificationCode, verifyCode } from './db';

import fs from 'fs';
import path from 'path';

// Simple password functions (use bcrypt in production)
function simpleHash(password: string): string {
  return Buffer.from(password).toString('base64');
}

// Use project root directory - go up from src/lib to project root
const PROJECT_ROOT = path.join(__dirname, '..', '..', '..');
const DB_DIR = path.resolve(PROJECT_ROOT, 'data');
const USERS_FILE = path.join(DB_DIR, 'users.json');
const SUBSCRIPTIONS_FILE = path.join(DB_DIR, 'subscriptions.json');
const VERIFICATION_CODES_FILE = path.join(DB_DIR, 'verification_codes.json');

// Ensure data directory exists
function ensureDbDir() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
}

// Initialize or read users
function readUsers(): any[] {
  ensureDbDir();
  if (!fs.existsSync(USERS_FILE)) {
    // Create default admin and member
    const defaultUsers = [
      {
        id: 'admin-001',
        email: 'admin@bafang.com',
        name: '管理员',
        password: simpleHash('admin123'),
        phone: '13800138000',
        role: 'admin',
        createdAt: '2024-01-01T00:00:00Z'
      },
      {
        id: 'member-001',
        email: 'member@bafang.com',
        name: '测试会员',
        password: simpleHash('member123'),
        phone: '13800138001',
        role: 'member',
        createdAt: '2024-06-01T00:00:00Z'
      }
    ];
    fs.writeFileSync(USERS_FILE, JSON.stringify(defaultUsers, null, 2));
    return defaultUsers;
  }
  try {
    return JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8'));
  } catch {
    return [];
  }
}

// Write users
function writeUsers(users: any[]): void {
  ensureDbDir();
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// Initialize or read subscriptions
function readSubscriptions(): any[] {
  ensureDbDir();
  if (!fs.existsSync(SUBSCRIPTIONS_FILE)) {
    const demoSubs = [
      {
        id: 'sub-001',
        userId: 'member-001',
        serviceName: 'AI增长引擎计划',
        serviceType: 'ai-growth',
        status: 'in-progress',
        progress: 65,
        startDate: '2024-06-15T00:00:00Z',
        endDate: '2024-09-15T00:00:00Z',
        price: 29999,
        diagnosisReport: {
          score: 72,
          summary: '企业整体经营状况良好，AI应用有较大提升空间',
          issues: ['数字化营销渠道单一', '客户转化率低于行业平均', '数据资产利用率不足'],
          recommendations: ['建立多渠道营销矩阵', '引入AI客服提升响应效率', '部署CRM系统整合客户数据']
        }
      },
      {
        id: 'sub-002',
        userId: 'member-001',
        serviceName: '经营诊断与AI部署',
        serviceType: 'diagnosis',
        status: 'completed',
        progress: 100,
        startDate: '2024-06-15T00:00:00Z',
        endDate: '2024-07-15T00:00:00Z',
        price: 9999
      }
    ];
    fs.writeFileSync(SUBSCRIPTIONS_FILE, JSON.stringify(demoSubs, null, 2));
    return demoSubs;
  }
  try {
    return JSON.parse(fs.readFileSync(SUBSCRIPTIONS_FILE, 'utf-8'));
  } catch {
    return [];
  }
}

function writeSubscriptions(subs: any[]): void {
  ensureDbDir();
  fs.writeFileSync(SUBSCRIPTIONS_FILE, JSON.stringify(subs, null, 2));
}

// Verification codes storage
function readVerificationCodes(): Record<string, { code: string; expiresAt: number }> {
  ensureDbDir();
  if (!fs.existsSync(VERIFICATION_CODES_FILE)) {
    fs.writeFileSync(VERIFICATION_CODES_FILE, JSON.stringify({}));
    return {};
  }
  try {
    return JSON.parse(fs.readFileSync(VERIFICATION_CODES_FILE, 'utf-8'));
  } catch {
    return {};
  }
}

function writeVerificationCodes(codes: Record<string, { code: string; expiresAt: number }>): void {
  ensureDbDir();
  fs.writeFileSync(VERIFICATION_CODES_FILE, JSON.stringify(codes));
}

// Generate verification code
export function generateVerificationCode(phone: string): string {
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const codes = readVerificationCodes();
  codes[phone] = {
    code,
    expiresAt: Date.now() + 5 * 60 * 1000
  };
  writeVerificationCodes(codes);
  console.log(`[SMS] Verification code for ${phone}: ${code}`);
  return code;
}

// Verify code
export function verifyCode(phone: string, code: string): boolean {
  const codes = readVerificationCodes();
  const record = codes[phone];
  if (!record) return false;
  if (Date.now() > record.expiresAt) {
    delete codes[phone];
    writeVerificationCodes(codes);
    return false;
  }
  if (record.code !== code) return false;
  delete codes[phone];
  writeVerificationCodes(codes);
  return true;
}

// User operations
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: 'member' | 'admin';
  createdAt: string;
  avatar?: string;
  wechatOpenid?: string;
}

export function findUserByEmail(email: string): { password: string; user: User } | null {
  const users = readUsers();
  const found = users.find(u => u.email === email);
  return found ? { password: found.password, user: found } : null;
}

export function findUserByPhone(phone: string): { password: string; user: User } | null {
  const users = readUsers();
  const found = users.find(u => u.phone === phone);
  return found ? { password: found.password, user: found } : null;
}

export function findUserByWechat(openid: string): { password: string; user: User } | null {
  const users = readUsers();
  const found = users.find(u => u.wechatOpenid === openid);
  return found ? { password: found.password, user: found } : null;
}

export function createUser(email: string, password: string, name: string, phone?: string): User | null {
  const users = readUsers();
  if (users.find(u => u.email === email)) return null;
  if (phone && users.find(u => u.phone === phone)) return null;
  
  const id = `user-${Date.now()}`;
  const user: User = {
    id,
    email,
    name,
    phone,
    role: 'member',
    createdAt: new Date().toISOString(),
  };
  
  users.push({ ...user, password: simpleHash(password) });
  writeUsers(users);
  return user;
}

export function createWechatUser(openid: string, name: string, avatar?: string): User {
  const users = readUsers();
  const id = `user-${Date.now()}`;
  const user: User = {
    id,
    email: `${openid}@wechat.local`,
    name,
    avatar,
    role: 'member',
    createdAt: new Date().toISOString(),
    wechatOpenid: openid,
  };
  users.push({ ...user, password: '' });
  writeUsers(users);
  return user;
}

export function getAllUsers(): User[] {
  const users = readUsers();
  return users.map(({ password, ...user }) => user);
}

// Subscription operations
export interface Subscription {
  id: string;
  userId: string;
  serviceName: string;
  serviceType: 'ai-growth' | 'diagnosis' | 'resource' | 'operation';
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  progress: number;
  startDate: string;
  endDate?: string;
  price: number;
  diagnosisReport?: any;
  resourceConfig?: any;
  growthReport?: any;
}

export function getUserSubscriptions(userId: string): Subscription[] {
  const subscriptions = readSubscriptions();
  return subscriptions.filter(s => s.userId === userId);
}

export function getAllSubscriptions(): Subscription[] {
  return readSubscriptions();
}

export function createSubscription(data: Omit<Subscription, 'id'>): Subscription {
  const subscriptions = readSubscriptions();
  const subscription: Subscription = {
    id: `sub-${Date.now()}`,
    ...data,
  };
  subscriptions.push(subscription);
  writeSubscriptions(subscriptions);
  return subscription;
}

export function updateSubscription(id: string, data: Partial<Subscription>): Subscription | null {
  const subscriptions = readSubscriptions();
  const index = subscriptions.findIndex(s => s.id === id);
  if (index === -1) return null;
  subscriptions[index] = { ...subscriptions[index], ...data };
  writeSubscriptions(subscriptions);
  return subscriptions[index];
}

export function deleteSubscription(id: string): boolean {
  const subscriptions = readSubscriptions();
  const index = subscriptions.findIndex(s => s.id === id);
  if (index === -1) return false;
  subscriptions.splice(index, 1);
  writeSubscriptions(subscriptions);
  return true;
}

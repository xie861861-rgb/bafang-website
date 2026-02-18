import { NextRequest, NextResponse } from 'next/server';
import { 
  createToken, 
  setAuthCookie, 
  removeAuthCookie, 
  findUserByEmail, 
  findUserByPhone,
  findUserByWechat,
  createUser,
  createWechatUser,
  generateVerificationCode,
  verifyCode 
} from '@/lib/auth';

// Simple password compare (use bcrypt in production)
function simpleCompare(password: string, hash: string): boolean {
  return Buffer.from(password).toString('base64') === hash;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body;

    // Login with email and password
    if (action === 'login') {
      const { email, password } = body;
      
      if (!email || !password) {
        return NextResponse.json(
          { error: '请输入邮箱和密码' },
          { status: 400 }
        );
      }

      const userData = findUserByEmail(email);
      if (!userData) {
        return NextResponse.json(
          { error: '用户不存在' },
          { status: 401 }
        );
      }

      const isValid = simpleCompare(password, userData.password || '');
      if (!isValid) {
        return NextResponse.json(
          { error: '密码错误' },
          { status: 401 }
        );
      }

      const token = await createToken({
        userId: userData.user.id,
        email: userData.user.email,
        role: userData.user.role,
      });

      await setAuthCookie(token);

      return NextResponse.json({
        success: true,
        user: userData.user,
      });
    }

    // Login with phone and verification code
    if (action === 'login-phone') {
      const { phone, code } = body;
      
      if (!phone || !code) {
        return NextResponse.json(
          { error: '请输入手机号和验证码' },
          { status: 400 }
        );
      }

      if (!verifyCode(phone, code)) {
        return NextResponse.json(
          { error: '验证码错误或已过期' },
          { status: 401 }
        );
      }

      let userData = findUserByPhone(phone);
      
      // Auto-register if user doesn't exist
      if (!userData) {
        const user = createUser(`${phone}@phone.local`, '', `用户${phone.slice(-4)}`, phone);
        if (!user) {
          return NextResponse.json(
            { error: '登录失败' },
            { status: 500 }
          );
        }
        userData = { password: '', user };
      }

      const token = await createToken({
        userId: userData.user.id,
        email: userData.user.email,
        role: userData.user.role,
      });

      await setAuthCookie(token);

      return NextResponse.json({
        success: true,
        user: userData.user,
      });
    }

    // Send verification code
    if (action === 'send-code') {
      const { phone } = body;
      
      if (!phone) {
        return NextResponse.json(
          { error: '请输入手机号' },
          { status: 400 }
        );
      }

      // Validate phone format
      if (!/^1[3-9]\d{9}$/.test(phone)) {
        return NextResponse.json(
          { error: '手机号格式不正确' },
          { status: 400 }
        );
      }

      generateVerificationCode(phone);
      
      return NextResponse.json({
        success: true,
        message: '验证码已发送'
      });
    }

    // WeChat login (simulated)
    if (action === 'wechat-login') {
      const { code } = body;
      
      if (!code) {
        return NextResponse.json(
          { error: '无效的微信授权码' },
          { status: 400 }
        );
      }

      // In production, exchange code for openid via WeChat API
      // Here we simulate with the code as openid
      const mockOpenid = `wechat_${code}`;
      
      let userData = findUserByWechat(mockOpenid);
      
      // Auto-register if new user
      if (!userData) {
        const user = createWechatUser(mockOpenid, `微信用户${code.slice(0, 4)}`);
        userData = { password: '', user };
      }

      const token = await createToken({
        userId: userData.user.id,
        email: userData.user.email,
        role: userData.user.role,
      });

      await setAuthCookie(token);

      return NextResponse.json({
        success: true,
        user: userData.user,
      });
    }

    // Register with email
    if (action === 'register') {
      const { email, password, name, phone } = body;

      if (!email || !password || !name) {
        return NextResponse.json(
          { error: '请填写完整信息' },
          { status: 400 }
        );
      }

      if (password.length < 6) {
        return NextResponse.json(
          { error: '密码长度至少6位' },
          { status: 400 }
        );
      }

      if (findUserByEmail(email)) {
        return NextResponse.json(
          { error: '该邮箱已被注册' },
          { status: 400 }
        );
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = createUser(email, hashedPassword, name, phone);

      if (!user) {
        return NextResponse.json(
          { error: '注册失败' },
          { status: 500 }
        );
      }

      const token = await createToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      });

      await setAuthCookie(token);

      return NextResponse.json({
        success: true,
        user,
      });
    }

    // Logout
    if (action === 'logout') {
      await removeAuthCookie();
      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      { error: '无效的操作' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const { getCurrentUser } = await import('@/lib/auth');
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ user: null });
    }
    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json({ user: null });
  }
}

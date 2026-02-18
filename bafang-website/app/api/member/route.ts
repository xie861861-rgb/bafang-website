import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, getUserSubscriptions, MemberSubscription } from '@/lib/auth';

// Demo case/news data
const demoCases = [
  {
    id: 'case-001',
    title: '某餐饮连锁品牌AI营销转型案例',
    category: '餐饮',
    description: '通过AI增长引擎计划，实现月营收增长35%',
    image: '/cases/case1.jpg',
    date: '2024-12-15',
    status: 'published'
  },
  {
    id: 'case-002',
    title: '制造业数字化升级实战',
    category: '制造',
    description: 'AI诊断+资源配置，助力企业降本增效',
    image: '/cases/case2.jpg',
    date: '2024-11-20',
    status: 'published'
  },
  {
    id: 'case-003',
    title: '电商平台私域流量运营',
    category: '电商',
    description: '构建智能会员体系，提升复购率50%',
    image: '/cases/case3.jpg',
    date: '2024-10-10',
    status: 'published'
  }
];

const demoNews = [
  {
    id: 'news-001',
    title: 'AI赋能中小企业：2025年发展趋势',
    category: '行业资讯',
    summary: '探讨AI技术如何帮助中小企业实现数字化转型',
    date: '2025-01-20',
    status: 'published'
  },
  {
    id: 'news-002',
    title: '八方云领荣获"年度最佳AI服务商"称号',
    category: '公司动态',
    summary: '凭借出色的AI增长解决方案，获得行业认可',
    date: '2025-01-15',
    status: 'published'
  },
  {
    id: 'news-003',
    title: '新功能上线：智能诊断报告2.0',
    category: '产品更新',
    summary: '全新升级的AI诊断系统，更精准的分析企业问题',
    date: '2025-01-10',
    status: 'published'
  }
];

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');

    // Member subscriptions
    if (type === 'subscriptions') {
      const subscriptions = getUserSubscriptions(user.id);
      return NextResponse.json({ subscriptions });
    }

    // Admin: all subscriptions
    if (type === 'all-subscriptions' && user.role === 'admin') {
      const { getAllSubscriptions } = await import('@/lib/auth');
      const subscriptions = getAllSubscriptions();
      return NextResponse.json({ subscriptions });
    }

    // Admin: members list
    if (type === 'members' && user.role === 'admin') {
      const { getAllUsers, getUserSubscriptions } = await import('@/lib/auth');
      const allUsers = getAllUsers();
      const members = allUsers
        .filter(u => u.role === 'member')
        .map(u => ({
          id: u.id,
          name: u.name,
          email: u.email,
          phone: u.phone || '',
          createdAt: u.createdAt,
          subscriptionCount: getUserSubscriptions(u.id).length
        }));
      return NextResponse.json({ members });
    }

    // Admin: cases
    if (type === 'cases' && user.role === 'admin') {
      return NextResponse.json({ cases: demoCases });
    }

    // Admin: news
    if (type === 'news' && user.role === 'admin') {
      return NextResponse.json({ news: demoNews });
    }

    // Default: return user info
    return NextResponse.json({ user });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const body = await request.json();
    const { action } = body;

    // Admin: create/update case
    if (action === 'create-case' && user.role === 'admin') {
      const newCase = {
        id: `case-${Date.now()}`,
        ...body.data,
        date: new Date().toISOString().split('T')[0],
        status: 'published'
      };
      demoCases.push(newCase);
      return NextResponse.json({ success: true, data: newCase });
    }

    // Admin: create/update news
    if (action === 'create-news' && user.role === 'admin') {
      const newNews = {
        id: `news-${Date.now()}`,
        ...body.data,
        date: new Date().toISOString().split('T')[0],
        status: 'published'
      };
      demoNews.push(newNews);
      return NextResponse.json({ success: true, data: newNews });
    }

    return NextResponse.json({ error: '无效操作' }, { status: 400 });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}

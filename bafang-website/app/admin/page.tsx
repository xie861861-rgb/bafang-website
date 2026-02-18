'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
  subscriptionCount: number;
}

interface Subscription {
  id: string;
  userId: string;
  serviceName: string;
  serviceType: string;
  status: string;
  price: number;
}

interface Case {
  id: string;
  title: string;
  category: string;
  description: string;
  date: string;
}

interface News {
  id: string;
  title: string;
  category: string;
  summary: string;
  date: string;
}

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [cases, setCases] = useState<Case[]>([]);
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      const [authRes] = await Promise.all([fetch('/api/auth')]);
      const authData = await authRes.json();

      if (!authData.user || authData.user.role !== 'admin') {
        router.push('/login');
        return;
      }

      setUser(authData.user);

      // Fetch admin data
      const [membersRes, subsRes, casesRes, newsRes] = await Promise.all([
        fetch('/api/member?type=members'),
        fetch('/api/member?type=all-subscriptions'),
        fetch('/api/member?type=cases'),
        fetch('/api/member?type=news'),
      ]);

      const membersData = await membersRes.json();
      const subsData = await subsRes.json();
      const casesData = await casesRes.json();
      const newsData = await newsRes.json();

      setMembers(membersData.members || []);
      setSubscriptions(subsData.subscriptions || []);
      setCases(casesData.cases || []);
      setNews(newsData.news || []);
    } catch (error) {
      console.error('Failed to fetch admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'logout' }),
    });
    router.push('/login');
    router.refresh();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 text-green-400';
      case 'in-progress': return 'bg-blue-500/20 text-blue-400';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f]">
        <div className="animate-spin w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#12121a] border-r border-white/10 fixed h-full">
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-8 cursor-default">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="text-white font-semibold">管理后台</span>
          </div>

          <nav className="space-y-1">
            {[
              { id: 'dashboard', label: '数据概览', icon: '📊' },
              { id: 'members', label: '会员列表', icon: '👥' },
              { id: 'services', label: '服务管理', icon: '🎯' },
              { id: 'orders', label: '服务订单', icon: '📋' },
              { id: 'cases', label: '案例管理', icon: '📁' },
              { id: 'news', label: '资讯管理', icon: '📰' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === item.id
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-sm">{user?.name}</span>
            <button
              onClick={handleLogout}
              className="text-gray-400 hover:text-white text-sm"
            >
              退出
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-white">
            {activeTab === 'dashboard' && '数据概览'}
            {activeTab === 'members' && '会员列表'}
            {activeTab === 'services' && '服务管理'}
            {activeTab === 'orders' && '服务订单'}
            {activeTab === 'cases' && '案例管理'}
            {activeTab === 'news' && '资讯管理'}
          </h1>
          <span className="px-4 py-2 bg-purple-600/50 text-white rounded-lg text-sm">
            + 新建
          </span>
        </div>

        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-4 gap-6">
              <div className="bg-[#12121a] border border-white/10 rounded-xl p-6">
                <p className="text-gray-400 text-sm mb-1">会员总数</p>
                <p className="text-3xl font-bold text-white">{members.length}</p>
              </div>
              <div className="bg-[#12121a] border border-white/10 rounded-xl p-6">
                <p className="text-gray-400 text-sm mb-1">活跃订单</p>
                <p className="text-3xl font-bold text-purple-400">
                  {subscriptions.filter(s => s.status === 'in-progress').length}
                </p>
              </div>
              <div className="bg-[#12121a] border border-white/10 rounded-xl p-6">
                <p className="text-gray-400 text-sm mb-1">案例总数</p>
                <p className="text-3xl font-bold text-cyan-400">{cases.length}</p>
              </div>
              <div className="bg-[#12121a] border border-white/10 rounded-xl p-6">
                <p className="text-gray-400 text-sm mb-1">资讯总数</p>
                <p className="text-3xl font-bold text-green-400">{news.length}</p>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-[#12121a] border border-white/10 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">最近订单</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left text-gray-400 text-sm font-medium py-3">服务名称</th>
                      <th className="text-left text-gray-400 text-sm font-medium py-3">用户ID</th>
                      <th className="text-left text-gray-400 text-sm font-medium py-3">金额</th>
                      <th className="text-left text-gray-400 text-sm font-medium py-3">状态</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subscriptions.slice(0, 5).map((sub) => (
                      <tr key={sub.id} className="border-b border-white/5">
                        <td className="py-3 text-white">{sub.serviceName}</td>
                        <td className="py-3 text-gray-400">{sub.userId}</td>
                        <td className="py-3 text-white">¥{sub.price.toLocaleString()}</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded text-xs ${getStatusColor(sub.status)}`}>
                            {sub.status === 'in-progress' ? '进行中' : sub.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Members */}
        {activeTab === 'members' && (
          <div className="bg-[#12121a] border border-white/10 rounded-xl">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">会员</th>
                    <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">邮箱</th>
                    <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">手机</th>
                    <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">订阅数</th>
                    <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">注册时间</th>
                    <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((member) => (
                    <tr key={member.id} className="border-b border-white/5 hover:bg-white/5">
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                            <span className="text-white text-sm font-medium">
                              {member.name.charAt(0)}
                            </span>
                          </div>
                          <span className="text-white font-medium">{member.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-gray-400">{member.email}</td>
                      <td className="py-4 px-6 text-gray-400">{member.phone}</td>
                      <td className="py-4 px-6">
                        <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded text-sm">
                          {member.subscriptionCount}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-gray-400">
                        {new Date(member.createdAt).toLocaleDateString('zh-CN')}
                      </td>
                      <td className="py-4 px-6">
                        <button 
                          onClick={() => setSelectedMember(member)}
                          className="text-purple-400 hover:text-purple-300 text-sm"
                        >
                          查看详情
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Services */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#12121a] border border-purple-500/30 rounded-xl p-6">
                <div className="text-purple-400 text-sm font-medium mb-2">模块一</div>
                <h3 className="text-xl font-bold text-white mb-2">经营诊断与AI部署</h3>
                <p className="text-gray-400 text-sm mb-4">核心交付 · 所有客户从这开始</p>
                <p className="text-2xl font-bold text-white">¥9,999起</p>
              </div>
              <div className="bg-[#12121a] border border-cyan-500/30 rounded-xl p-6">
                <div className="text-cyan-400 text-sm font-medium mb-2">模块二</div>
                <h3 className="text-xl font-bold text-white mb-2">资源激活与资金配置</h3>
                <p className="text-gray-400 text-sm mb-4">增强模块 · 按需启用</p>
                <p className="text-2xl font-bold text-white">¥19,999起</p>
              </div>
              <div className="bg-[#12121a] border border-green-500/30 rounded-xl p-6">
                <div className="text-green-400 text-sm font-medium mb-2">模块三</div>
                <h3 className="text-xl font-bold text-white mb-2">持续运营与增长循环</h3>
                <p className="text-gray-400 text-sm mb-4">飞轮引擎 · 长期陪跑</p>
                <p className="text-2xl font-bold text-white">¥29,999起</p>
              </div>
            </div>
            
            <div className="bg-[#12121a] border border-white/10 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">服务说明</h3>
              <div className="grid md:grid-cols-2 gap-6 text-gray-400 text-sm">
                <div>
                  <h4 className="text-white font-medium mb-2">模块一：经营诊断与AI部署</h4>
                  <ul className="space-y-1">
                    <li>• 企业经营现状全面诊断</li>
                    <li>• AI工具部署与应用培训</li>
                    <li>• 数字化流程优化建议</li>
                    <li>• 定制化AI解决方案</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-medium mb-2">模块二：资源激活与资金配置</h4>
                  <ul className="space-y-1">
                    <li>• 营销资源整合与激活</li>
                    <li>• 融资方案设计与对接</li>
                    <li>• 预算分配与投放优化</li>
                    <li>• 渠道拓展策略</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-medium mb-2">模块三：持续运营与增长循环</h4>
                  <ul className="space-y-1">
                    <li>• 月度经营分析报告</li>
                    <li>• 增长策略持续优化</li>
                    <li>• 团队培训与能力建设</li>
                    <li>• 长期陪跑服务</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Orders */}
        {activeTab === 'orders' && (
          <div className="bg-[#12121a] border border-white/10 rounded-xl">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">订单ID</th>
                    <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">服务名称</th>
                    <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">用户ID</th>
                    <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">金额</th>
                    <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">状态</th>
                    <th className="text-left text-gray-400 text-sm font-medium py-4 px-6">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {subscriptions.map((sub) => (
                    <tr key={sub.id} className="border-b border-white/5 hover:bg-white/5">
                      <td className="py-4 px-6 text-gray-400 text-sm">{sub.id}</td>
                      <td className="py-4 px-6 text-white font-medium">{sub.serviceName}</td>
                      <td className="py-4 px-6 text-gray-400">{sub.userId}</td>
                      <td className="py-4 px-6 text-white">¥{sub.price.toLocaleString()}</td>
                      <td className="py-4 px-6">
                        <span className={`px-2 py-1 rounded text-xs ${getStatusColor(sub.status)}`}>
                          {sub.status === 'in-progress' ? '进行中' : sub.status}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-gray-500 text-sm">
                          管理
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Cases */}
        {activeTab === 'cases' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <span className="px-4 py-2 bg-purple-600/50 text-white rounded-lg text-sm">
                + 添加案例
              </span>
            </div>
            <div className="grid gap-4">
              {cases.map((c) => (
                <div key={c.id} className="bg-[#12121a] border border-white/10 rounded-xl p-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-medium mb-1">{c.title}</h3>
                    <p className="text-gray-400 text-sm mb-2">{c.description}</p>
                    <div className="flex items-center space-x-3 text-xs text-gray-500">
                      <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded">{c.category}</span>
                      <span>{c.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 text-gray-500 text-sm">编辑</span>
                    <span className="px-3 py-1 text-gray-500 text-sm">删除</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* News */}
        {activeTab === 'news' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <span className="px-4 py-2 bg-purple-600/50 text-white rounded-lg text-sm">
                + 添加资讯
              </span>
            </div>
            <div className="grid gap-4">
              {news.map((n) => (
                <div key={n.id} className="bg-[#12121a] border border-white/10 rounded-xl p-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-medium mb-1">{n.title}</h3>
                    <p className="text-gray-400 text-sm mb-2">{n.summary}</p>
                    <div className="flex items-center space-x-3 text-xs text-gray-500">
                      <span className="px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded">{n.category}</span>
                      <span>{n.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 text-gray-500 text-sm">编辑</span>
                    <span className="px-3 py-1 text-gray-500 text-sm">删除</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

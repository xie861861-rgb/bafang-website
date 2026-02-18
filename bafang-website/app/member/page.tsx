'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: string;
}

interface Subscription {
  id: string;
  serviceName: string;
  serviceType: string;
  status: string;
  progress: number;
  startDate: string;
  endDate?: string;
  price: number;
  diagnosisReport?: {
    score: number;
    summary: string;
    issues: string[];
    recommendations: string[];
  };
  resourceConfig?: {
    budget: number;
    allocated: number;
    channels: string[];
  };
  growthReport?: {
    month: string;
    revenue: number;
    growth: number;
    metrics: Record<string, number>;
  };
}

export default function MemberPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('services');

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const [authRes, subRes] = await Promise.all([
        fetch('/api/auth'),
        fetch('/api/member?type=subscriptions')
      ]);

      const authData = await authRes.json();
      const subData = await subRes.json();

      if (!authData.user) {
        router.push('/login');
        return;
      }

      setUser(authData.user);
      setSubscriptions(subData.subscriptions || []);
    } catch (error) {
      console.error('Failed to fetch user data:', error);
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

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return '已完成';
      case 'in-progress': return '进行中';
      case 'pending': return '待开始';
      default: return status;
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
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#12121a]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 cursor-default">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">B</span>
              </div>
              <span className="text-white font-semibold">八方云领科技</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-400">欢迎，{user?.name}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
              >
                退出登录
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-purple-600/20 to-cyan-600/20 border border-purple-500/20 rounded-2xl p-8 mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">欢迎来到会员中心</h1>
          <p className="text-gray-400">查看您的服务订阅、AI诊断报告和增长数据</p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 bg-[#12121a] p-1 rounded-xl">
          {[
            { id: 'services', label: '我的服务' },
            { id: 'diagnosis', label: 'AI诊断报告' },
            { id: 'resource', label: '资源资金配置' },
            { id: 'growth', label: '增长报告' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Tab */}
        {activeTab === 'services' && (
          <div className="grid gap-6">
            {subscriptions.length === 0 ? (
              <div className="bg-[#12121a] border border-white/10 rounded-2xl p-12 text-center">
                <p className="text-gray-400 mb-4">暂无订阅服务</p>
                <Link href="/services" className="text-purple-400 hover:text-purple-300">
                  了解我们的服务 →
                </Link>
              </div>
            ) : (
              subscriptions.map((sub) => (
                <div key={sub.id} className="bg-[#12121a] border border-white/10 rounded-2xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1">{sub.serviceName}</h3>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs ${getStatusColor(sub.status)}`}>
                        {getStatusText(sub.status)}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-white">¥{sub.price.toLocaleString()}</p>
                      <p className="text-gray-500 text-sm">
                        {new Date(sub.startDate).toLocaleDateString('zh-CN')}
                      </p>
                    </div>
                  </div>
                  
                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">服务进度</span>
                      <span className="text-white">{sub.progress}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full transition-all"
                        style={{ width: `${sub.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">
                      有效期：{new Date(sub.startDate).toLocaleDateString('zh-CN')} - 
                      {sub.endDate ? new Date(sub.endDate).toLocaleDateString('zh-CN') : '进行中'}
                    </span>
                    <span className="text-gray-500">
                      查看详情 →
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Diagnosis Tab */}
        {activeTab === 'diagnosis' && (
          <div className="space-y-6">
            {subscriptions.filter(s => s.diagnosisReport).map((sub) => (
              <div key={sub.id} className="bg-[#12121a] border border-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4">{sub.serviceName} - AI诊断报告</h3>
                
                <div className="flex items-center mb-6">
                  <div className="relative w-24 h-24">
                    <svg className="w-24 h-24 transform -rotate-90">
                      <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="none" className="text-white/10" />
                      <circle
                        cx="48" cy="48" r="40"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={`${sub.diagnosisReport!.score * 2.51} 251`}
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#9333ea" />
                          <stop offset="100%" stopColor="#06b6d4" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-3xl font-bold text-white">{sub.diagnosisReport!.score}</span>
                    </div>
                  </div>
                  <div className="ml-6">
                    <p className="text-gray-400 text-sm">综合评分</p>
                    <p className="text-white mt-1">{sub.diagnosisReport!.summary}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-[#0a0a0f] rounded-xl p-4">
                    <h4 className="text-white font-medium mb-3">发现问题</h4>
                    <ul className="space-y-2">
                      {sub.diagnosisReport!.issues.map((issue, i) => (
                        <li key={i} className="flex items-start text-gray-400 text-sm">
                          <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                          {issue}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-[#0a0a0f] rounded-xl p-4">
                    <h4 className="text-white font-medium mb-3">优化建议</h4>
                    <ul className="space-y-2">
                      {sub.diagnosisReport!.recommendations.map((rec, i) => (
                        <li key={i} className="flex items-start text-gray-400 text-sm">
                          <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
            {subscriptions.filter(s => s.diagnosisReport).length === 0 && (
              <div className="bg-[#12121a] border border-white/10 rounded-2xl p-12 text-center">
                <p className="text-gray-400">暂无诊断报告</p>
              </div>
            )}
          </div>
        )}

        {/* Resource Tab */}
        {activeTab === 'resource' && (
          <div className="space-y-6">
            {subscriptions.filter(s => s.resourceConfig).map((sub) => (
              <div key={sub.id} className="bg-[#12121a] border border-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-6">资源资金配置</h3>
                
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-[#0a0a0f] rounded-xl p-4">
                    <p className="text-gray-400 text-sm mb-1">预算总额</p>
                    <p className="text-2xl font-bold text-white">¥{sub.resourceConfig!.budget.toLocaleString()}</p>
                  </div>
                  <div className="bg-[#0a0a0f] rounded-xl p-4">
                    <p className="text-gray-400 text-sm mb-1">已分配</p>
                    <p className="text-2xl font-bold text-purple-400">¥{sub.resourceConfig!.allocated.toLocaleString()}</p>
                  </div>
                  <div className="bg-[#0a0a0f] rounded-xl p-4">
                    <p className="text-gray-400 text-sm mb-1">剩余可用</p>
                    <p className="text-2xl font-bold text-cyan-400">
                      ¥{(sub.resourceConfig!.budget - sub.resourceConfig!.allocated).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">资金使用率</span>
                    <span className="text-white">
                      {Math.round((sub.resourceConfig!.allocated / sub.resourceConfig!.budget) * 100)}%
                    </span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full"
                      style={{ width: `${(sub.resourceConfig!.allocated / sub.resourceConfig!.budget) * 100}%` }}
                    />
                  </div>
                </div>

                <div>
                  <h4 className="text-white font-medium mb-3">投放渠道</h4>
                  <div className="flex flex-wrap gap-2">
                    {sub.resourceConfig!.channels.map((channel, i) => (
                      <span key={i} className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm">
                        {channel}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {subscriptions.filter(s => s.resourceConfig).length === 0 && (
              <div className="bg-[#12121a] border border-white/10 rounded-2xl p-12 text-center">
                <p className="text-gray-400">暂无资源配置</p>
              </div>
            )}
          </div>
        )}

        {/* Growth Tab */}
        {activeTab === 'growth' && (
          <div className="space-y-6">
            {subscriptions.filter(s => s.growthReport).map((sub) => (
              <div key={sub.id} className="bg-[#12121a] border border-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-6">增长报告 - {sub.growthReport!.month}</h3>
                
                <div className="grid md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-[#0a0a0f] rounded-xl p-4">
                    <p className="text-gray-400 text-sm mb-1">月营收</p>
                    <p className="text-2xl font-bold text-white">¥{sub.growthReport!.revenue.toLocaleString()}</p>
                  </div>
                  <div className="bg-[#0a0a0f] rounded-xl p-4">
                    <p className="text-gray-400 text-sm mb-1">增长率</p>
                    <p className="text-2xl font-bold text-green-400">+{sub.growthReport!.growth}%</p>
                  </div>
                  <div className="bg-[#0a0a0f] rounded-xl p-4">
                    <p className="text-gray-400 text-sm mb-1">获客数</p>
                    <p className="text-2xl font-bold text-purple-400">{sub.growthReport!.metrics.leads}</p>
                  </div>
                  <div className="bg-[#0a0a0f] rounded-xl p-4">
                    <p className="text-gray-400 text-sm mb-1">转化率</p>
                    <p className="text-2xl font-bold text-cyan-400">{sub.growthReport!.metrics.conversion}%</p>
                  </div>
                </div>

                <div className="bg-[#0a0a0f] rounded-xl p-4">
                  <h4 className="text-white font-medium mb-3">关键指标</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <p className="text-gray-400 text-sm">线索数量</p>
                      <p className="text-xl font-bold text-white">{sub.growthReport!.metrics.leads}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-400 text-sm">转化率</p>
                      <p className="text-xl font-bold text-white">{sub.growthReport!.metrics.conversion}%</p>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-400 text-sm">客户留存</p>
                      <p className="text-xl font-bold text-white">{sub.growthReport!.metrics.retention}%</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {subscriptions.filter(s => s.growthReport).length === 0 && (
              <div className="bg-[#12121a] border border-white/10 rounded-2xl p-12 text-center">
                <p className="text-gray-400">暂无增长报告</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

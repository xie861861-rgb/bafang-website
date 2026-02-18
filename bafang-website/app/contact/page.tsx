"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    company: "",
    industry: "",
    revenue: "",
    problem: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("感谢您的预约！我们会在24小时内与您联系。");
  };

  const revenueOptions = [
    "500万以下",
    "500-1000万",
    "1000-5000万",
    "5000万以上"
  ];

  return (
    <div className="grid-pattern">
      {/* Hero */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-6">预约免费诊断</h1>
          <p className="text-xl text-gray-400 mb-4">一次30分钟的对话，帮你看清AI能为你的企业做什么</p>
        </div>
      </section>

      {/* What We'll Discuss */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#12121a] border border-purple-500/20 rounded-2xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">我们会聊三件事</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-[#0a0a0f] rounded-xl">
                <div className="w-12 h-12 mx-auto rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-xl mb-4">1</div>
                <h3 className="text-white font-medium mb-2">你的企业现在最大的痛点是什么</h3>
              </div>
              <div className="text-center p-6 bg-[#0a0a0f] rounded-xl">
                <div className="w-12 h-12 mx-auto rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold text-xl mb-4">2</div>
                <h3 className="text-white font-medium mb-2">AI能不能帮到你 具体怎么帮</h3>
              </div>
              <div className="text-center p-6 bg-[#0a0a0f] rounded-xl">
                <div className="w-12 h-12 mx-auto rounded-full bg-green-500/20 flex items-center justify-center text-green-400 font-bold text-xl mb-4">3</div>
                <h3 className="text-white font-medium mb-2">你的资源有没有被充分利用</h3>
              </div>
            </div>
            <p className="text-center text-gray-500 mt-8">
              不推销 不套路 只帮你看清楚
              <br />
              聊完觉得有价值再谈下一步
            </p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-12 px-6 pb-24">
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-[#12121a] border border-white/10 rounded-2xl p-8">
            <div className="space-y-6">
              <div>
                <label className="block text-white font-medium mb-2">姓名</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0a0a0f] border border-white/10 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                  placeholder="请输入您的姓名"
                  required
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">手机</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0a0a0f] border border-white/10 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                  placeholder="请输入您的手机号码"
                  required
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">公司名称</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0a0a0f] border border-white/10 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                  placeholder="请输入公司名称"
                  required
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">所在行业</label>
                <input
                  type="text"
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0a0a0f] border border-white/10 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                  placeholder="请输入所在行业"
                  required
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">年营收规模</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {revenueOptions.map((option, index) => (
                    <label
                      key={index}
                      className={`flex items-center justify-center p-3 rounded-lg border cursor-pointer transition-all ${
                        formData.revenue === option
                          ? "border-purple-500 bg-purple-500/10 text-white"
                          : "border-white/10 text-gray-400 hover:border-white/30"
                      }`}
                    >
                      <input
                        type="radio"
                        name="revenue"
                        value={option}
                        checked={formData.revenue === option}
                        onChange={(e) => setFormData({ ...formData, revenue: e.target.value })}
                        className="sr-only"
                      />
                      <span className="text-sm">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">你最想解决的问题</label>
                <textarea
                  value={formData.problem}
                  onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0a0a0f] border border-white/10 rounded-lg text-white focus:border-purple-500 focus:outline-none resize-none"
                  rows={4}
                  placeholder="请描述您最想解决的问题..."
                  required
                />
              </div>
              
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all glow-button"
              >
                提交预约
              </button>
            </div>
          </form>
          
          <div className="text-center mt-8">
            <p className="text-gray-500 mb-4">或者直接添加微信</p>
            <div className="inline-flex items-center gap-4">
              <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center">
                <span className="text-gray-400 text-xs">微信二维码</span>
              </div>
            </div>
            <p className="text-purple-400 mt-4">微信号：138XXXX8888</p>
          </div>
          
          <p className="text-center text-gray-500 mt-8">
            提交后我们会在24小时内与您联系确认诊断对话的时间
          </p>
        </div>
      </section>
    </div>
  );
}

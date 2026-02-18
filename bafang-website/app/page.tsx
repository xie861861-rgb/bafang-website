import Link from "next/link";
import { ArrowRight, TrendingDown, Wallet, Brain, MessageSquare, BarChart3, Target, Users, Zap, Award, ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <div className="grid-pattern">
      {/* Hero Section */}
      <section className="min-h-[90vh] flex items-center justify-center relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[128px]" />
        </div>
        
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm mb-8">
            <Zap className="w-4 h-4" />
            <span>AI赋能 × 资源激活 × 持续增长</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            帮中小企业用AI
            <br />
            <span className="gradient-text">赚更多钱</span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            一站式企业增长解决方案
            <br />
            <span className="text-gray-500">AI赋能 × 资源激活 × 持续增长</span>
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/contact" 
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all glow-button"
            >
              免费诊断，了解AI能帮你做什么
            </Link>
            <Link 
              href="/services" 
              className="px-8 py-4 border border-white/20 text-white rounded-xl font-semibold text-lg hover:bg-white/5 transition-all"
            >
              了解服务详情
            </Link>
          </div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">你的企业是否正在面临这些问题？</h2>
            <p className="text-gray-400">这不是四个问题，是一个问题的四个面</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            <div className="bg-[#12121a] border border-white/10 rounded-2xl p-6 card-hover border-glow">
              <div className="w-14 h-14 rounded-xl bg-red-500/10 flex items-center justify-center mb-4">
                <TrendingDown className="w-7 h-7 text-red-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">增长停滞</h3>
              <ul className="space-y-2 text-gray-400">
                <li>• 获客方式老化</li>
                <li>• 营收上不去</li>
              </ul>
            </div>
            
            <div className="bg-[#12121a] border border-white/10 rounded-2xl p-6 card-hover border-glow">
              <div className="w-14 h-14 rounded-xl bg-orange-500/10 flex items-center justify-center mb-4">
                <Wallet className="w-7 h-7 text-orange-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">利润缩水</h3>
              <ul className="space-y-2 text-gray-400">
                <li>• 人多效率低</li>
                <li>• 成本降不了</li>
              </ul>
            </div>
            
            <div className="bg-[#12121a] border border-white/10 rounded-2xl p-6 card-hover border-glow">
              <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">资源沉睡</h3>
              <ul className="space-y-2 text-gray-400">
                <li>• 有资产没现金流</li>
                <li>• 想扩张没钱</li>
              </ul>
            </div>
            
            <div className="bg-[#12121a] border border-white/10 rounded-2xl p-6 card-hover border-glow">
              <div className="w-14 h-14 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4">
                <Brain className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">想用AI</h3>
              <ul className="space-y-2 text-gray-400">
                <li>• 不知道怎么用</li>
                <li>• 用在哪</li>
              </ul>
            </div>
          </div>
          
          <p className="text-center text-2xl text-white mt-12">
            这不是四个问题，是一个问题的四个面。
            <br />
            <span className="gradient-text">我们用一套方案，同时解决。</span>
          </p>
        </div>
      </section>

      {/* Solutions Overview */}
      <section className="py-24 px-6 bg-[#0d0d12]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">AI增长引擎计划</h2>
            <p className="text-xl text-gray-400">三个模块，步步落地</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Module 1 */}
            <div className="bg-[#12121a] border border-purple-500/20 rounded-2xl p-8 card-hover relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-[64px] group-hover:bg-purple-500/20 transition-all" />
              <div className="relative z-10">
                <div className="text-purple-400 text-sm font-medium mb-2">模块一</div>
                <h3 className="text-2xl font-bold text-white mb-4">经营诊断与AI部署</h3>
                <p className="text-gray-400 mb-6">找到你最值得优化的环节，直接部署AI工具，直接见效</p>
                <Link href="/services#module1" className="inline-flex items-center text-purple-400 hover:text-purple-300">
                  了解详情 <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
            
            {/* Module 2 */}
            <div className="bg-[#12121a] border border-cyan-500/20 rounded-2xl p-8 card-hover relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-[64px] group-hover:bg-cyan-500/20 transition-all" />
              <div className="relative z-10">
                <div className="text-cyan-400 text-sm font-medium mb-2">模块二</div>
                <h3 className="text-2xl font-bold text-white mb-4">资源激活与资金配置</h3>
                <p className="text-gray-400 mb-6">把沉睡的资源变成增长弹药，低成本获得经营资金</p>
                <Link href="/services#module2" className="inline-flex items-center text-cyan-400 hover:text-cyan-300">
                  了解详情 <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
            
            {/* Module 3 */}
            <div className="bg-[#12121a] border border-green-500/20 rounded-2xl p-8 card-hover relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-[64px] group-hover:bg-green-500/20 transition-all" />
              <div className="relative z-10">
                <div className="text-green-400 text-sm font-medium mb-2">模块三</div>
                <h3 className="text-2xl font-bold text-white mb-4">持续运营与增长循环</h3>
                <p className="text-gray-400 mb-6">不做完就走，陪你一起增长，业绩提成，利益绑定</p>
                <Link href="/services#module3" className="inline-flex items-center text-green-400 hover:text-green-300">
                  了解详情 <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Data */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">我们帮企业实现的效果</h2>
            <p className="text-gray-400">所有数字以诊断评估为准，做不到的不会说</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-[#12121a] border border-white/10 rounded-2xl p-8 text-center">
              <div className="text-5xl font-bold gradient-text mb-2">15-50%</div>
              <div className="text-gray-400">营收提升</div>
            </div>
            <div className="bg-[#12121a] border border-white/10 rounded-2xl p-8 text-center">
              <div className="text-5xl font-bold gradient-text mb-2">20-40%</div>
              <div className="text-gray-400">成本下降</div>
            </div>
            <div className="bg-[#12121a] border border-white/10 rounded-2xl p-8 text-center">
              <div className="text-5xl font-bold gradient-text mb-2">30-60%</div>
              <div className="text-gray-400">人效提升</div>
            </div>
            <div className="bg-[#12121a] border border-white/10 rounded-2xl p-8 text-center">
              <div className="text-5xl font-bold gradient-text mb-2">50-2000万</div>
              <div className="text-gray-400">可激活资金</div>
            </div>
          </div>
          
          <p className="text-center text-gray-500 mt-8">
            做不到的不会说，说了的一定做到
          </p>
        </div>
      </section>

      {/* AI Applications */}
      <section className="py-24 px-6 bg-[#0d0d12]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">AI能帮你的企业做什么</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#12121a] border border-white/10 rounded-2xl p-6 card-hover border-glow">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">智能获客</h3>
              <p className="text-gray-400 text-sm mb-3">AI内容生产、精准投放、私域自动运营</p>
              <div className="text-purple-400 text-sm font-medium">获客成本 ↓30-50%</div>
            </div>
            
            <div className="bg-[#12121a] border border-white/10 rounded-2xl p-6 card-hover border-glow">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">AI客服</h3>
              <p className="text-gray-400 text-sm mb-3">自动应答、24小时在线、智能分流</p>
              <div className="text-cyan-400 text-sm font-medium">人力成本 ↓40-60%</div>
            </div>
            
            <div className="bg-[#12121a] border border-white/10 rounded-2xl p-6 card-hover border-glow">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">数据决策</h3>
              <p className="text-gray-400 text-sm mb-3">经营看板、异常预警、趋势预测</p>
              <div className="text-green-400 text-sm font-medium">决策速度 ↑3-5倍</div>
            </div>
            
            <div className="bg-[#12121a] border border-white/10 rounded-2xl p-6 card-hover border-glow">
              <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">销售提效</h3>
              <p className="text-gray-400 text-sm mb-3">客户自动跟进、智能报价、话术辅助</p>
              <div className="text-orange-400 text-sm font-medium">转化率 ↑20-40%</div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link href="/services" className="inline-flex items-center text-purple-400 hover:text-purple-300 text-lg">
              查看更多应用场景 <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Cases Preview */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">客户案例</h2>
          </div>
          
          <div className="bg-[#12121a] border border-purple-500/20 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="text-purple-400 text-sm font-medium mb-2">案例一</div>
                <h3 className="text-2xl font-bold text-white mb-4">制造业 · XX精密机械有限公司</h3>
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">月营收</span>
                    <span className="text-white font-semibold">800万 → 1200万</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">获客成本</span>
                    <span className="text-white font-semibold">180元 → 108元</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">客服团队</span>
                    <span className="text-white font-semibold">12人 → 5人</span>
                  </div>
                </div>
                <p className="text-gray-400 italic">
                  "之前试过很多数字化工具，都没落地见效，八方云领的AI方案不仅帮我们降了成本，还实实在在提升了营收，最省心的是他们全程陪跑..."
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-purple-500/10 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold gradient-text mb-1">+50%</div>
                  <div className="text-gray-400 text-sm">营收增长</div>
                </div>
                <div className="bg-cyan-500/10 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold gradient-text mb-1">-40%</div>
                  <div className="text-gray-400 text-sm">成本降低</div>
                </div>
                <div className="bg-green-500/10 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold gradient-text mb-1">+60%</div>
                  <div className="text-gray-400 text-sm">人效提升</div>
                </div>
                <div className="bg-orange-500/10 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold gradient-text mb-1">-58%</div>
                  <div className="text-gray-400 text-sm">获客成本</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link href="/cases" className="inline-flex items-center text-purple-400 hover:text-purple-300 text-lg">
              查看更多案例 <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 bg-[#0d0d12]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">为什么选八方云领</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-[#12121a] border border-white/10 rounded-2xl p-8 text-center card-hover">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-purple-500/20 flex items-center justify-center mb-4">
                <Award className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">懂战略</h3>
              <p className="text-gray-400 text-sm">IBM企业咨询方法论</p>
            </div>
            
            <div className="bg-[#12121a] border border-white/10 rounded-2xl p-8 text-center card-hover">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-500/20 flex items-center justify-center mb-4">
                <Brain className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">懂AI</h3>
              <p className="text-gray-400 text-sm">智能体开发与部署</p>
            </div>
            
            <div className="bg-[#12121a] border border-white/10 rounded-2xl p-8 text-center card-hover">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-green-500/20 flex items-center justify-center mb-4">
                <Wallet className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">懂资本</h3>
              <p className="text-gray-400 text-sm">产业基金与并购实战</p>
            </div>
            
            <div className="bg-[#12121a] border border-white/10 rounded-2xl p-8 text-center card-hover">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-orange-500/20 flex items-center justify-center mb-4">
                <Zap className="w-8 h-8 text-orange-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">懂落地</h3>
              <p className="text-gray-400 text-sm">亲自下场数据说话</p>
            </div>
          </div>
          
          <p className="text-center text-gray-400 mt-12 text-lg">
            不是卖软件的，不是做贷款的，不是画PPT的。
            <br />
            <span className="text-white">是帮你把资源变成营收，把营收变成利润，把利润变成持续增长的人</span>
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-cyan-900/20" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-6">想知道AI能帮你的企业做什么？</h2>
          <p className="text-xl text-gray-400 mb-4">一次30分钟的免费诊断对话</p>
          
          <div className="bg-[#12121a]/80 border border-white/10 rounded-2xl p-8 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold">1</div>
                <div>
                  <div className="text-white font-medium">聊聊你的企业现状和痛点</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold">2</div>
                <div>
                  <div className="text-white font-medium">看看AI能不能帮到你</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 font-bold">3</div>
                <div>
                  <div className="text-white font-medium">你的资源有没有被充分利用</div>
                </div>
              </div>
            </div>
          </div>
          
          <p className="text-gray-500 mb-8">不推销 不套路 只帮你看清楚</p>
          
          <Link 
            href="/contact" 
            className="inline-block px-10 py-5 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-xl font-semibold text-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all glow-button"
          >
            立即预约免费诊断
          </Link>
          
          <p className="text-gray-500 mt-6">或直接添加微信：138XXXX8888</p>
        </div>
      </section>
    </div>
  );
}

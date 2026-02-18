import Link from "next/link";
import { ArrowRight, CheckCircle2, Brain, Wallet, TrendingUp, Users, BarChart3, MessageSquare, Target, Zap } from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="grid-pattern">
      {/* Hero */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            AI增长引擎计划
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            三个模块 步步落地 持续增长
          </p>
          
          {/* Growth Flywheel */}
          <div className="bg-[#12121a] border border-purple-500/20 rounded-2xl p-8 mb-12">
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
              <div className="flex items-center gap-2 text-purple-400">
                <Brain className="w-5 h-5" />
                <span>AI赋能</span>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-600" />
              <div className="flex items-center gap-2 text-white">
                <TrendingUp className="w-5 h-5 text-green-400" />
                <span>营收提升</span>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-600" />
              <div className="flex items-center gap-2 text-cyan-400">
                <CheckCircle2 className="w-5 h-5" />
                <span>资质增强</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                ↓
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Wallet className="w-5 h-5" />
                <span>资金投入 ←</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                ↓
              </div>
              <div className="flex items-center gap-2 text-purple-400">
                <TrendingUp className="w-5 h-5" />
                <span>融资能力提升</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#12121a] border border-purple-500/30 rounded-xl p-6">
              <div className="text-purple-400 text-sm font-medium mb-2">模块一</div>
              <h3 className="text-xl font-bold text-white mb-2">经营诊断与AI部署</h3>
              <p className="text-gray-400 text-sm">核心交付 · 所有客户从这开始</p>
            </div>
            <div className="bg-[#12121a] border border-cyan-500/30 rounded-xl p-6">
              <div className="text-cyan-400 text-sm font-medium mb-2">模块二</div>
              <h3 className="text-xl font-bold text-white mb-2">资源激活与资金配置</h3>
              <p className="text-gray-400 text-sm">增强模块 · 按需启用</p>
            </div>
            <div className="bg-[#12121a] border border-green-500/30 rounded-xl p-6">
              <div className="text-green-400 text-sm font-medium mb-2">模块三</div>
              <h3 className="text-xl font-bold text-white mb-2">持续运营与增长循环</h3>
              <p className="text-gray-400 text-sm">飞轮引擎 · 长期陪跑</p>
            </div>
          </div>
        </div>
      </section>

      {/* Module 1 */}
      <section id="module1" className="py-24 px-6 bg-[#0d0d12]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <div className="text-purple-400 text-sm font-medium mb-2">模块一</div>
            <h2 className="text-4xl font-bold text-white mb-4">经营诊断与AI部署</h2>
            <p className="text-xl text-gray-400">"找到最值得优化的环节，直接部署，直接见效"</p>
          </div>
          
          {/* Service Flow */}
          <div className="bg-[#12121a] border border-white/10 rounded-2xl p-8 mb-12">
            <h3 className="text-xl font-semibold text-white mb-6">服务流程</h3>
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-0">
              <div className="text-center">
                <div className="w-16 h-16 rounded-xl bg-purple-500/20 flex items-center justify-center mb-2 mx-auto">
                  <span className="text-purple-400 font-bold">1</span>
                </div>
                <div className="text-white font-medium">经营诊断</div>
                <div className="text-gray-500 text-sm">1-2周</div>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-600 mx-2 md:mx-4" />
              <div className="text-center">
                <div className="w-16 h-16 rounded-xl bg-purple-500/20 flex items-center justify-center mb-2 mx-auto">
                  <span className="text-purple-400 font-bold">2</span>
                </div>
                <div className="text-white font-medium">方案设计</div>
                <div className="text-gray-500 text-sm">1周</div>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-600 mx-2 md:mx-4" />
              <div className="text-center">
                <div className="w-16 h-16 rounded-xl bg-purple-500/20 flex items-center justify-center mb-2 mx-auto">
                  <span className="text-purple-400 font-bold">3</span>
                </div>
                <div className="text-white font-medium">部署实施</div>
                <div className="text-gray-500 text-sm">2-4周</div>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-600 mx-2 md:mx-4" />
              <div className="text-center">
                <div className="w-16 h-16 rounded-xl bg-purple-500/20 flex items-center justify-center mb-2 mx-auto">
                  <span className="text-purple-400 font-bold">4</span>
                </div>
                <div className="text-white font-medium">运行优化</div>
                <div className="text-gray-500 text-sm">4-8周</div>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-600 mx-2 md:mx-4" />
              <div className="text-center">
                <div className="w-16 h-16 rounded-xl bg-purple-500/20 flex items-center justify-center mb-2 mx-auto">
                  <span className="text-purple-400 font-bold">5</span>
                </div>
                <div className="text-white font-medium">效果验证</div>
                <div className="text-gray-500 text-sm">第12周</div>
              </div>
            </div>
          </div>
          
          {/* Four Scenarios */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-[#12121a] border border-white/10 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <Target className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">智能获客</h3>
              </div>
              <p className="text-gray-400 text-sm mb-4">基于企业行业特性，开发专属AI内容生产工具，实现精准投放、私域自动运营</p>
              <div className="text-purple-400 font-medium">获客成本 ↓30-50%</div>
            </div>
            
            <div className="bg-[#12121a] border border-white/10 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">AI客服</h3>
              </div>
              <p className="text-gray-400 text-sm mb-4">部署智能应答系统，24小时在线响应客户咨询，自动分流复杂问题至人工</p>
              <div className="text-cyan-400 font-medium">人力成本 ↓40-60%</div>
            </div>
            
            <div className="bg-[#12121a] border border-white/10 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-green-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">数据决策</h3>
              </div>
              <p className="text-gray-400 text-sm mb-4">搭建企业专属经营看板，实时监控经营数据，智能预警异常情况、预测行业趋势</p>
              <div className="text-green-400 font-medium">决策速度 ↑3-5倍</div>
            </div>
            
            <div className="bg-[#12121a] border border-white/10 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-orange-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">销售提效</h3>
              </div>
              <p className="text-gray-400 text-sm mb-4">开发AI话术辅助、智能报价工具，实现客户自动跟进，优化销售流程</p>
              <div className="text-orange-400 font-medium">转化率 ↑20-40%</div>
            </div>
          </div>
          
          {/* Diagnostics */}
          <div className="bg-[#12121a] border border-purple-500/20 rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-white mb-6">诊断包含什么</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-purple-400 mt-0.5" />
                <div>
                  <div className="text-white font-medium">商业模式与盈利结构分析</div>
                  <div className="text-gray-500 text-sm">深入拆解企业现有商业模式，分析盈利点与短板</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-purple-400 mt-0.5" />
                <div>
                  <div className="text-white font-medium">获客渠道与转化效率评估</div>
                  <div className="text-gray-500 text-sm">全面盘点企业现有获客渠道，分析各渠道投入产出比</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-purple-400 mt-0.5" />
                <div>
                  <div className="text-white font-medium">组织效能与人效分析</div>
                  <div className="text-gray-500 text-sm">梳理企业组织架构与岗位职责，评估各部门工作效能</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-purple-400 mt-0.5" />
                <div>
                  <div className="text-white font-medium">AI适配度评估</div>
                  <div className="text-gray-500 text-sm">精准评估各业务环节AI适配度，优先选择投入少、见效快的环节</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-purple-400 mt-0.5" />
                <div>
                  <div className="text-white font-medium">资源盘点</div>
                  <div className="text-gray-500 text-sm">全面盘点企业现有资产、经营数据、合作渠道等核心资源</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-purple-400 mt-0.5" />
                <div>
                  <div className="text-white font-medium">输出《企业AI增长诊断报告》</div>
                  <div className="text-gray-500 text-sm">所有诊断结果形成专业报告，明确企业痛点与优化建议</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Module 2 */}
      <section id="module2" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <div className="text-cyan-400 text-sm font-medium mb-2">模块二</div>
            <h2 className="text-4xl font-bold text-white mb-4">资源激活与资金配置</h2>
            <p className="text-xl text-gray-400">"把沉睡的资源变成增长的弹药"</p>
          </div>
          
          <div className="bg-[#12121a] border border-cyan-500/20 rounded-2xl p-8 mb-12">
            <h3 className="text-xl font-semibold text-white mb-4">这个模块解决什么问题</h3>
            <p className="text-gray-400">
              很多企业不是没能力增长，而是缺少启动增长的第一桶金。你可能有资产、有资质、有经营基础，
              但这些资源正在沉睡。我们帮你把它们激活，变成可用的经营资金。
            </p>
          </div>
          
          <div className="bg-[#12121a] border border-white/10 rounded-2xl p-8 mb-12">
            <h3 className="text-xl font-semibold text-white mb-6">关键原则</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold flex-shrink-0">1</div>
                <div>
                  <div className="text-white font-medium mb-1">资金不空转，每一笔都变成营业额</div>
                  <div className="text-gray-500 text-sm">拒绝资金闲置与无效投入，所有融资资金均定向用于企业经营增长环节</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold flex-shrink-0">2</div>
                <div>
                  <div className="text-white font-medium mb-1">每笔支出有合规凭证和经营回报追踪</div>
                  <div className="text-gray-500 text-sm">建立完善的资金使用追踪体系，确保资金使用透明、高效</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold flex-shrink-0">3</div>
                <div>
                  <div className="text-white font-medium mb-1">必须配合模块一的AI赋能一起做</div>
                  <div className="text-gray-500 text-sm">资金配置与AI赋能相辅相成，才能让资金发挥最大效用</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">可激活资金规模</h3>
            <div className="text-5xl font-bold gradient-text mb-4">50万 - 2000万</div>
            <p className="text-gray-400">根据企业资产和资质评估确定</p>
          </div>
        </div>
      </section>

      {/* Module 3 */}
      <section id="module3" className="py-24 px-6 bg-[#0d0d12]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <div className="text-green-400 text-sm font-medium mb-2">模块三</div>
            <h2 className="text-4xl font-bold text-white mb-4">持续运营与增长循环</h2>
            <p className="text-xl text-gray-400">"不做完就走，陪你一起增长"</p>
          </div>
          
          <div className="bg-[#12121a] border border-green-500/20 rounded-2xl p-8 mb-12">
            <h3 className="text-xl font-semibold text-white mb-4">为什么需要长期陪跑</h3>
            <p className="text-gray-400">
              AI部署只是起点，持续优化和策略迭代才是真正的价值。
              就像健身一样，教练教你动作是第一步，陪你持续训练、调整计划才能真正改变体型。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-[#12121a] border border-white/10 rounded-xl p-6">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4">
                <Zap className="w-5 h-5 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">AI系统持续优化</h3>
              <p className="text-gray-400 text-sm">监控→调优→升级→扩展新场景</p>
            </div>
            <div className="bg-[#12121a] border border-white/10 rounded-xl p-6">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-4">
                <TrendingUp className="w-5 h-5 text-cyan-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">经营增长策略迭代</h3>
              <p className="text-gray-400 text-sm">月度复盘→策略调整→新机会探索</p>
            </div>
            <div className="bg-[#12121a] border border-white/10 rounded-xl p-6">
              <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center mb-4">
                <Wallet className="w-5 h-5 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">再资产化与循环融资</h3>
              <p className="text-gray-400 text-sm">资质增强→新一轮资源配置→加速扩张</p>
            </div>
          </div>
          
          <div className="bg-[#12121a] border border-green-500/20 rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-white mb-4">合作方式</h3>
            <p className="text-gray-400 mb-4">
              采用"月度顾问费+业绩提成"的合作模式，我们的收益和你的增长绑定——你不增长，我们不赚钱。
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="px-4 py-2 bg-green-500/10 rounded-lg text-green-400">月度顾问费</div>
              <div className="px-4 py-2 bg-purple-500/10 rounded-lg text-purple-400">业绩提成</div>
              <div className="px-4 py-2 bg-cyan-500/10 rounded-lg text-cyan-400">长期陪跑</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">准备好开始AI赋能之旅了吗？</h2>
          <p className="text-gray-400 mb-8">基础服务费 + 业绩提成 + 长期陪跑。你不增长，我们不赚钱。</p>
          <Link 
            href="/contact" 
            className="inline-block px-10 py-5 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-xl font-semibold text-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all glow-button"
          >
            预约免费诊断
          </Link>
        </div>
      </section>
    </div>
  );
}

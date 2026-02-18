import { Brain, Wallet, Award, Zap, Target, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="grid-pattern">
      {/* Hero */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-6">关于八方云领</h1>
          <p className="text-xl text-gray-400">专注为中小企业提供AI赋能增长解决方案</p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#12121a] border border-purple-500/20 rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl font-bold text-white mb-6">我们是谁</h2>
            
            <div className="space-y-6 text-gray-300">
              <p>
                <span className="text-white font-semibold">深圳市八方云领科技有限公司</span> 
                {' '}专注为中小企业提供AI赋能增长解决方案
              </p>
              
              <p>
                我们相信：<span className="text-purple-400">AI不应该是大公司的专利</span>，
                中小企业才是最需要AI，也最能被AI改变的群体。
              </p>
              
              <p>
                我们做的事情很简单：帮你把AI接进你的生意里，让AI帮你赚更多的钱。
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#0a0a0f] rounded-xl p-6 border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">战略思维</h3>
                <p className="text-gray-400 text-sm">IBM企业咨询方法论</p>
              </div>
              <div className="bg-[#0a0a0f] rounded-xl p-6 border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                  <Brain className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">AI能力</h3>
                <p className="text-gray-400 text-sm">智能体开发与落地部署</p>
              </div>
              <div className="bg-[#0a0a0f] rounded-xl p-6 border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center mb-4">
                  <Wallet className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">资本经验</h3>
                <p className="text-gray-400 text-sm">产业基金与上市公司并购</p>
              </div>
              <div className="bg-[#0a0a0f] rounded-xl p-6 border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-orange-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">落地执行</h3>
                <p className="text-gray-400 text-sm">亲自下场 数据说话</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="py-24 px-6 bg-[#0d0d12]">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#12121a] border border-purple-500/20 rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl font-bold text-white mb-8">创始人</h2>
            
            <div className="flex flex-col md:flex-row gap-8">
              {/* Avatar placeholder */}
              <div className="w-48 h-48 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center flex-shrink-0 mx-auto md:mx-0">
                <span className="text-4xl font-bold text-white">创始人</span>
              </div>
              
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-white mb-2">[你的名字]</h3>
                <p className="text-purple-400 mb-6">八方云领科技 创始人</p>
                
                <div className="space-y-4 text-gray-300">
                  <div>
                    <h4 className="text-white font-medium mb-2">职业经历</h4>
                    <ul className="space-y-2 text-gray-400">
                      <li>• IBM企业咨询与前端销售 - 掌握完整的企业战略-商业模式-组织-流程咨询框架</li>
                      <li>• 产业基金管理与上市公司并购 - 深度参与基金运营和并购谈判</li>
                      <li>• 不良资产与投资管理 - 深圳核心区投资公司创始股东</li>
                      <li>• AI应用与智能体开发 - 组建AI技术团队，开发多个企业级AI应用</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-white font-medium mb-2">教育背景</h4>
                    <p className="text-gray-400">• 中国人民大学 XXXX（2013级）</p>
                  </div>
                  
                  <div>
                    <h4 className="text-white font-medium mb-2">思维底层</h4>
                    <p className="text-gray-400">2019年开始深度研习阳明心学 - 知行合一 事上磨炼 致良知</p>
                    <p className="text-gray-500 text-sm">不空谈 不追风 用结果说话</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-xl border border-white/10">
              <p className="text-xl text-white italic text-center">
                "AI不是魔法 它只是一个工具
                <br />
                但用对了工具的企业
                <br />
                和没用工具的企业
                <br />
                三年后将是两个世界"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">我们的团队</h2>
            <p className="text-gray-400">小而精的特种部队 不求人多 只求打赢</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { role: "AI开发工程师", skills: "智能体开发、GPT应用" },
              { role: "数据分析师", skills: "数据挖掘、经营分析" },
              { role: "硬件合作方", skills: "IoT设备、系统集成" }
            ].map((member, index) => (
              <div key={index} className="bg-[#12121a] border border-white/10 rounded-xl p-6 text-center card-hover">
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-purple-500/30 to-cyan-500/30 flex items-center justify-center mb-4">
                  <Users className="w-10 h-10 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">姓名</h3>
                <p className="text-purple-400 text-sm mb-2">{member.role}</p>
                <p className="text-gray-500 text-sm">{member.skills}</p>
              </div>
            ))}
          </div>
          
          <div className="bg-[#12121a] border border-white/10 rounded-xl p-6 text-center">
            <h3 className="text-lg font-semibold text-white mb-4">我们的合作生态</h3>
            <p className="text-gray-400 mb-4">AI开发团队 · 硬件供应商 · 银行渠道 · 行业专家 · 法律顾问 · 财务顾问</p>
            <p className="text-gray-500 text-sm">虽然核心团队精简，但每个项目都能调动完整的专业资源</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 bg-[#0d0d12]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">我们的信念</h2>
          </div>
          
          <div className="bg-[#12121a] border border-purple-500/20 rounded-2xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h3 className="text-4xl font-bold gradient-text mb-4">知行合一</h3>
              <p className="text-gray-400">知道AI好用不算数，用AI帮你把钱赚到手里才算数</p>
            </div>
            
            <div className="space-y-4">
              {[
                "做不到的不说，说了的一定做到",
                "用数据说话，不用嘴说",
                "每个项目亲自下场，不当PPT顾问",
                "把收益和客户业绩绑定，你不增长我们不赚钱",
                "选客户和客户选我们一样认真，不做纯套利，不做假经营"
              ].map((principle, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-[#0a0a0f] rounded-xl">
                  <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold flex-shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <span className="text-white">{principle}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

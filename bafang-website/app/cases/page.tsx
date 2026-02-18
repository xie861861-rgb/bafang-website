import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

export default function CasesPage() {
  const cases = [
    {
      industry: "制造业",
      company: "XX精密机械有限公司",
      challenge: "获客成本高（180元/单），客服团队人力投入大（12人），生产排程混乱导致产能浪费，月营收长期停滞在800万左右",
      solution: "先通过模块一进行全面经营诊断，部署AI智能获客、AI客服与AI生产排程系统；再通过模块二激活企业闲置设备资产，获得300万经营资金；最后通过模块三长期陪跑",
      results: {
        revenue: "+50%",
        revenueDetail: "800万→1200万",
        cost: "-40%",
        efficiency: "+60%"
      },
      testimonial: "之前试过很多数字化工具，都没落地见效，八方云领的AI方案不仅帮我们降了成本，还实实在在提升了营收，最省心的是他们全程陪跑，不用我们自己费心琢磨。",
      author: "张总",
      role: "总经理"
    },
    {
      industry: "连锁服务",
      company: "XX便利店连锁品牌",
      challenge: "15家门店，获客难、会员留存率低（不足30%），各门店服务标准化程度低，人员排班不合理导致人力浪费",
      solution: "模块一部署AI本地获客、AI会员管理与AI人员排班系统，规范服务流程；模块三长期陪跑，每月复盘优化策略",
      results: {
        revenue: "+35%",
        revenueDetail: "单店平均",
        cost: "-25%",
        efficiency: "+40%"
      },
      testimonial: "我们最头疼的就是门店获客和会员留存问题，八方云领的AI方案帮我们解决了核心痛点，各门店的营收都有了明显提升。",
      author: "李总",
      role: "创始人"
    }
  ];

  const testimonials = [
    {
      text: "八方云领的团队非常专业，从诊断到部署再到后续陪跑，全程都很贴心，AI方案落地见效很快，真正帮我们解决了增长难题，值得推荐！",
      author: "王总",
      industry: "制造业",
      role: "总经理"
    },
    {
      text: "之前对AI很陌生，不知道怎么用在企业经营中，八方云领的免费诊断让我们看清了方向，合作后不仅营收提升了，还学会了用AI优化管理，受益匪浅。",
      author: "刘总",
      industry: "B2B贸易",
      role: "创始人"
    },
    {
      text: "最打动我的是他们的合作模式，收益和我们的增长绑定，不玩套路、不空谈，实实在在帮我们做事，这种合作伙伴才是我们需要的。",
      author: "陈总",
      industry: "连锁服务",
      role: "运营总监"
    }
  ];

  return (
    <div className="grid-pattern">
      {/* Hero */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-6">案例中心</h1>
          <p className="text-xl text-gray-400">真实案例 · 真实数据 · 真实结果</p>
        </div>
      </section>

      {/* Cases */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          {cases.map((caseItem, index) => (
            <div key={index} className="bg-[#12121a] border border-purple-500/20 rounded-2xl p-8 md:p-12 mb-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                  <div className="text-purple-400 text-sm font-medium mb-2">案例{index + 1}</div>
                  <h3 className="text-2xl font-bold text-white mb-2">{caseItem.industry} · {caseItem.company}</h3>
                  
                  <div className="mt-6">
                    <h4 className="text-gray-400 text-sm font-medium mb-2">挑战</h4>
                    <p className="text-gray-300">{caseItem.challenge}</p>
                  </div>
                  
                  <div className="mt-6">
                    <h4 className="text-gray-400 text-sm font-medium mb-2">方案</h4>
                    <p className="text-gray-300">{caseItem.solution}</p>
                  </div>
                  
                  <div className="mt-6">
                    <h4 className="text-gray-400 text-sm font-medium mb-2">结果</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-purple-500/10 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold gradient-text">{caseItem.results.revenue}</div>
                        <div className="text-gray-400 text-sm">营收增长</div>
                        <div className="text-gray-500 text-xs">{caseItem.results.revenueDetail}</div>
                      </div>
                      <div className="bg-cyan-500/10 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold gradient-text">{caseItem.results.cost}</div>
                        <div className="text-gray-400 text-sm">成本降低</div>
                      </div>
                      <div className="bg-green-500/10 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold gradient-text">{caseItem.results.efficiency}</div>
                        <div className="text-gray-400 text-sm">人效提升</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col justify-center">
                  <div className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-xl p-8 border border-white/10">
                    <Quote className="w-8 h-8 text-purple-400 mb-4" />
                    <p className="text-gray-300 italic mb-6">"{caseItem.testimonial}"</p>
                    <div className="text-white font-medium">—— {caseItem.author}</div>
                    <div className="text-gray-500 text-sm">{caseItem.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-[#0d0d12]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">客户怎么说</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item, index) => (
              <div key={index} className="bg-[#12121a] border border-white/10 rounded-xl p-6 card-hover">
                <Quote className="w-6 h-6 text-purple-400 mb-4" />
                <p className="text-gray-300 mb-6">{item.text}</p>
                <div className="text-white font-medium">{item.author}</div>
                <div className="text-gray-500 text-sm">{item.industry} · {item.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">你的企业也想实现这样的增长？</h2>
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

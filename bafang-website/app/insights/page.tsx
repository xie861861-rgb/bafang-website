import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function InsightsPage() {
  const articles = [
    {
      title: "90%的老板不知道：AI已经能帮你干这5件事",
      date: "2025-XX-XX",
      category: "AI应用",
      excerpt: "你以为AI只能写文章聊天？错了，AI已经可以帮助企业做更多实际的工作...",
      readTime: "5分钟阅读"
    },
    {
      title: "2025年最危险的企业：还在用2019年的方式做生意",
      date: "2025-XX-XX",
      category: "商业洞察",
      excerpt: "市场环境已经发生了巨大变化，如果你的经营方式还在原地踏步...",
      readTime: "8分钟阅读"
    },
    {
      title: "为什么你的AI项目总是失败？",
      date: "2025-XX-XX",
      category: "AI应用",
      excerpt: "很多企业尝试AI转型，但往往以失败告终。原因是什么？...",
      readTime: "6分钟阅读"
    },
    {
      title: "中小企业如何低成本实现数字化转型",
      date: "2025-XX-XX",
      category: "商业洞察",
      excerpt: "数字化转型不是大企业的专利，中小企业也可以用低成本实现...",
      readTime: "7分钟阅读"
    }
  ];

  const categories = ["全部", "AI应用", "商业洞察", "视频", "案例"];

  return (
    <div className="grid-pattern">
      {/* Hero */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-6">资讯洞察</h1>
          <p className="text-xl text-gray-400">AI应用干货 · 商业深度思考 · 实战经验分享</p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  index === 0
                    ? "bg-purple-600 text-white"
                    : "bg-[#12121a] border border-white/10 text-gray-400 hover:text-white hover:border-purple-500/30"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {articles.map((article, index) => (
              <Link
                key={index}
                href="#"
                className="block bg-[#12121a] border border-white/10 rounded-xl p-6 card-hover hover:border-purple-500/30 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs">
                        {article.category}
                      </span>
                      <span className="text-gray-500 text-sm">{article.date}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">{article.title}</h3>
                    <p className="text-gray-400">{article.excerpt}</p>
                  </div>
                  <div className="flex items-center gap-2 text-purple-400">
                    <span className="text-sm">{article.readTime}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="px-6 py-3 border border-white/20 text-white rounded-lg hover:bg-white/5 transition-all">
              加载更多
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

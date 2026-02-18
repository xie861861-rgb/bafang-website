import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "深圳市八方云领科技有限公司 | AI赋能企业增长",
  description: "帮中小企业用AI赚更多钱 - 一站式企业增长解决方案",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0a0a0f]/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">B</span>
                </div>
                <span className="text-white font-semibold text-lg">八方云领科技</span>
              </Link>

              {/* Nav Links */}
              <div className="hidden md:flex items-center space-x-8">
                <Link href="/" className="text-gray-300 hover:text-white transition-colors">首页</Link>
                <div className="relative group">
                  <span className="text-gray-300 hover:text-white transition-colors cursor-pointer">服务体系</span>
                  <div className="absolute top-full left-0 mt-2 w-48 bg-[#12121a] border border-white/10 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <Link href="/services" className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-white/5">AI增长引擎计划</Link>
                    <Link href="/services#module1" className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-white/5">经营诊断与AI部署</Link>
                    <Link href="/services#module2" className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-white/5">资源激活与资金配置</Link>
                    <Link href="/services#module3" className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-white/5">持续运营与增长循环</Link>
                  </div>
                </div>
                <Link href="/cases" className="text-gray-300 hover:text-white transition-colors">案例中心</Link>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">关于我们</Link>
                <Link href="/insights" className="text-gray-300 hover:text-white transition-colors">资讯洞察</Link>
              </div>

              {/* CTA Button */}
              <div className="flex items-center space-x-4">
                <Link href="/login" className="text-gray-300 hover:text-white transition-colors">
                  登录
                </Link>
                <Link 
                  href="/contact" 
                  className="px-5 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all"
                >
                  免费诊断
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="pt-16">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-white/10 bg-[#0a0a0f] py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                    <span className="text-white font-bold">B</span>
                  </div>
                  <span className="text-white font-semibold">八方云领科技</span>
                </div>
                <p className="text-gray-400 text-sm">帮中小企业用AI赚更多钱</p>
              </div>
              <div>
                <h4 className="text-white font-medium mb-4">服务体系</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li><Link href="/services" className="hover:text-purple-400">AI增长引擎计划</Link></li>
                  <li><Link href="/services#module1" className="hover:text-purple-400">经营诊断与AI部署</Link></li>
                  <li><Link href="/services#module2" className="hover:text-purple-400">资源激活与资金配置</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-medium mb-4">关于我们</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li><Link href="/about" className="hover:text-purple-400">公司介绍</Link></li>
                  <li><Link href="/cases" className="hover:text-purple-400">客户案例</Link></li>
                  <li><Link href="/insights" className="hover:text-purple-400">资讯洞察</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-medium mb-4">联系我们</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>📍 深圳市福田区</li>
                  <li>📱 138XXXX8888</li>
                  <li>✉️ service@bafangyunling.com</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-white/10 mt-8 pt-8 text-center text-gray-500 text-sm">
              © 2025 深圳市八方云领科技有限公司 All Rights Reserved
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

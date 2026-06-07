import { Link } from "react-router-dom";
import { TrendingUp, Github, BookOpen, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-deep-100 border-t border-white/5 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon to-accent-purple flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-deep" />
              </div>
              <span className="text-xl font-bold text-white">QuantLab</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              一站式量化学习平台，整合系统化教程、学习路线图、策略实验室和资源库，
              帮助你从零基础到专业级掌握量化交易。
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">快速导航</h3>
            <div className="space-y-2">
              {[
                { to: "/roadmap", label: "学习路线" },
                { to: "/course/python-basics", label: "课程中心" },
                { to: "/lab", label: "策略实验室" },
                { to: "/resources", label: "资源库" },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block text-sm text-slate-400 hover:text-neon transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">相关资源</h3>
            <div className="space-y-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-neon transition-colors"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a
                href="https://www.quantconnect.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-neon transition-colors"
              >
                <BookOpen className="w-4 h-4" /> QuantConnect
              </a>
              <span className="flex items-center gap-2 text-sm text-slate-400">
                <Mail className="w-4 h-4" /> contact@quantlab.dev
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">
            © 2026 QuantLab. 仅供学习交流，不构成任何投资建议。
          </p>
          <p className="text-xs text-slate-600">
            Powered by React + TypeScript + Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}

import { useState } from "react";
import {
  BookOpen,
  ExternalLink,
  Star,
  Search,
  Calculator,
  FileText,
  Folder,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { resources, formulas } from "@/data/resources";

type ResourceType = "all" | "book" | "course" | "project" | "tool";

const typeConfig: Record<string, { label: string; icon: React.ElementType; color: string }> = {
  book: { label: "书籍", icon: BookOpen, color: "text-neon" },
  course: { label: "课程", icon: FileText, color: "text-accent-purple" },
  project: { label: "开源项目", icon: Folder, color: "text-accent-gold" },
  tool: { label: "工具", icon: Wrench, color: "text-accent-rose" },
};

function ResourceCard({ resource }: { resource: (typeof resources)[0] }) {
  const config = typeConfig[resource.type];
  const Icon = config.icon;

  return (
    <div className="glass-card p-5 card-hover group">
      <div className="flex items-start justify-between mb-3">
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center bg-white/5", config.color)}>
          <Icon className="w-5 h-5" />
        </div>
        {resource.url && (
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg text-slate-500 hover:text-neon hover:bg-neon/10 transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>

      <h3 className="text-sm font-semibold text-white mb-1 group-hover:text-neon transition-colors">
        {resource.title}
      </h3>
      <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 mb-3">
        {resource.description}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={cn(
                "w-3 h-3",
                i < Math.floor(resource.rating) ? "text-accent-gold fill-accent-gold" : "text-slate-600"
              )}
            />
          ))}
          <span className="text-xs text-slate-500 ml-1">{resource.rating}</span>
        </div>
        <span className={cn("px-2 py-0.5 rounded text-[10px] bg-white/5", config.color)}>
          {config.label}
        </span>
      </div>

      <div className="flex flex-wrap gap-1 mt-3">
        {resource.tags.map((tag) => (
          <span key={tag} className="px-1.5 py-0.5 rounded text-[10px] bg-white/5 text-slate-500">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function FormulaCard({ formula }: { formula: (typeof formulas)[0] }) {
  return (
    <div className="glass-card p-4 card-hover">
      <div className="flex items-start justify-between mb-2">
        <h4 className="text-sm font-semibold text-white">{formula.name}</h4>
        <span className="px-2 py-0.5 rounded text-[10px] bg-white/5 text-slate-500">
          {formula.category}
        </span>
      </div>
      <div className="bg-[#0d1117] rounded-lg px-3 py-2 mb-3 border border-white/5">
        <code className="text-sm font-mono text-neon">{formula.formula}</code>
      </div>
      <p className="text-xs text-slate-400 leading-relaxed">{formula.description}</p>
    </div>
  );
}

function QuickCalculator() {
  const [principal, setPrincipal] = useState(100000);
  const [annualReturn, setAnnualReturn] = useState(15);
  const [years, setYears] = useState(5);
  const [volatility, setVolatility] = useState(20);

  const totalValue = principal * Math.pow(1 + annualReturn / 100, years);
  const totalReturn = ((totalValue - principal) / principal) * 100;
  const sharpe = volatility > 0 ? (annualReturn - 3) / volatility : 0;
  const maxDrawdown = volatility * 2.5;

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <Calculator className="w-5 h-5 text-accent-purple" />
        收益复利计算器
      </h3>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="text-xs text-slate-400 mb-1 block">初始资金</label>
          <input
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(Number(e.target.value))}
            className="w-full bg-deep-100 border border-white/10 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-neon/50"
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">年化收益率 (%)</label>
          <input
            type="number"
            value={annualReturn}
            onChange={(e) => setAnnualReturn(Number(e.target.value))}
            className="w-full bg-deep-100 border border-white/10 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-neon/50"
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">投资年限</label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full bg-deep-100 border border-white/10 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-neon/50"
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">年化波动率 (%)</label>
          <input
            type="number"
            value={volatility}
            onChange={(e) => setVolatility(Number(e.target.value))}
            className="w-full bg-deep-100 border border-white/10 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-neon/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-deep-100 rounded-lg p-3 text-center">
          <div className="text-[10px] text-slate-500 mb-1">最终价值</div>
          <div className="text-lg font-bold text-neon font-mono">
            ¥{totalValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </div>
        </div>
        <div className="bg-deep-100 rounded-lg p-3 text-center">
          <div className="text-[10px] text-slate-500 mb-1">总收益率</div>
          <div className="text-lg font-bold text-accent-purple font-mono">
            {totalReturn.toFixed(1)}%
          </div>
        </div>
        <div className="bg-deep-100 rounded-lg p-3 text-center">
          <div className="text-[10px] text-slate-500 mb-1">夏普比率</div>
          <div className="text-lg font-bold text-accent-gold font-mono">
            {sharpe.toFixed(2)}
          </div>
        </div>
        <div className="bg-deep-100 rounded-lg p-3 text-center">
          <div className="text-[10px] text-slate-500 mb-1">估算最大回撤</div>
          <div className="text-lg font-bold text-accent-rose font-mono">
            -{maxDrawdown.toFixed(1)}%
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Resources() {
  const [activeType, setActiveType] = useState<ResourceType>("all");
  const [search, setSearch] = useState("");

  const filtered = resources.filter((r) => {
    const matchType = activeType === "all" || r.type === activeType;
    const matchSearch = !search || r.title.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-white mb-3">资源库与工具箱</h1>
        <p className="text-slate-400 max-w-2xl">
          精选量化交易学习资源，包括推荐书籍、在线课程、开源项目和实用工具，
          以及常用量化公式速查表。
        </p>
      </div>

      <div className="mb-8">
        <QuickCalculator />
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {[
            { key: "all", label: "全部" },
            { key: "book", label: "📚 书籍" },
            { key: "course", label: "🎓 课程" },
            { key: "project", label: "📂 项目" },
            { key: "tool", label: "🔧 工具" },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveType(t.key as ResourceType)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeType === t.key
                  ? "bg-neon/10 text-neon border border-neon/20"
                  : "text-slate-400 hover:text-white border border-white/5 hover:border-white/10"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative max-w-xs w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="搜索资源..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-deep-100 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-neon/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
        {filtered.map((r) => (
          <ResourceCard key={r.id} resource={r} />
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <FileText className="w-6 h-6 text-neon" />
          量化公式速查
        </h2>
        <p className="text-sm text-slate-400 mb-6">常用量化金融公式一览</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {formulas.map((f) => (
            <FormulaCard key={f.id} formula={f} />
          ))}
        </div>
      </div>
    </div>
  );
}

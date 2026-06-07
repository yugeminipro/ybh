import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  TrendingUp,
  BookOpen,
  FlaskConical,
  Library,
  ChevronRight,
  Sparkles,
  Users,
  Clock,
  Code2,
  BarChart3,
} from "lucide-react";
import { animateCounter, cn } from "@/lib/utils";
import { useInView } from "@/hooks/useInView";
import { courses } from "@/data/courses";
import { Course } from "@/data/courses";

function HeroSection() {
  const [titleText, setTitleText] = useState("");
  const fullTitle = "掌握量化交易的艺术";
  const subtitleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i <= fullTitle.length) {
        setTitleText(fullTitle.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-60" />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 30% 20%, rgba(0,212,170,0.15) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(99,102,241,0.1) 0%, transparent 50%)",
        }}
      />
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-neon/5 blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent-purple/5 blur-3xl animate-float" style={{ animationDelay: "3s" }} />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-neon/20 bg-neon/5 text-neon text-sm mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4" />
          <span>从零基础到专业量化交易员</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-2 leading-tight">
          {titleText}
          <span className="inline-block w-[3px] h-[1em] bg-neon ml-1 animate-blink align-middle" />
        </h1>

        <p
          ref={subtitleRef}
          className="text-lg md:text-xl text-slate-400 mt-6 mb-10 max-w-2xl mx-auto animate-fade-in opacity-0"
          style={{ animationDelay: "3s", animationFillMode: "forwards" }}
        >
          系统化课程 · 实战策略实验室 · 专业资源库
          <br />
          构建你的量化交易知识体系
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up opacity-0" style={{ animationDelay: "3.5s", animationFillMode: "forwards" }}>
          <Link to="/roadmap" className="glow-btn flex items-center gap-2 text-base">
            开始学习之旅
            <ChevronRight className="w-4 h-4" />
          </Link>
          <Link
            to="/lab"
            className="px-6 py-3 rounded-xl font-semibold text-white border border-white/10 hover:border-neon/30 hover:bg-white/5 transition-all duration-300 text-base"
          >
            探索策略实验室
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronRight className="w-6 h-6 text-slate-500 rotate-90" />
      </div>
    </section>
  );
}

function StatCard({ icon: Icon, value, label, suffix }: { icon: React.ElementType; value: number; label: string; suffix?: string }) {
  const { ref, isInView } = useInView();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      animateCounter(value, 2000, setDisplayValue);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="glass-card p-6 text-center card-hover">
      <Icon className="w-8 h-8 text-neon mx-auto mb-3" />
      <div className="text-3xl font-bold text-white font-mono">
        {displayValue.toLocaleString()}
        {suffix && <span className="text-neon text-xl">{suffix}</span>}
      </div>
      <div className="text-sm text-slate-400 mt-1">{label}</div>
    </div>
  );
}

function StatsSection() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={BookOpen} value={16} label="精品课程" suffix="+" />
        <StatCard icon={Code2} value={50} label="代码示例" suffix="+" />
        <StatCard icon={BarChart3} value={6} label="策略模型" />
        <StatCard icon={Users} value={3000} label="学习者" suffix="+" />
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  to,
  color,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  to: string;
  color: string;
}) {
  return (
    <Link
      to={to}
      className="glass-card p-6 card-hover group block"
    >
      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4", color)}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-neon transition-colors">
        {title}
      </h3>
      <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
      <div className="flex items-center gap-1 text-neon text-sm mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
        了解更多 <ChevronRight className="w-4 h-4" />
      </div>
    </Link>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: TrendingUp,
      title: "学习路线图",
      description: "从基础入门到专家级的四阶段学习路径，循序渐进构建量化知识体系",
      to: "/roadmap",
      color: "bg-neon/10 text-neon",
    },
    {
      icon: BookOpen,
      title: "精品课程",
      description: "涵盖 Python 编程、技术指标、策略开发、期权定价等核心课程",
      to: "/course/python-basics",
      color: "bg-accent-purple/10 text-accent-purple",
    },
    {
      icon: FlaskConical,
      title: "策略实验室",
      description: "6 大经典量化策略可视化展示，收益曲线模拟与风险指标仪表盘",
      to: "/lab",
      color: "bg-accent-gold/10 text-accent-gold",
    },
    {
      icon: Library,
      title: "资源库与工具箱",
      description: "精选书籍、开源项目、公式速查，一站式量化学习资源集合",
      to: "/resources",
      color: "bg-accent-rose/10 text-accent-rose",
    },
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">核心功能模块</h2>
          <p className="section-subtitle mx-auto">
            四大模块覆盖量化学习全流程，从理论到实践一步到位
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CourseCard({ course }: { course: Course }) {
  const stageMap: Record<string, { label: string; color: string }> = {
    beginner: { label: "基础入门", color: "bg-emerald-500/20 text-emerald-400" },
    intermediate: { label: "策略开发", color: "bg-blue-500/20 text-blue-400" },
    advanced: { label: "高级量化", color: "bg-purple-500/20 text-purple-400" },
    expert: { label: "系统构建", color: "bg-amber-500/20 text-amber-400" },
  };
  const stage = stageMap[course.stage];

  return (
    <Link
      to={`/course/${course.id}`}
      className="glass-card p-5 card-hover group block"
    >
      <div className="flex items-start justify-between mb-3">
        <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-medium", stage.color)}>
          {stage.label}
        </span>
        <div className="flex items-center gap-1 text-xs text-slate-500">
          <Clock className="w-3 h-3" />
          {course.duration}
        </div>
      </div>
      <h3 className="text-base font-semibold text-white mb-2 group-hover:text-neon transition-colors">
        {course.title}
      </h3>
      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
        {course.description}
      </p>
      <div className="flex flex-wrap gap-1.5 mt-3">
        {course.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="px-2 py-0.5 rounded text-xs bg-white/5 text-slate-500">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}

function PopularCoursesSection() {
  const { ref, isInView } = useInView();
  const popular = courses.slice(0, 6);

  return (
    <section ref={ref} className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">热门课程推荐</h2>
          <p className="section-subtitle mx-auto">
            精选最受欢迎的量化交易课程，从 Python 入门到策略实战
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {popular.map((course, i) => (
            <div
              key={course.id}
              className={cn(
                "opacity-0",
                isInView && "animate-fade-in-up",
                `stagger-${i + 1}`
              )}
              style={isInView ? { animationFillMode: "forwards" } : undefined}
            >
              <CourseCard course={course} />
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            to="/roadmap"
            className="inline-flex items-center gap-2 text-neon hover:underline text-sm"
          >
            查看全部课程 <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="glass-card p-10 md:p-16 text-center relative overflow-hidden glow-border">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon via-accent-purple to-accent-gold" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            准备好开始你的量化之旅了吗？
          </h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            从零基础到独立开发量化策略，我们为你规划了完整的学习路径
          </p>
          <Link to="/roadmap" className="glow-btn inline-flex items-center gap-2 text-base">
            立即开始学习
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div>
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <PopularCoursesSection />
      <CTASection />
    </div>
  );
}

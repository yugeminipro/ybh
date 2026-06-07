import { Link } from "react-router-dom";
import {
  ChevronRight,
  Clock,
  BarChart3,
  Terminal,
  TrendingUp,
  Shield,
  Rocket,
  Code2,
  BookOpen,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { courses, stageLabels, getCoursesByStage } from "@/data/courses";

const stages = [
  {
    key: "beginner",
    icon: Terminal,
    color: "from-emerald-500 to-teal-400",
    borderColor: "border-emerald-500/30",
    glowColor: "shadow-emerald-500/20",
    nodeColor: "bg-emerald-500",
    description: "掌握 Python 编程与金融数据基础",
    estimatedTime: "1-2 周",
  },
  {
    key: "intermediate",
    icon: TrendingUp,
    color: "from-blue-500 to-cyan-400",
    borderColor: "border-blue-500/30",
    glowColor: "shadow-blue-500/20",
    nodeColor: "bg-blue-500",
    description: "学习经典策略开发与技术分析",
    estimatedTime: "2-4 周",
  },
  {
    key: "advanced",
    icon: Shield,
    color: "from-purple-500 to-violet-400",
    borderColor: "border-purple-500/30",
    glowColor: "shadow-purple-500/20",
    nodeColor: "bg-purple-500",
    description: "深入期权定价、因子模型与高级量化技术",
    estimatedTime: "1-2 个月",
  },
  {
    key: "expert",
    icon: Rocket,
    color: "from-amber-500 to-orange-400",
    borderColor: "border-amber-500/30",
    glowColor: "shadow-amber-500/20",
    nodeColor: "bg-amber-500",
    description: "构建完整的量化交易系统",
    estimatedTime: "持续学习",
  },
];

const difficultyLabels: Record<number, string> = {
  1: "★☆☆☆☆",
  2: "★★☆☆☆",
  3: "★★★☆☆",
  4: "★★★★☆",
  5: "★★★★★",
};

function StageTimeline() {
  return (
    <div className="relative">
      <div className="hidden md:block absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500/30 via-blue-500/30 via-purple-500/30 to-amber-500/30" />

      <div className="space-y-16">
        {stages.map((stage, idx) => {
          const Icon = stage.icon;
          const stageCourses = getCoursesByStage(stage.key);
          const label = stageLabels[stage.key];

          return (
            <div key={stage.key} className="relative">
              <div className="flex items-start gap-6">
                <div className="hidden md:flex relative z-10 flex-shrink-0">
                  <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br", stage.color, "shadow-lg", stage.glowColor)}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="md:hidden"><Icon className={cn("w-6 h-6", `text-${stage.nodeColor.replace("bg-", "")}`)} /></span>
                    <span className={cn("px-3 py-1 rounded-full text-xs font-semibold", label.color)}>
                      {label.label}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {stage.estimatedTime}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-white mb-1">
                    第{["一", "二", "三", "四"][idx]}阶段：{label.label}
                  </h2>
                  <p className="text-slate-400 text-sm mb-6">{stage.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {stageCourses.map((course) => (
                      <Link
                        key={course.id}
                        to={`/course/${course.id}`}
                        className={cn(
                          "glass-card p-4 card-hover group block border",
                          stage.borderColor
                        )}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <BookOpen className="w-4 h-4 text-slate-500" />
                            <h3 className="text-sm font-semibold text-white group-hover:text-neon transition-colors">
                              {course.title}
                            </h3>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-neon transition-colors flex-shrink-0 mt-0.5" />
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-3">
                          {course.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-1">
                            {course.tags.slice(0, 2).map((tag) => (
                              <span key={tag} className="px-1.5 py-0.5 rounded text-[10px] bg-white/5 text-slate-500">
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-2 text-[10px] text-slate-500">
                            <span>{difficultyLabels[course.difficulty]}</span>
                            <span className="flex items-center gap-0.5">
                              <Clock className="w-2.5 h-2.5" />
                              {course.duration}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SkillsMatrix() {
  const skills = [
    { name: "Python 编程", beginner: "★★★", intermediate: "★★★★", advanced: "★★★★★", expert: "★★★★★" },
    { name: "数据分析", beginner: "★★★", intermediate: "★★★★", advanced: "★★★★", expert: "★★★★★" },
    { name: "技术指标", beginner: "★", intermediate: "★★★★", advanced: "★★★★★", expert: "★★★★★" },
    { name: "策略开发", beginner: "—", intermediate: "★★★", advanced: "★★★★", expert: "★★★★★" },
    { name: "风险管理", beginner: "—", intermediate: "★★", advanced: "★★★★", expert: "★★★★★" },
    { name: "机器学习", beginner: "—", intermediate: "—", advanced: "★★★", expert: "★★★★★" },
  ];

  return (
    <div className="glass-card overflow-hidden mt-16">
      <div className="p-6 border-b border-white/5">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-neon" />
          学习能力矩阵
        </h3>
        <p className="text-sm text-slate-400 mt-1">各阶段所需掌握的核心技能</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5">
              <th className="text-left p-4 text-slate-400 font-medium">核心技能</th>
              <th className="p-4 text-emerald-400 font-medium">入门</th>
              <th className="p-4 text-blue-400 font-medium">进阶</th>
              <th className="p-4 text-purple-400 font-medium">高级</th>
              <th className="p-4 text-amber-400 font-medium">专家</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((skill) => (
              <tr key={skill.name} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
                <td className="p-4 text-white font-medium">{skill.name}</td>
                <td className="p-4 text-center text-slate-400 font-mono text-xs">{skill.beginner}</td>
                <td className="p-4 text-center text-slate-400 font-mono text-xs">{skill.intermediate}</td>
                <td className="p-4 text-center text-slate-400 font-mono text-xs">{skill.advanced}</td>
                <td className="p-4 text-center text-slate-400 font-mono text-xs">{skill.expert}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RecommendedPath() {
  const pathItems = [
    { icon: Code2, label: "Python 基础", time: "3天", color: "text-emerald-400" },
    { icon: Zap, label: "NumPy/Pandas", time: "5天", color: "text-emerald-400" },
    { icon: TrendingUp, label: "技术指标", time: "4天", color: "text-blue-400" },
    { icon: BarChart3, label: "策略回测", time: "5天", color: "text-blue-400" },
    { icon: Shield, label: "风险管理", time: "4天", color: "text-purple-400" },
    { icon: Rocket, label: "实盘部署", time: "持续", color: "text-amber-400" },
  ];

  return (
    <div className="glass-card p-6 mt-16">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <Zap className="w-5 h-5 text-accent-gold" />
        推荐学习路径
      </h3>
      <div className="flex flex-wrap items-center gap-2">
        {pathItems.map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex items-center gap-2">
              <div className="glass-card px-3 py-2 flex items-center gap-2">
                <Icon className={cn("w-4 h-4", item.color)} />
                <span className="text-xs text-white font-medium">{item.label}</span>
                <span className="text-[10px] text-slate-500">{item.time}</span>
              </div>
              {i < pathItems.length - 1 && (
                <ChevronRight className="w-4 h-4 text-slate-600 hidden sm:block" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Roadmap() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-white mb-3">
          学习路线图
        </h1>
        <p className="text-slate-400 max-w-2xl">
          从零基础到专业量化交易员的完整学习路径。每个阶段都有精心设计的课程体系，
          帮助你循序渐进地掌握量化交易的核心技能。
        </p>
      </div>

      <StageTimeline />
      <SkillsMatrix />
      <RecommendedPath />
    </div>
  );
}

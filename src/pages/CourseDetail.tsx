import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Check,
  BookOpen,
  Code2,
  ArrowRight,
  ExternalLink,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getCourseById, courses, stageLabels } from "@/data/courses";

function CodeBlock({ language, code, description }: { language: string; code: string; description: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-6 rounded-xl overflow-hidden border border-white/5">
      <div className="flex items-center justify-between px-4 py-2 bg-deep-100 border-b border-white/5">
        <div className="flex items-center gap-2">
          <Code2 className="w-3.5 h-3.5 text-neon" />
          <span className="text-xs text-slate-400 font-mono">{language}</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-xs text-slate-500 hover:text-neon transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? "已复制" : "复制"}
        </button>
      </div>
      <div className="bg-[#0d1117] p-4 overflow-x-auto">
        <pre className="text-sm font-mono text-slate-300 leading-relaxed whitespace-pre-wrap">
          <code>{code}</code>
        </pre>
      </div>
      {description && (
        <div className="px-4 py-2 bg-deep-100 border-t border-white/5 text-xs text-slate-500">
          💡 {description}
        </div>
      )}
    </div>
  );
}

function Sidebar({
  chapters,
  activeChapter,
  onChapterClick,
}: {
  chapters: { id: string; title: string }[];
  activeChapter: string;
  onChapterClick: (id: string) => void;
}) {
  return (
    <div className="w-full lg:w-64 flex-shrink-0">
      <div className="lg:sticky lg:top-24">
        <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-neon" />
          目录
        </h3>
        <nav className="space-y-1">
          {chapters.map((ch, i) => (
            <button
              key={ch.id}
              onClick={() => onChapterClick(ch.id)}
              className={cn(
                "w-full text-left px-3 py-2 rounded-lg text-sm transition-all",
                activeChapter === ch.id
                  ? "text-neon bg-neon/10 border-l-2 border-neon"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
            >
              <span className="text-xs text-slate-600 mr-2">{i + 1}.</span>
              {ch.title}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

export default function CourseDetail() {
  const { id } = useParams();
  const course = getCourseById(id || "");
  const [activeChapter, setActiveChapter] = useState("");
  const [activeTab, setActiveTab] = useState<"content" | "code">("content");

  useEffect(() => {
    if (course?.chapters[0]) {
      setActiveChapter(course.chapters[0].id);
    }
  }, [course]);

  if (!course) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">课程未找到</h1>
        <p className="text-slate-400 mb-6">请检查课程链接是否正确</p>
        <Link to="/roadmap" className="glow-btn inline-flex items-center gap-2">
          返回学习路线 <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const stageInfo = stageLabels[course.stage];
  const currentChapter = course.chapters.find((ch) => ch.id === activeChapter);
  const currentIdx = course.chapters.findIndex((ch) => ch.id === activeChapter);
  const prevChapter = course.chapters[currentIdx - 1];
  const nextChapter = course.chapters[currentIdx + 1];

  const currentCourseIdx = courses.findIndex((c) => c.id === course.id);
  const prevCourse = courses[currentCourseIdx - 1];
  const nextCourse = courses[currentCourseIdx + 1];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link to="/" className="hover:text-neon transition-colors">首页</Link>
        <ChevronRight className="w-3 h-3" />
        <Link to="/roadmap" className="hover:text-neon transition-colors">学习路线</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-white">{course.title}</span>
      </div>

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className={cn("px-3 py-1 rounded-full text-xs font-semibold", stageInfo.color)}>
            {stageInfo.label}
          </span>
          <span className="flex items-center gap-1 text-xs text-slate-500">
            <Clock className="w-3 h-3" />
            {course.duration}
          </span>
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">{course.title}</h1>
        <p className="text-slate-400">{course.description}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          {course.tags.map((tag) => (
            <span key={tag} className="px-2.5 py-0.5 rounded-full text-xs bg-white/5 text-slate-400 border border-white/5">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {course.externalResources && course.externalResources.length > 0 && (
        <div className="mb-8 glass-card p-6">
          <h3 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-accent-gold" />
            推荐学习资源
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {course.externalResources.map((res) => (
              <a
                key={res.url}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-3 rounded-xl bg-deep-100 border border-white/5 hover:border-neon/20 transition-all group"
              >
                <div className="w-8 h-8 rounded-lg bg-accent-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <ExternalLink className="w-4 h-4 text-accent-gold" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-medium text-white group-hover:text-neon transition-colors truncate">
                      {res.title}
                    </span>
                    {res.free !== false && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-neon/10 text-neon flex-shrink-0">免费</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mb-1 line-clamp-1">{res.description}</p>
                  <span className="text-[10px] text-slate-600">{res.platform}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        <Sidebar
          chapters={course.chapters}
          activeChapter={activeChapter}
          onChapterClick={setActiveChapter}
        />

        <div className="flex-1 min-w-0">
          {currentChapter && (
            <div id={`chapter-${currentChapter.id}`}>
              <h2 className="text-2xl font-bold text-white mb-4">{currentChapter.title}</h2>

              <div className="flex gap-2 mb-6">
                <button
                  onClick={() => setActiveTab("content")}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    activeTab === "content"
                      ? "bg-neon/10 text-neon border border-neon/20"
                      : "text-slate-400 hover:text-white border border-white/5"
                  )}
                >
                  📖 教程内容
                </button>
                <button
                  onClick={() => setActiveTab("code")}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    activeTab === "code"
                      ? "bg-neon/10 text-neon border border-neon/20"
                      : "text-slate-400 hover:text-white border border-white/5"
                  )}
                >
                  💻 代码示例
                </button>
              </div>

              {activeTab === "content" && (
                <div className="prose prose-invert max-w-none">
                  <div className="glass-card p-6 leading-relaxed text-slate-300">
                    {currentChapter.content}
                  </div>
                </div>
              )}

              {activeTab === "code" && (
                <div>
                  {currentChapter.codeExamples.length > 0 ? (
                    currentChapter.codeExamples.map((example, i) => (
                      <CodeBlock
                        key={i}
                        language={example.language}
                        code={example.code}
                        description={example.description}
                      />
                    ))
                  ) : (
                    <div className="glass-card p-8 text-center text-slate-500">
                      <Code2 className="w-10 h-10 mx-auto mb-3 opacity-50" />
                      <p>本章节代码示例正在编写中...</p>
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between mt-10 pt-6 border-t border-white/5">
                {prevChapter ? (
                  <button
                    onClick={() => setActiveChapter(prevChapter.id)}
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-neon transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    {prevChapter.title}
                  </button>
                ) : (
                  <div />
                )}
                {nextChapter ? (
                  <button
                    onClick={() => setActiveChapter(nextChapter.id)}
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-neon transition-colors"
                  >
                    {nextChapter.title}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <div />
                )}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-white/5">
            {prevCourse ? (
              <Link to={`/course/${prevCourse.id}`} className="glass-card p-3 card-hover flex items-center gap-3 max-w-xs">
                <ChevronLeft className="w-5 h-5 text-slate-500 flex-shrink-0" />
                <div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wide">上一课</div>
                  <div className="text-xs text-white font-medium truncate">{prevCourse.title}</div>
                </div>
              </Link>
            ) : (
              <div />
            )}
            {nextCourse ? (
              <Link to={`/course/${nextCourse.id}`} className="glass-card p-3 card-hover flex items-center gap-3 max-w-xs text-right">
                <div className="flex-1">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wide">下一课</div>
                  <div className="text-xs text-white font-medium truncate">{nextCourse.title}</div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-500 flex-shrink-0" />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

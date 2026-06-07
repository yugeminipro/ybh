import { useState, useMemo } from "react";
import ReactECharts from "echarts-for-react";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Target,
  Zap,
  Info,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { strategies, getStrategyById } from "@/data/strategies";

function MetricCard({
  icon: Icon,
  label,
  value,
  color,
  suffix,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  color: string;
  suffix?: string;
}) {
  return (
    <div className="glass-card p-4 card-hover">
      <div className="flex items-center gap-2 mb-2">
        <Icon className={cn("w-4 h-4", color)} />
        <span className="text-xs text-slate-400">{label}</span>
      </div>
      <div className="text-xl font-bold text-white font-mono">
        {value.toFixed(2)}
        {suffix && <span className="text-sm text-slate-400 ml-1">{suffix}</span>}
      </div>
    </div>
  );
}

function EquityChart({ data, name }: { data: { date: string; value: number }[]; name: string }) {
  const option = useMemo(
    () => ({
      backgroundColor: "transparent",
      tooltip: {
        trigger: "axis",
        backgroundColor: "rgba(15,23,42,0.9)",
        borderColor: "rgba(255,255,255,0.1)",
        textStyle: { color: "#e2e8f0", fontSize: 12 },
        formatter: (params: { axisValue: string; data: number }[]) => {
          const p = params[0];
          return `<div style="font-size:12px">
            <div style="color:#94a3b8;margin-bottom:4px">${p.axisValue}</div>
            <div style="color:#00D4AA;font-weight:bold">${name}: ${p.data.toFixed(2)}</div>
          </div>`;
        },
      },
      grid: { top: 20, right: 20, bottom: 30, left: 50 },
      xAxis: {
        type: "category",
        data: data.map((d) => d.date),
        axisLine: { lineStyle: { color: "#1e293b" } },
        axisLabel: { color: "#64748b", fontSize: 10 },
        splitLine: { show: false },
      },
      yAxis: {
        type: "value",
        axisLine: { show: false },
        axisLabel: { color: "#64748b", fontSize: 10 },
        splitLine: { lineStyle: { color: "#1e293b" } },
      },
      series: [
        {
          type: "line",
          data: data.map((d) => d.value),
          smooth: true,
          showSymbol: false,
          lineStyle: { color: "#00D4AA", width: 2 },
          areaStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: "rgba(0,212,170,0.25)" },
                { offset: 1, color: "rgba(0,212,170,0)" },
              ],
            },
          },
        },
      ],
    }),
    [data, name]
  );

  return <ReactECharts option={option} style={{ height: 320 }} />;
}

function StrategyCard({
  strategy,
  isActive,
  onClick,
}: {
  strategy: (typeof strategies)[0];
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left glass-card p-4 transition-all duration-300",
        isActive
          ? "border-neon/30 glow-border"
          : "hover:border-white/10"
      )}
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className={cn("text-sm font-semibold transition-colors", isActive ? "text-neon" : "text-white")}>
          {strategy.name}
        </h3>
        {isActive ? <ChevronUp className="w-4 h-4 text-neon" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
      </div>
      <p className="text-xs text-slate-400 line-clamp-2">{strategy.description}</p>
      <div className="flex items-center gap-2 mt-2">
        <span className="px-2 py-0.5 rounded text-[10px] bg-white/5 text-slate-500">
          {strategy.category}
        </span>
      </div>
    </button>
  );
}

function ParameterPanel({ strategy }: { strategy: (typeof strategies)[0] }) {
  return (
    <div className="glass-card p-5">
      <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
        <Zap className="w-4 h-4 text-accent-gold" />
        策略参数
      </h3>
      <div className="space-y-4">
        {strategy.parameters.map((param) => (
          <div key={param.name}>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs text-slate-400">{param.label}</label>
              <span className="text-xs font-mono text-neon">{param.default}</span>
            </div>
            <input
              type="range"
              min={param.min}
              max={param.max}
              step={param.step}
              defaultValue={param.default}
              className="w-full h-1.5 rounded-full appearance-none bg-deep-300 accent-neon cursor-pointer"
            />
            <div className="flex justify-between mt-0.5">
              <span className="text-[10px] text-slate-600">{param.min}</span>
              <span className="text-[10px] text-slate-600">{param.max}</span>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full mt-5 py-2.5 rounded-lg text-sm font-medium bg-neon/10 text-neon border border-neon/20 hover:bg-neon/20 transition-all">
        🔄 运行回测
      </button>
    </div>
  );
}

function WinRateChart({ winRate }: { winRate: number }) {
  const option = useMemo(
    () => ({
      backgroundColor: "transparent",
      series: [
        {
          type: "gauge",
          startAngle: 200,
          endAngle: -20,
          min: 0,
          max: 100,
          pointer: { show: false },
          progress: {
            show: true,
            width: 12,
            roundCap: true,
            itemStyle: {
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 1,
                y2: 0,
                colorStops: [
                  { offset: 0, color: "#00D4AA" },
                  { offset: 1, color: "#00FFD0" },
                ],
              },
            },
          },
          axisLine: { lineStyle: { width: 12, color: [[1, "#1e293b"]] } },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { show: false },
          detail: {
            fontSize: 24,
            fontWeight: "bold",
            color: "#fff",
            formatter: "{value}%",
            offsetCenter: [0, "10%"],
          },
          data: [{ value: winRate }],
        },
      ],
    }),
    [winRate]
  );

  return <ReactECharts option={option} style={{ height: 200 }} />;
}

export default function Lab() {
  const [selectedId, setSelectedId] = useState(strategies[0].id);
  const strategy = getStrategyById(selectedId)!;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-white mb-3">策略实验室</h1>
        <p className="text-slate-400 max-w-2xl">
          探索经典量化交易策略，查看模拟收益曲线和风险指标。
          调整参数感受策略表现的变化。
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-72 flex-shrink-0 space-y-2">
          <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Activity className="w-4 h-4 text-neon" />
            选择策略
          </h3>
          {strategies.map((s) => (
            <StrategyCard
              key={s.id}
              strategy={s}
              isActive={selectedId === s.id}
              onClick={() => setSelectedId(s.id)}
            />
          ))}
        </div>

        <div className="flex-1 space-y-6">
          <div className="glass-card p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-white">{strategy.name}</h2>
                <p className="text-sm text-slate-400 mt-1">{strategy.description}</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs bg-white/5 text-slate-400">
                {strategy.category}
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              <MetricCard icon={TrendingUp} label="年化收益" value={strategy.metrics.annualReturn} color="text-neon" suffix="%" />
              <MetricCard icon={Target} label="夏普比率" value={strategy.metrics.sharpeRatio} color="text-accent-purple" />
              <MetricCard icon={TrendingDown} label="最大回撤" value={strategy.metrics.maxDrawdown} color="text-accent-rose" suffix="%" />
              <MetricCard icon={Info} label="胜率" value={strategy.metrics.winRate} color="text-accent-gold" suffix="%" />
            </div>

            <EquityChart data={strategy.equityCurve} name={strategy.name} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <ParameterPanel strategy={strategy} />
            </div>
            <div className="glass-card p-5">
              <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                <Target className="w-4 h-4 text-neon" />
                胜率仪表盘
              </h3>
              <WinRateChart winRate={strategy.metrics.winRate} />
              <div className="text-center text-xs text-slate-400 mt-2">
                回测期间胜率统计
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

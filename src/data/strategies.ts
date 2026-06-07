export interface Strategy {
  id: string;
  name: string;
  description: string;
  category: string;
  metrics: {
    annualReturn: number;
    sharpeRatio: number;
    maxDrawdown: number;
    winRate: number;
  };
  equityCurve: { date: string; value: number }[];
  parameters: { name: string; label: string; min: number; max: number; default: number; step: number }[];
}

function generateEquityCurve(baseReturn: number, volatility: number, points: number) {
  const data: { date: string; value: number }[] = [];
  let value = 100;
  const startDate = new Date("2023-01-01");

  for (let i = 0; i < points; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    const dailyReturn = baseReturn / 252 + (Math.random() - 0.5) * volatility;
    value *= 1 + dailyReturn;
    data.push({
      date: date.toISOString().split("T")[0],
      value: Math.round(value * 100) / 100,
    });
  }
  return data;
}

export const strategies: Strategy[] = [
  {
    id: "momentum",
    name: "动量策略",
    description: "基于价格动量效应的趋势跟踪策略，买入过去表现强势的资产，卖出弱势资产。核心逻辑：强者恒强，弱者恒弱。",
    category: "趋势跟踪",
    metrics: {
      annualReturn: 18.5,
      sharpeRatio: 1.42,
      maxDrawdown: -15.3,
      winRate: 58.2,
    },
    equityCurve: generateEquityCurve(0.185, 0.015, 252),
    parameters: [
      { name: "lookback", label: "回看周期", min: 10, max: 120, default: 60, step: 5 },
      { name: "holding", label: "持有周期", min: 5, max: 60, default: 20, step: 5 },
    ],
  },
  {
    id: "mean-reversion",
    name: "均值回归策略",
    description: "当价格偏离均值过大时进行反向交易，基于价格终将回归均值的统计规律。适合震荡市场。",
    category: "均值回归",
    metrics: {
      annualReturn: 12.8,
      sharpeRatio: 1.65,
      maxDrawdown: -8.7,
      winRate: 64.5,
    },
    equityCurve: generateEquityCurve(0.128, 0.008, 252),
    parameters: [
      { name: "period", label: "均线周期", min: 10, max: 60, default: 20, step: 2 },
      { name: "threshold", label: "偏离阈值(σ)", min: 1, max: 3, default: 2, step: 0.1 },
    ],
  },
  {
    id: "macd-crossover",
    name: "MACD 金叉死叉策略",
    description: "经典的 MACD 信号策略，当 MACD 线上穿信号线时买入，下穿时卖出。广泛应用于技术分析。",
    category: "技术指标",
    metrics: {
      annualReturn: 14.2,
      sharpeRatio: 1.18,
      maxDrawdown: -18.5,
      winRate: 52.3,
    },
    equityCurve: generateEquityCurve(0.142, 0.012, 252),
    parameters: [
      { name: "fast", label: "快线周期", min: 6, max: 20, default: 12, step: 1 },
      { name: "slow", label: "慢线周期", min: 18, max: 40, default: 26, step: 1 },
      { name: "signal", label: "信号线周期", min: 5, max: 15, default: 9, step: 1 },
    ],
  },
  {
    id: "pairs-trading",
    name: "配对交易策略",
    description: "寻找价格高度相关的股票对，当价差偏离正常范围时做多/做空，等待价差回归。市场中性策略。",
    category: "统计套利",
    metrics: {
      annualReturn: 10.5,
      sharpeRatio: 2.1,
      maxDrawdown: -5.2,
      winRate: 68.7,
    },
    equityCurve: generateEquityCurve(0.105, 0.005, 252),
    parameters: [
      { name: "zscore_entry", label: "入场Z分数", min: 1.5, max: 3, default: 2, step: 0.1 },
      { name: "zscore_exit", label: "出场Z分数", min: 0, max: 1, default: 0.5, step: 0.1 },
    ],
  },
  {
    id: "factor-model",
    name: "多因子选股策略",
    description: "基于价值、质量、动量等多因子综合评分选股，构建市场中性的多空组合。机构投资者广泛使用。",
    category: "因子投资",
    metrics: {
      annualReturn: 21.3,
      sharpeRatio: 1.85,
      maxDrawdown: -12.1,
      winRate: 61.5,
    },
    equityCurve: generateEquityCurve(0.213, 0.01, 252),
    parameters: [
      { name: "top_n", label: "选股数量", min: 5, max: 50, default: 20, step: 5 },
      { name: "rebalance", label: "调仓周期(天)", min: 5, max: 60, default: 20, step: 5 },
    ],
  },
  {
    id: "bollinger-breakout",
    name: "布林带突破策略",
    description: "当价格突破布林带上轨时做多，跌破下轨时做空。结合波动率自适应通道进行交易。",
    category: "波动率策略",
    metrics: {
      annualReturn: 16.7,
      sharpeRatio: 1.35,
      maxDrawdown: -14.8,
      winRate: 55.1,
    },
    equityCurve: generateEquityCurve(0.167, 0.011, 252),
    parameters: [
      { name: "period", label: "均线周期", min: 10, max: 40, default: 20, step: 2 },
      { name: "std_dev", label: "标准差倍数", min: 1.5, max: 3, default: 2, step: 0.25 },
    ],
  },
];

export function getStrategyById(id: string): Strategy | undefined {
  return strategies.find((s) => s.id === id);
}

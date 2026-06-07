export interface Resource {
  id: string;
  title: string;
  description: string;
  type: "book" | "course" | "project" | "tool";
  tags: string[];
  rating: number;
  url?: string;
}

export interface Formula {
  id: string;
  name: string;
  formula: string;
  description: string;
  category: string;
}

export const resources: Resource[] = [
  {
    id: "book-python-finance",
    title: "Python for Finance",
    description: "Yves Hilpisch 经典著作，系统讲解 Python 在金融领域的应用，涵盖数据分析、衍生品定价和算法交易。",
    type: "book",
    tags: ["Python", "金融", "入门经典"],
    rating: 4.8,
  },
  {
    id: "book-advances-ml",
    title: "Advances in Financial Machine Learning",
    description: "Marcos Lopez de Prado 的金融机器学习前沿，涵盖元标签、交叉验证、特征重要性等高级主题。",
    type: "book",
    tags: ["机器学习", "高级", "前沿"],
    rating: 4.9,
  },
  {
    id: "book-quant-trading",
    title: "Quantitative Trading",
    description: "Ernest P. Chan 的量化交易入门，介绍从策略开发到实盘部署的完整流程，适合初学者。",
    type: "book",
    tags: ["量化交易", "入门", "实战"],
    rating: 4.5,
  },
  {
    id: "book-trading-systems",
    title: "Trading Systems and Methods",
    description: "Perry J. Kaufman 的交易系统百科全书，涵盖数百种交易策略和方法论。",
    type: "book",
    tags: ["交易系统", "百科", "经典"],
    rating: 4.6,
  },
  {
    id: "book-options-derivatives",
    title: "Options, Futures, and Other Derivatives",
    description: "John C. Hull 的衍生品圣经，全面覆盖期权、期货和互换的定价与风险管理。",
    type: "book",
    tags: ["期权", "衍生品", "定价"],
    rating: 4.7,
  },
  {
    id: "course-coursera",
    title: "Investment Management with Python and ML",
    description: "Coursera 上由 EDHEC 商学院提供的投资管理专项课程，涵盖投资组合优化和机器学习应用。",
    type: "course",
    tags: ["Coursera", "投资管理", "Python"],
    rating: 4.6,
    url: "https://www.coursera.org",
  },
  {
    id: "course-udacity",
    title: "AI for Trading",
    description: "Udacity 的 AI 交易纳米学位，系统教授量化策略、因子模型和自然语言处理在交易中的应用。",
    type: "course",
    tags: ["Udacity", "AI", "系统课程"],
    rating: 4.4,
    url: "https://www.udacity.com",
  },
  {
    id: "project-zipline",
    title: "Zipline",
    description: "Quantopian 开发的事件驱动回测框架，支持实盘交易对接，是 Python 量化回测的事实标准。",
    type: "project",
    tags: ["回测框架", "Python", "开源"],
    rating: 4.5,
    url: "https://github.com/stefan-jansen/zipline-reloaded",
  },
  {
    id: "project-backtrader",
    title: "Backtrader",
    description: "功能强大的 Python 回测框架，支持多数据源、多策略、多时间框架，文档完善。",
    type: "project",
    tags: ["回测框架", "Python", "灵活"],
    rating: 4.6,
    url: "https://github.com/mementum/backtrader",
  },
  {
    id: "project-lean",
    title: "LEAN Engine",
    description: "QuantConnect 的开源量化交易引擎，支持股票、期货、外汇和加密货币的回测和实盘。",
    type: "project",
    tags: ["交易引擎", "多市场", "C#/Python"],
    rating: 4.7,
    url: "https://github.com/QuantConnect/Lean",
  },
  {
    id: "tool-quantconnect",
    title: "QuantConnect",
    description: "全球领先的云端量化交易平台，提供免费的研究环境、回测引擎和实盘交易对接。",
    type: "tool",
    tags: ["云端平台", "免费", "全流程"],
    rating: 4.8,
    url: "https://www.quantconnect.com",
  },
  {
    id: "tool-tushare",
    title: "Tushare Pro",
    description: "专业的 Python 财经数据接口，提供 A 股、港股、期货等市场的高质量历史数据。",
    type: "tool",
    tags: ["数据源", "A股", "API"],
    rating: 4.4,
    url: "https://tushare.pro",
  },
];

export const formulas: Formula[] = [
  {
    id: "sharpe-ratio",
    name: "夏普比率",
    formula: "Sharpe = (Rₚ - Rf) / σₚ",
    description: "每单位超额收益所承担的风险，是衡量风险调整后收益的经典指标。夏普比率 > 1 表示策略良好。",
    category: "风险收益",
  },
  {
    id: "max-drawdown",
    name: "最大回撤",
    formula: "MDD = (Peak - Trough) / Peak",
    description: "从历史最高点到最低点的最大亏损幅度，衡量策略可能面临的最大损失。",
    category: "风险度量",
  },
  {
    id: "var",
    name: "在险价值 (VaR)",
    formula: "VaR = μ - zα × σ",
    description: "在给定置信水平下，未来特定时间段内的最大预期损失。",
    category: "风险度量",
  },
  {
    id: "black-scholes",
    name: "Black-Scholes 公式",
    formula: "C = S·N(d₁) - K·e^(-rT)·N(d₂)",
    description: "欧式看涨期权的定价公式，其中 d₁ 和 d₂ 由标的资产价格、执行价格、利率、波动率和期限决定。",
    category: "期权定价",
  },
  {
    id: "kelly-criterion",
    name: "凯利公式",
    formula: "f* = p - (1-p)/b",
    description: "计算最优下注比例的公式，其中 p 为胜率，b 为盈亏比。实际中通常使用半凯利以降低风险。",
    category: "仓位管理",
  },
  {
    id: "capm",
    name: "CAPM 资本资产定价模型",
    formula: "E(Rᵢ) = Rf + βᵢ × (E(Rₘ) - Rf)",
    description: "资产的预期收益等于无风险收益加上市场风险溢价乘以贝塔系数。",
    category: "资产定价",
  },
  {
    id: "beta",
    name: "贝塔系数",
    formula: "β = Cov(Rᵢ, Rₘ) / Var(Rₘ)",
    description: "衡量资产相对市场组合的系统性风险。β > 1 表示资产波动大于市场。",
    category: "风险度量",
  },
  {
    id: "information-ratio",
    name: "信息比率",
    formula: "IR = (Rₚ - Rᵇ) / σ(Rₚ - Rᵇ)",
    description: "衡量主动投资组合相对于基准的超额收益和跟踪误差之比，评估主动管理能力。",
    category: "风险收益",
  },
];

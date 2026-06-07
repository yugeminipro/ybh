export interface ExternalResource {
  title: string;
  url: string;
  platform: string;
  description: string;
  free?: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  stage: "beginner" | "intermediate" | "advanced" | "expert";
  difficulty: number;
  duration: string;
  tags: string[];
  icon: string;
  chapters: Chapter[];
  externalResources: ExternalResource[];
}

export interface Chapter {
  id: string;
  title: string;
  content: string;
  codeExamples: CodeExample[];
}

export interface CodeExample {
  language: string;
  code: string;
  description: string;
}

export const stageLabels: Record<string, { label: string; color: string }> = {
  beginner: { label: "基础入门", color: "bg-emerald-500/20 text-emerald-400" },
  intermediate: { label: "策略开发", color: "bg-blue-500/20 text-blue-400" },
  advanced: { label: "高级量化", color: "bg-purple-500/20 text-purple-400" },
  expert: { label: "系统构建", color: "bg-amber-500/20 text-amber-400" },
};

export const courses: Course[] = [
  {
    id: "python-basics",
    title: "Python 金融编程基础",
    description: "从零开始学习 Python 在金融领域的基础应用，掌握数据类型、函数与面向对象编程",
    stage: "beginner",
    difficulty: 1,
    duration: "8小时",
    tags: ["Python", "编程基础", "金融入门"],
    icon: "terminal",
    chapters: [
      {
        id: "ch1",
        title: "Python 环境搭建与基础语法",
        content: "Python 是量化交易领域最流行的编程语言。其简洁的语法、丰富的金融库生态系统使其成为量化分析师的首选工具。本章将带你搭建 Python 开发环境并掌握基础语法。",
        codeExamples: [
          {
            language: "python",
            code: `# Python 基础 - 变量与数据类型
stock_price = 150.25        # 浮点数 - 股价
shares = 1000              # 整数 - 持仓数量
ticker = "AAPL"            # 字符串 - 股票代码
is_long = True             # 布尔值 - 是否多头

# 计算持仓市值
position_value = stock_price * shares
print(f"{ticker} 持仓市值: \${position_value:,.2f}")`,
            description: "Python 基础变量类型在金融场景中的应用",
          },
        ],
      },
      {
        id: "ch2",
        title: "控制流与函数定义",
        content: "掌握条件判断、循环结构和函数定义，是编写量化策略逻辑的基础。通过这些控制结构，你可以实现复杂的交易规则。",
        codeExamples: [
          {
            language: "python",
            code: `# 简单的止损策略函数
def should_stop_loss(current_price, entry_price, stop_pct=0.05):
    """判断是否触发止损"""
    loss_pct = (entry_price - current_price) / entry_price
    return loss_pct >= stop_pct

# 使用示例
entry = 100.0
current = 94.5
if should_stop_loss(current, entry):
    print(f"触发止损! 亏损 {(entry-current)/entry*100:.1f}%")
else:
    print("继续持有")`,
            description: "使用函数封装交易逻辑 - 止损判断",
          },
        ],
      },
      {
        id: "ch3",
        title: "面向对象编程与策略类",
        content: "面向对象编程(OOP)是构建复杂量化系统的核心范式。通过类和对象，我们可以封装策略状态、管理交易信号。",
        codeExamples: [
          {
            language: "python",
            code: `class SimpleMovingAverageStrategy:
    def __init__(self, short_window=5, long_window=20):
        self.short_window = short_window
        self.long_window = long_window
        self.prices = []
        self.position = 0

    def update(self, price):
        self.prices.append(price)
        if len(self.prices) >= self.long_window:
            short_ma = sum(self.prices[-self.short_window:]) / self.short_window
            long_ma = sum(self.prices[-self.long_window:]) / self.long_window
            if short_ma > long_ma and self.position <= 0:
                self.position = 1
                return "BUY"
            elif short_ma < long_ma and self.position >= 0:
                self.position = -1
                return "SELL"
        return "HOLD"

strategy = SimpleMovingAverageStrategy(5, 20)`,
            description: "使用 OOP 构建双均线策略类",
          },
        ],
      },
    ],
    externalResources: [
      { title: "【608万播放】黑马程序员 Python+AI 零基础入门到大神全套视频", url: "https://www.bilibili.com/video/BV1sHU9BmEne/", platform: "Bilibili", description: "B站播放量最高的Python零基础教程，覆盖核心语法、数据分析、AI应用", free: true },
      { title: "【748集】B站最全 Python 零基础全套教程 2026最新版", url: "https://www.bilibili.com/video/BV17XVZ6FExN/", platform: "Bilibili", description: "目前B站最全的Python入门教程，含数据分析和爬虫", free: true },
      { title: "用 Python 和 Pandas 掌握量化金融 50 个核心概念", url: "https://www.bilibili.com/video/BV1ckGB6GEKA/", platform: "Bilibili", description: "9分钟快速了解Python在量化金融中的核心应用", free: true },
    ],
  },
  {
    id: "numpy-pandas",
    title: "NumPy 与 Pandas 数据处理",
    description: "掌握金融数据处理的两大核心工具库，高效处理时间序列数据与矩阵运算",
    stage: "beginner",
    difficulty: 2,
    duration: "10小时",
    tags: ["NumPy", "Pandas", "数据分析"],
    icon: "database",
    chapters: [
      {
        id: "ch1",
        title: "NumPy 数值计算基础",
        content: "NumPy 是 Python 科学计算的基石，提供了高性能的多维数组对象和数学函数。在量化交易中，NumPy 用于矩阵运算、收益率计算和蒙特卡洛模拟。",
        codeExamples: [
          {
            language: "python",
            code: `import numpy as np

# 生成模拟股价数据
np.random.seed(42)
returns = np.random.normal(0.001, 0.02, 252)  # 252个交易日
prices = 100 * np.cumprod(1 + returns)        # 累积收益

# 计算关键指标
annual_return = (prices[-1] / prices[0]) ** (252/len(prices)) - 1
annual_vol = np.std(returns) * np.sqrt(252)
sharpe_ratio = annual_return / annual_vol

print(f"年化收益率: {annual_return:.2%}")
print(f"年化波动率: {annual_vol:.2%}")
print(f"夏普比率:   {sharpe_ratio:.2f}")`,
            description: "使用 NumPy 计算年化收益、波动率和夏普比率",
          },
        ],
      },
      {
        id: "ch2",
        title: "Pandas 时间序列分析",
        content: "Pandas 提供了强大的时间序列数据结构，是金融数据分析的核心工具。DataFrame 和 Series 可以高效地处理、清洗和分析金融数据。",
        codeExamples: [
          {
            language: "python",
            code: `import pandas as pd
import numpy as np

# 创建股票数据 DataFrame
dates = pd.date_range('2024-01-01', periods=100, freq='B')
df = pd.DataFrame({
    'open':  np.random.uniform(95, 105, 100),
    'high':  np.random.uniform(100, 110, 100),
    'low':   np.random.uniform(90, 100, 100),
    'close': np.random.uniform(95, 105, 100),
    'volume': np.random.randint(1000000, 5000000, 100)
}, index=dates)

# 计算技术指标
df['ma5'] = df['close'].rolling(5).mean()
df['ma20'] = df['close'].rolling(20).mean()
df['returns'] = df['close'].pct_change()
df['volatility'] = df['returns'].rolling(20).std() * np.sqrt(252)`,
            description: "使用 Pandas 构建股票数据并计算技术指标",
          },
        ],
      },
    ],
    externalResources: [
      { title: "【69集】Python数据分析零基础入门：NumPy+Pandas+Matplotlib", url: "https://www.bilibili.com/video/BV1TJG163EWQ/", platform: "Bilibili", description: "从零开始系统学习数据分析三大库，含实战项目", free: true },
      { title: "【107集】2026最新版 Python 数据分析全套教程", url: "https://www.bilibili.com/video/BV1WBVZ6zESW/", platform: "Bilibili", description: "NumPy+Pandas+数据可视化全套，零基础到项目实战", free: true },
      { title: "【57集】Pandas 数据分析入门到实战教程", url: "https://www.bilibili.com/video/BV1LFdgBbEy7/", platform: "Bilibili", description: "纯Pandas专项教程，从Series到高级数据操作", free: true },
    ],
  },
  {
    id: "data-visualization",
    title: "金融数据获取与可视化",
    description: "学习使用专业金融数据源获取数据，并用 Matplotlib/Plotly 创建专业的金融图表",
    stage: "beginner",
    difficulty: 2,
    duration: "6小时",
    tags: ["数据获取", "可视化", "K线图"],
    icon: "bar-chart-3",
    chapters: [
      {
        id: "ch1",
        title: "金融数据源与获取方法",
        content: "量化交易的基础是数据。了解如何获取高质量的金融数据是每个量化交易者的必备技能。常用数据源包括 Yahoo Finance、Tushare、AKShare 等。",
        codeExamples: [
          {
            language: "python",
            code: `import akshare as ak
import pandas as pd

# 获取 A 股日线数据
stock_data = ak.stock_zh_a_hist(
    symbol="000001",
    period="daily",
    start_date="20240101",
    end_date="20241231",
    adjust="qfq"  # 前复权
)

# 数据概览
print(f"数据区间: {stock_data.index[0]} ~ {stock_data.index[-1]}")
print(f"总交易日: {len(stock_data)}")
print(stock_data[['开盘', '收盘', '最高', '最低', '成交量']].describe())`,
            description: "使用 AKShare 获取 A 股实时行情数据",
          },
        ],
      },
    ],
    externalResources: [
      { title: "【107集】Python数据分析教程(Numpy+Pandas+Matplotlib) 2026", url: "https://www.bilibili.com/video/BV1W3LH6uEEg/", platform: "Bilibili", description: "7612赞，零基础到精通的完整数据分析与可视化教程", free: true },
      { title: "【94集】零基础学会Python数据分析+数据可视化", url: "https://www.bilibili.com/video/BV1xTGq6jE5A/", platform: "Bilibili", description: "Numpy+Pandas+Matplotlib全套，从入门到精通", free: true },
    ],
  },
  {
    id: "statistics",
    title: "金融统计学与概率论",
    description: "掌握量化交易的数学基础，包括描述统计、假设检验、概率分布与回归分析",
    stage: "beginner",
    difficulty: 3,
    duration: "12小时",
    tags: ["统计学", "概率论", "假设检验"],
    icon: "sigma",
    chapters: [
      {
        id: "ch1",
        title: "收益率分布与正态性检验",
        content: "理解金融收益率的统计特性是构建量化模型的基础。大多数金融模型假设收益率服从正态分布，但实际市场中常出现'肥尾'现象。",
        codeExamples: [
          {
            language: "python",
            code: `import numpy as np
from scipy import stats

# 模拟日收益率数据
np.random.seed(42)
returns = np.random.standard_t(df=5, size=1000) * 0.02

# 正态性检验
jb_stat, jb_pvalue = stats.jarque_bera(returns)
sw_stat, sw_pvalue = stats.shapiro(returns[:500])

# 偏度与峰度
skewness = stats.skew(returns)
kurtosis = stats.kurtosis(returns)  # 超额峰度

print(f"Jarque-Bera 统计量: {jb_stat:.2f}, p值: {jb_pvalue:.6f}")
print(f"偏度: {skewness:.4f} (正态分布=0)")
print(f"超额峰度: {kurtosis:.4f} (正态分布=0)")
print(f"结论: {'非正态分布，存在肥尾' if jb_pvalue < 0.05 else '近似正态分布'}")`,
            description: "对金融收益率进行正态性检验与统计分析",
          },
        ],
      },
    ],
    externalResources: [
      { title: "Python and Statistics for Financial Analysis (Coursera)", url: "https://www.coursera.org/learn/python-statistics-financial-analysis", platform: "Coursera", description: "香港科技大学课程，27万人学过，Python+统计学+金融分析", free: true },
      { title: "【全16集】量化交易教程，从零基础到精通", url: "https://www.bilibili.com/video/BV1ujPrztE6d/", platform: "Bilibili", description: "全程干货，涵盖量化交易所需的统计学与数学基础", free: true },
    ],
  },
  {
    id: "technical-indicators",
    title: "技术指标详解",
    description: "深入学习 MACD、RSI、布林带等经典技术指标的数学原理与 Python 实现",
    stage: "intermediate",
    difficulty: 3,
    duration: "10小时",
    tags: ["MACD", "RSI", "布林带", "技术分析"],
    icon: "trending-up",
    chapters: [
      {
        id: "ch1",
        title: "移动平均线与 MACD",
        content: "移动平均线(MA)是最基础的趋势指标。MACD(指数平滑异同移动平均线)通过快慢均线的差值来识别趋势变化和买卖信号。",
        codeExamples: [
          {
            language: "python",
            code: `import pandas as pd
import numpy as np

def compute_macd(prices, fast=12, slow=26, signal=9):
    """计算 MACD 指标"""
    ema_fast = prices.ewm(span=fast, adjust=False).mean()
    ema_slow = prices.ewm(span=slow, adjust=False).mean()
    macd_line = ema_fast - ema_slow
    signal_line = macd_line.ewm(span=signal, adjust=False).mean()
    histogram = macd_line - signal_line
    return macd_line, signal_line, histogram

def macd_signal(prices):
    """基于 MACD 生成交易信号"""
    macd, signal, hist = compute_macd(prices)
    signals = pd.Series(0, index=prices.index)
    signals[hist > 0] = 1   # 金叉 - 买入
    signals[hist < 0] = -1  # 死叉 - 卖出
    return signals`,
            description: "MACD 指标的完整计算与信号生成",
          },
        ],
      },
      {
        id: "ch2",
        title: "RSI 相对强弱指标",
        content: "RSI 是最常用的震荡指标之一，通过比较一段时间内的平均涨幅和平均跌幅来衡量价格变动的速度和变化，取值范围 0-100。",
        codeExamples: [
          {
            language: "python",
            code: `def compute_rsi(prices, period=14):
    """计算 RSI 指标"""
    delta = prices.diff()
    gain = delta.where(delta > 0, 0)
    loss = (-delta).where(delta < 0, 0)

    avg_gain = gain.rolling(window=period).mean()
    avg_loss = loss.rolling(window=period).mean()

    rs = avg_gain / avg_loss
    rsi = 100 - (100 / (1 + rs))
    return rsi

def rsi_strategy(prices, oversold=30, overbought=70):
    """RSI 超买超卖策略"""
    rsi = compute_rsi(prices)
    signals = pd.Series(0, index=prices.index)
    signals[rsi < oversold] = 1    # 超卖区 - 买入
    signals[rsi > overbought] = -1 # 超买区 - 卖出
    return signals`,
            description: "RSI 指标计算与超买超卖策略",
          },
        ],
      },
    ],
    externalResources: [
      { title: "【1.3万播放】技术分析入门：MA MACD RSI KDJ BOLL布林线", url: "https://www.bilibili.com/video/BV1xf4y1t7YB/", platform: "Bilibili", description: "最全面的技术指标讲解视频，涵盖MA/MACD/RSI/KDJ/BOLL五大指标", free: true },
      { title: "【121万播放】股票技术分析入门到精通20讲", url: "https://www.bilibili.com/video/BV1bW4y1877u/", platform: "Bilibili", description: "B站最高播放的股票技术分析教程，从零开始系统学习", free: true },
      { title: "MACD指标的用法和效果验证", url: "https://www.bilibili.com/video/BV1M64y1Y7Pt/", platform: "Bilibili", description: "用Python代码验证MACD指标的真实效果，量化实测", free: true },
    ],
  },
  {
    id: "trend-following",
    title: "趋势跟踪策略",
    description: "学习经典的趋势跟踪策略，包括海龟交易法、通道突破和移动平均线系统",
    stage: "intermediate",
    difficulty: 3,
    duration: "8小时",
    tags: ["趋势跟踪", "海龟交易", "突破策略"],
    icon: "waves",
    chapters: [
      {
        id: "ch1",
        title: "海龟交易系统",
        content: "海龟交易系统是历史上最著名趋势跟踪策略之一，由 Richard Dennis 在 1983 年传授给一组新手交易员。该系统基于唐奇安通道突破进行交易。",
        codeExamples: [
          {
            language: "python",
            code: `import pandas as pd
import numpy as np

class TurtleStrategy:
    def __init__(self, entry_period=20, exit_period=10, atr_period=20):
        self.entry_period = entry_period
        self.exit_period = exit_period
        self.atr_period = atr_period

    def compute_atr(self, high, low, close):
        tr = pd.concat([
            high - low,
            (high - close.shift()).abs(),
            (low - close.shift()).abs()
        ], axis=1).max(axis=1)
        return tr.rolling(self.atr_period).mean()

    def generate_signals(self, df):
        atr = self.compute_atr(df['high'], df['low'], df['close'])
        upper = df['high'].rolling(self.entry_period).max()
        lower = df['low'].rolling(self.entry_period).min()

        signals = pd.Series(0, index=df.index)
        signals[df['close'] > upper.shift()] = 1
        signals[df['close'] < lower.shift()] = -1
        return signals, atr`,
            description: "海龟交易系统的完整策略实现",
          },
        ],
      },
    ],
    externalResources: [
      { title: "【12.6万播放】趋势线完整教学：新手必学的完整攻略", url: "https://www.bilibili.com/video/BV11m4y1171M/", platform: "Bilibili", description: "15分钟轻松上手趋势线，从基本介绍到实战应用", free: true },
      { title: "高胜率趋势跟踪策略全解析", url: "https://www.bilibili.com/video/BV1XCbUzEEFA/", platform: "Bilibili", description: "21分钟详解高胜率趋势跟踪策略，策略思路+实战案例", free: true },
      { title: "趋势跟踪系统有哪些思路？如何发现趋势跟踪趋势？", url: "https://www.bilibili.com/video/BV1BW4y1E7rt/", platform: "Bilibili", description: "讲解趋势跟踪系统的底层思路和发现趋势的方法", free: true },
    ],
  },
  {
    id: "mean-reversion",
    title: "均值回归与配对交易",
    description: "掌握均值回归理论及其在配对交易、统计套利中的实际应用",
    stage: "intermediate",
    difficulty: 4,
    duration: "10小时",
    tags: ["均值回归", "配对交易", "统计套利", "协整"],
    icon: "git-branch",
    chapters: [
      {
        id: "ch1",
        title: "配对交易原理与协整检验",
        content: "配对交易是一种市场中性策略，通过同时做多和做空两只高度相关的股票来获利。核心是找到具有协整关系的股票对。",
        codeExamples: [
          {
            language: "python",
            code: `import numpy as np
import pandas as pd
from statsmodels.tsa.stattools import coint

def find_cointegrated_pairs(data, threshold=0.05):
    """寻找协整股票对"""
    n = data.shape[1]
    pvalue_matrix = np.ones((n, n))
    keys = data.columns
    pairs = []

    for i in range(n):
        for j in range(i+1, n):
            _, pvalue, _ = coint(data.iloc[:, i], data.iloc[:, j])
            pvalue_matrix[i, j] = pvalue
            if pvalue < threshold:
                pairs.append((keys[i], keys[j], pvalue))

    return sorted(pairs, key=lambda x: x[2])

# 使用示例
# pairs = find_cointegrated_pairs(stock_prices_df)
# for s1, s2, pv in pairs[:5]:
#     print(f"{s1} - {s2}: p值 = {pv:.4f}")`,
            description: "使用协整检验自动发现配对交易机会",
          },
        ],
      },
    ],
    externalResources: [
      { title: "【2026】怎样建构自己的交易系统 | 详细指南+超级教程", url: "https://www.bilibili.com/video/BV1fD5u6FEME/", platform: "Bilibili", description: "41分钟完整讲解交易系统构建方法，含均值回归策略思路", free: true },
      { title: "【12分钟详解】所有交易策略分类讲解", url: "https://www.bilibili.com/video/BV1EpC2BKErd/", platform: "Bilibili", description: "系统讲解各类交易策略，含均值回归、趋势跟踪、统计套利等", free: true },
    ],
  },
  {
    id: "momentum-factor",
    title: "动量策略与因子投资",
    description: "学习动量效应的理论基础和多因子选股模型，包括 Fama-French 因子模型",
    stage: "intermediate",
    difficulty: 4,
    duration: "12小时",
    tags: ["动量策略", "因子投资", "Fama-French", "多因子"],
    icon: "atom",
    chapters: [
      {
        id: "ch1",
        title: "动量效应与策略实现",
        content: "动量效应是最持久的市场异象之一，指过去表现好的股票在未来继续表现好，过去表现差的股票继续表现差。",
        codeExamples: [
          {
            language: "python",
            code: `import pandas as pd
import numpy as np

def momentum_strategy(prices, lookback=60, holding=20):
    """
    横截面动量策略
    lookback: 回看期（交易日）
    holding:  持有期（交易日）
    """
    returns = prices.pct_change(lookback)
    signals = pd.DataFrame(0, index=returns.index, columns=returns.columns)

    for date in returns.index[::holding]:
        row = returns.loc[date].dropna()
        if len(row) < 10:
            continue
        ranked = row.rank(pct=True)
        # 做多前20%，做空后20%
        signals.loc[date, ranked >= 0.8] = 1
        signals.loc[date, ranked <= 0.2] = -1

    return signals`,
            description: "横截面动量策略：做多赢家，做空输家",
          },
        ],
      },
    ],
    externalResources: [
      { title: "Awesome Factor Investing (GitHub)", url: "https://github.com/jeff3388/awesome-factor-investing", platform: "GitHub", description: "因子投资最全资源，含Fama-French 3/5因子模型Python可复现代码", free: true },
      { title: "【7年经验全职交易者的交易策略】市场认知+策略思路", url: "https://www.bilibili.com/video/BV1Ni4y1o73J/", platform: "Bilibili", description: "11.7万播放，涵盖动量因子与多因子选股策略思路", free: true },
    ],
  },
  {
    id: "options-pricing",
    title: "期权定价与希腊字母",
    description: "深入理解期权定价模型，掌握 Black-Scholes 公式与希腊字母风险管理",
    stage: "advanced",
    difficulty: 4,
    duration: "15小时",
    tags: ["期权", "Black-Scholes", "希腊字母", "波动率"],
    icon: "shield",
    chapters: [
      {
        id: "ch1",
        title: "Black-Scholes 期权定价模型",
        content: "Black-Scholes 模型是现代期权定价的基石，由 Fischer Black、Myron Scholes 和 Robert Merton 于 1973 年提出。该模型为期权定价提供了封闭解。",
        codeExamples: [
          {
            language: "python",
            code: `import numpy as np
from scipy.stats import norm

def black_scholes(S, K, T, r, sigma, option_type='call'):
    """
    Black-Scholes 期权定价
    S: 标的资产价格
    K: 执行价格
    T: 到期时间（年）
    r: 无风险利率
    sigma: 波动率
    """
    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
    d2 = d1 - sigma*np.sqrt(T)

    if option_type == 'call':
        price = S*norm.cdf(d1) - K*np.exp(-r*T)*norm.cdf(d2)
    else:
        price = K*np.exp(-r*T)*norm.cdf(-d2) - S*norm.cdf(-d1)

    return price

# 计算看涨期权价格
price = black_scholes(S=100, K=105, T=0.25, r=0.05, sigma=0.2)
print(f"看涨期权价格: \${price:.2f}")`,
            description: "Black-Scholes 期权定价模型的完整实现",
          },
        ],
      },
    ],
    externalResources: [
      { title: "Coursera - Pricing Options with Mathematical Models (Caltech)", url: "https://www.coursera.org/learn/pricing-options-with-mathematical-models", platform: "Coursera", description: "加州理工学院期权定价课程，含Black-Scholes模型详解", free: true },
      { title: "Coursera - Financial Engineering and Risk Management", url: "https://www.coursera.org/specializations/financialengineering", platform: "Coursera", description: "哥伦比亚大学金融工程专项，4.6分经典，覆盖期权定价与希腊字母", free: true },
    ],
  },
  {
    id: "monte-carlo",
    title: "蒙特卡洛模拟",
    description: "学习蒙特卡洛方法在期权定价、风险评估和投资组合优化中的应用",
    stage: "advanced",
    difficulty: 4,
    duration: "10小时",
    tags: ["蒙特卡洛", "随机过程", "模拟", "VaR"],
    icon: "dice-5",
    chapters: [
      {
        id: "ch1",
        title: "几何布朗运动与路径模拟",
        content: "蒙特卡洛模拟是通过随机抽样来解决金融问题的数值方法。几何布朗运动(GBM)是描述股价运动的经典模型。",
        codeExamples: [
          {
            language: "python",
            code: `import numpy as np

def monte_carlo_gbm(S0, mu, sigma, T, dt, n_paths):
    """几何布朗运动蒙特卡洛模拟"""
    n_steps = int(T / dt)
    np.random.seed(42)

    paths = np.zeros((n_steps + 1, n_paths))
    paths[0] = S0

    for t in range(1, n_steps + 1):
        z = np.random.standard_normal(n_paths)
        paths[t] = paths[t-1] * np.exp(
            (mu - 0.5 * sigma**2) * dt + sigma * np.sqrt(dt) * z
        )

    return paths

# 模拟 1000 条股价路径
paths = monte_carlo_gbm(
    S0=100, mu=0.08, sigma=0.2, T=1.0, dt=1/252, n_paths=1000
)

# 计算 VaR (95%)
final_prices = paths[-1]
var_95 = np.percentile(final_prices, 5)
print(f"95% VaR: \${100 - var_95:.2f} (最大预期亏损)")`,
            description: "使用蒙特卡洛模拟股价路径并计算 VaR",
          },
        ],
      },
    ],
    externalResources: [
      { title: "Kaggle - Black-Scholes与Monte Carlo期权定价完整实现", url: "https://www.kaggle.com/code/lokendra008/black-scholes-monte-carlo-option-pricing-greeks/notebook", platform: "Kaggle", description: "BSM模型和蒙特卡洛模拟的完整Kaggle Notebook代码", free: true },
      { title: "DataLoopr - 蒙特卡洛期权定价完全指南", url: "https://dataloopr.com/blog/monte-carlo-option-pricing-in-python-148/", platform: "DataLoopr", description: "从数学推导到Python代码，蒙特卡洛方法在期权定价中的完整应用", free: true },
    ],
  },
  {
    id: "multi-factor",
    title: "多因子模型 (Fama-French)",
    description: "学习多因子模型的构建方法，理解因子收益、因子暴露与 alpha 消化",
    stage: "advanced",
    difficulty: 5,
    duration: "14小时",
    tags: ["Fama-French", "多因子", "因子投资", "Alpha"],
    icon: "layers",
    chapters: [
      {
        id: "ch1",
        title: "三因子模型与因子构建",
        content: "Fama-French 三因子模型将股票收益分解为市场因子、规模因子和价值因子，是因子投资的理论基础。",
        codeExamples: [
          {
            language: "python",
            code: `import statsmodels.api as sm
import pandas as pd

def fama_french_regression(stock_returns, market_returns, smb, hml):
    """Fama-French 三因子回归"""
    Y = stock_returns
    X = pd.DataFrame({
        'Market': market_returns,
        'SMB': smb,     # Small Minus Big
        'HML': hml      # High Minus Low
    })
    X = sm.add_constant(X)

    model = sm.OLS(Y, X).fit()

    return {
        'alpha': model.params['const'],
        'beta_market': model.params['Market'],
        'beta_smb': model.params['SMB'],
        'beta_hml': model.params['HML'],
        'r_squared': model.rsquared_adj
    }`,
            description: "Fama-French 三因子回归分析",
          },
        ],
      },
    ],
    externalResources: [
      { title: "Awesome Factor Investing (GitHub)", url: "https://github.com/jeff3388/awesome-factor-investing", platform: "GitHub", description: "因子投资最全资源库，含Fama-French三因子/五因子模型Python实现", free: true },
      { title: "Udemy - Financial Engineering and AI in Python", url: "https://www.udemy.com/course/ai-finance/", platform: "Udemy", description: "金融工程与人工智能，含CAPM、Fama-French因子模型、HMM隐马尔可夫", free: false },
    ],
  },
  {
    id: "backtesting",
    title: "量化回测框架",
    description: "学习使用 Backtrader/Zipline 等回测框架，掌握策略验证与绩效评估方法",
    stage: "expert",
    difficulty: 4,
    duration: "12小时",
    tags: ["回测", "Backtrader", "绩效评估", "Walk-Forward"],
    icon: "play-circle",
    chapters: [
      {
        id: "ch1",
        title: "回测框架核心概念",
        content: "回测是量化策略开发的核心环节。一个好的回测框架需要考虑数据质量、交易成本、滑点、资金管理等现实因素。",
        codeExamples: [
          {
            language: "python",
            code: `class BacktestEngine:
    def __init__(self, initial_capital=100000):
        self.capital = initial_capital
        self.positions = {}
        self.trades = []
        self.equity_curve = []

    def run(self, data, strategy):
        for i, bar in enumerate(data):
            signal = strategy.generate_signal(data[:i+1])
            self._execute_signal(signal, bar)
            self.equity_curve.append(self._calculate_equity(bar))

    def _calculate_equity(self, bar):
        equity = self.capital
        for ticker, pos in self.positions.items():
            equity += pos['shares'] * bar['close']
        return equity

    def get_metrics(self):
        returns = pd.Series(self.equity_curve).pct_change().dropna()
        return {
            'total_return': (self.equity_curve[-1] / self.equity_curve[0]) - 1,
            'sharpe_ratio': returns.mean() / returns.std() * np.sqrt(252),
            'max_drawdown': self._max_drawdown(),
            'win_rate': self._win_rate()
        }`,
            description: "从零构建回测引擎核心框架",
          },
        ],
      },
    ],
    externalResources: [
      { title: "【3.8万播放】期货量化交易基础知识（上）", url: "https://www.bilibili.com/video/BV1ac41167Gd/", platform: "Bilibili", description: "一德期货出品，系统讲解量化回测框架与策略评估方法", free: true },
      { title: "【TradingView量化教程】Pine Script V5策略编写入门", url: "https://www.bilibili.com/video/BV1Dc411H7QG/", platform: "Bilibili", description: "8.2万播放，教你快速学会编写Pine Script指标策略", free: true },
    ],
  },
  {
    id: "risk-management",
    title: "风险管理系统",
    description: "学习风险度量、仓位管理与投资组合优化的核心方法论",
    stage: "expert",
    difficulty: 4,
    duration: "10小时",
    tags: ["风险管理", "VaR", "CVaR", "仓位管理"],
    icon: "shield-check",
    chapters: [
      {
        id: "ch1",
        title: "风险度量与 VaR 计算",
        content: "风险管理是量化交易的生命线。Value at Risk (VaR) 和 Conditional VaR 是最常用的风险度量指标。",
        codeExamples: [
          {
            language: "python",
            code: `import numpy as np

def compute_risk_metrics(returns, confidence=0.95):
    """计算核心风险指标"""
    var = np.percentile(returns, (1 - confidence) * 100)
    cvar = returns[returns <= var].mean()

    return {
        'VaR': abs(var),
        'CVaR': abs(cvar),
        'Volatility': returns.std() * np.sqrt(252),
        'Max_Drawdown': max_drawdown(returns),
        'Calmar_Ratio': returns.mean() * 252 / abs(max_drawdown(returns))
    }

def kelly_criterion(win_rate, win_loss_ratio):
    """凯利公式 - 最优仓位比例"""
    return win_rate - (1 - win_rate) / win_loss_ratio

# 使用凯利公式计算最优下注比例
optimal_fraction = kelly_criterion(0.55, 1.5)
print(f"凯利最优仓位: {optimal_fraction:.1%}")
print(f"实际使用半凯利: {optimal_fraction/2:.1%}")`,
            description: "风险指标计算与凯利公式仓位管理",
          },
        ],
      },
    ],
    externalResources: [
      { title: "【量化交易】如何使用deepseek实现期货量化交易策略", url: "https://www.bilibili.com/video/BV1UaRsY8ECL/", platform: "Bilibili", description: "6.7万播放，AI辅助量化策略开发与风控管理实操", free: true },
      { title: "Coursera - Quantitative Finance & Risk Modeling", url: "https://www.coursera.org/specializations/quantitative-finance-risk-modeling", platform: "Coursera", description: "量化金融与风险建模专项，含VaR/CVaR/蒙特卡洛实战", free: true },
    ],
  },
  {
    id: "ml-quant",
    title: "机器学习在量化中的应用",
    description: "学习机器学习算法在量化交易中的实际应用，包括特征工程与模型评估",
    stage: "expert",
    difficulty: 5,
    duration: "20小时",
    tags: ["机器学习", "随机森林", "LSTM", "特征工程"],
    icon: "brain",
    chapters: [
      {
        id: "ch1",
        title: "金融特征工程",
        content: "特征工程是量化机器学习中最重要的环节。好的特征能让简单模型胜过复杂模型。",
        codeExamples: [
          {
            language: "python",
            code: `import pandas as pd
import numpy as np

def build_features(df, windows=[5, 10, 20, 60]):
    """构建量化交易特征矩阵"""
    features = pd.DataFrame(index=df.index)

    for w in windows:
        # 收益率特征
        features[f'return_{w}d'] = df['close'].pct_change(w)
        # 波动率特征
        features[f'volatility_{w}d'] = df['close'].pct_change().rolling(w).std()
        # 动量特征
        features[f'momentum_{w}d'] = df['close'] / df['close'].shift(w) - 1
        # 成交量特征
        features[f'volume_ratio_{w}d'] = df['volume'] / df['volume'].rolling(w).mean()

    # 技术指标特征
    features['rsi_14'] = compute_rsi(df['close'], 14)
    features['macd_hist'] = compute_macd(df['close'])[2]

    # 目标变量：未来5日收益
    features['target'] = df['close'].pct_change(5).shift(-5)

    return features.dropna()`,
            description: "构建完整的量化交易特征矩阵",
          },
        ],
      },
    ],
    externalResources: [
      { title: "Coursera - Machine Learning for Trading", url: "https://www.coursera.org/specializations/machine-learning-trading", platform: "Coursera", description: "ML交易专项课程，含LSTM时序预测、强化学习、TensorFlow实战", free: true },
      { title: "【全套41门课程】量化交易金融投资课程集合", url: "https://blog.csdn.net/m0_67537062/article/details/149812367", platform: "CSDN", description: "涵盖Scikit-learn特征工程、XGBoost、深度强化学习在量化中的应用", free: true },
    ],
  },
  {
    id: "live-trading",
    title: "实盘部署与监控",
    description: "学习将量化策略从回测环境部署到实盘交易，包括风控监控与绩效跟踪",
    stage: "expert",
    difficulty: 5,
    duration: "15小时",
    tags: ["实盘交易", "API接口", "监控系统", "日志"],
    icon: "rocket",
    chapters: [
      {
        id: "ch1",
        title: "交易系统架构设计",
        content: "实盘交易系统需要考虑高可用性、低延迟和严格的风险控制。系统架构的设计直接影响策略执行的质量。",
        codeExamples: [
          {
            language: "python",
            code: `import logging
from datetime import datetime

class LiveTradingSystem:
    def __init__(self, strategy, broker, risk_manager):
        self.strategy = strategy
        self.broker = broker
        self.risk_manager = risk_manager
        self.logger = logging.getLogger('LiveTrading')

    def on_market_data(self, data):
        """市场数据回调"""
        signal = self.strategy.generate_signal(data)

        if signal != 0:
            order = self._create_order(signal, data)
            if self.risk_manager.check_order(order):
                self.broker.submit_order(order)
                self.logger.info(
                    f"[{datetime.now()}] 订单提交: "
                    f"{order.side} {order.quantity} {order.ticker} "
                    f"@ {order.price}"
                )
            else:
                self.logger.warning("风险检查未通过，订单被拒绝")`,
            description: "实盘交易系统核心架构设计",
          },
        ],
      },
    ],
    externalResources: [
      { title: "【7.9万播放】期货风清扬讲《期货交易策略》", url: "https://www.bilibili.com/video/BV1Ar4y1F71t/", platform: "Bilibili", description: "4小时47分钟完整实战课，从策略设计到实盘交易全流程", free: true },
      { title: "QuantConnect - 量化交易入门教程", url: "https://www.quantconnect.com/tutorials", platform: "QuantConnect", description: "全球最大云端量化平台官方教程，从研究到实盘完整工作流", free: true },
    ],
  },
];

export function getCoursesByStage(stage: string): Course[] {
  return courses.filter((c) => c.stage === stage);
}

export function getCourseById(id: string): Course | undefined {
  return courses.find((c) => c.id === id);
}

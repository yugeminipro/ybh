# QuantLab 技术架构文档

## 1. 架构设计

```mermaid
graph TB
    subgraph "前端应用"
        A["React 18 + TypeScript + Vite"]
        B["React Router v6 路由"]
        C["Zustand 状态管理"]
        D["Tailwind CSS 样式"]
        E["ECharts 图表"]
    end
    subgraph "页面层"
        F["首页"]
        G["学习路线图"]
        H["课程详情"]
        I["策略实验室"]
        J["资源库"]
    end
    subgraph "组件层"
        K["布局组件"]
        L["通用 UI 组件"]
        M["图表组件"]
        N["代码展示组件"]
    end
    subgraph "数据层"
        O["本地 Mock 数据"]
        P["课程内容 JSON"]
        Q["策略数据 JSON"]
    end
    A --> B
    A --> C
    A --> D
    A --> E
    B --> F
    B --> G
    B --> H
    B --> I
    B --> J
    F --> K
    F --> L
    G --> L
    H --> N
    I --> M
    I --> L
    J --> L
    P --> H
    Q --> I
    O --> G
```

## 2. 技术描述

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite (via vite-init)
- **样式方案**：Tailwind CSS v3
- **路由**：React Router DOM v6
- **状态管理**：Zustand
- **图表**：ECharts (echarts + echarts-for-react)
- **图标**：Lucide React
- **代码高亮**：Prism.js / 自定义语法高亮组件
- **初始化模板**：react-ts

## 3. 路由定义

| 路由 | 页面 | 说明 |
|------|------|------|
| `/` | 首页 | Hero、统计、功能入口、热门推荐 |
| `/roadmap` | 学习路线图 | 四阶段学习路径与课程列表 |
| `/course/:id` | 课程详情 | 教程内容、代码示例、侧边导航 |
| `/lab` | 策略实验室 | 策略选择、收益图表、风险指标 |
| `/resources` | 资源库与工具箱 | 书籍、项目、公式速查 |

## 4. 数据模型

### 4.1 课程数据

```typescript
interface Course {
  id: string;
  title: string;
  description: string;
  stage: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  difficulty: number; // 1-5
  duration: string; // e.g. "2小时"
  tags: string[];
  icon: string;
  chapters: Chapter[];
}

interface Chapter {
  id: string;
  title: string;
  content: string; // Markdown-like content
  codeExamples: CodeExample[];
}

interface CodeExample {
  language: string;
  code: string;
  description: string;
}
```

### 4.2 策略数据

```typescript
interface Strategy {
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
  equityCurve: DataPoint[];
  parameters: StrategyParam[];
}

interface DataPoint {
  date: string;
  value: number;
}

interface StrategyParam {
  name: string;
  label: string;
  min: number;
  max: number;
  default: number;
  step: number;
}
```

### 4.3 资源数据

```typescript
interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'book' | 'course' | 'project' | 'tool';
  url?: string;
  coverImage?: string;
  tags: string[];
  rating: number;
}
```

## 5. 项目结构

```
src/
├── components/          # 通用组件
│   ├── layout/          # 布局组件（Navbar, Footer, Layout）
│   ├── ui/              # UI 基础组件（Button, Card, Badge）
│   ├── charts/          # 图表组件
│   └── code-block/      # 代码展示组件
├── pages/               # 页面组件
│   ├── Home.tsx
│   ├── Roadmap.tsx
│   ├── CourseDetail.tsx
│   ├── Lab.tsx
│   └── Resources.tsx
├── data/                # Mock 数据
│   ├── courses.ts
│   ├── strategies.ts
│   └── resources.ts
├── store/               # Zustand 状态
│   └── useStore.ts
├── hooks/               # 自定义 hooks
├── utils/               # 工具函数
├── App.tsx              # 路由配置
├── main.tsx             # 入口
└── index.css            # 全局样式 + Tailwind
```

## 6. 性能预算

- 首屏加载 < 2s
- 路由切换 < 200ms
- 图表渲染 < 500ms
- 所有图片使用懒加载
- 使用 CSS 动画优先，减少 JS 动画开销

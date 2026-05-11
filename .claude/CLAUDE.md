# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 启动 & 构建

```bash
npm install        # 安装依赖
npm run dev        # 启动开发服务器 (localhost:3000, 自动打开浏览器)
npm run build      # TypeScript 类型检查 + Vite 生产构建
npm run preview    # 预览生产构建
```

## 技术栈

- **框架**: React 18 + TypeScript
- **构建**: Vite 6
- **UI 组件库**: Ant Design 5
- **日期处理**: dayjs

## 目录架构

```
src/
├── types/          # TypeScript 类型定义 (Order, FilterParams, OrderStatus)
├── mock/           # 本地 Mock 数据，替换为真实 API 时可删除
├── utils/          # 纯函数工具/配置 (状态映射等)
├── hooks/          # 自定义 Hooks (useOrderFilter, useDebounce)
├── components/     # UI 组件，每个组件一个目录
│   ├── StatusTag/  # 状态标签 (按状态渲染不同颜色 Tag)
│   ├── StatCards/  # 顶部统计卡片
│   ├── SearchBar/  # 搜索筛选栏
│   └── OrderTable/ # 核心工单表格
├── App.tsx         # 根组件，状态管理中心
└── main.tsx        # 应用入口
```

## 数据流

```
App (状态中心: filterParams 状态 + mockOrders 数据源)
 ├── StatCards      ← 接收全量 orders，内部计算统计值
 ├── SearchBar      → 通过 onChange 回调上传筛选条件
 └── OrderTable     ← 接收 useOrderFilter 过滤后的数据
```

- `App.tsx` 持有 `filterParams` 状态，是唯一的状态管理中心
- `useOrderFilter(orders, filters)` hook 封装全部筛选逻辑（工单号模糊匹配、状态精确匹配、日期范围过滤），通过 `useMemo` 避免无效重算
- 组件通过 props 接收数据，不产生副作用

## 样式方案

- 全局样式在 `App.css`（布局、响应式断点）
- 组件级样式使用同目录 CSS 文件
- 不启用 CSS Modules，使用 BEM-like 类名
- 响应式断点: 768px (sm), 992px (md)

## 约定

- 单页面应用，无路由
- 全部数据来自本地 mock（`src/mock/orders.ts`），接入真实 API 时替换数据源即可
- 新增工单状态需同步更新 `src/types/index.ts` 和 `src/utils/status.ts`
- Ant Design 主题配置在 `App.tsx` 的 `ConfigProvider` 中，主色 `#1a4a8a`

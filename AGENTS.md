# AGENTS.md

> 供 AI 编码 Agent 阅读的仓库事实与约定。通用的测试执行/Review 规范见 [docs/agent-testing.md](docs/agent-testing.md)，GitHub Pages 发布核验见 [docs/agent-release.md](docs/agent-release.md)。
> 修改本文件需同步更新相关代码描述。

## 项目概述

海底捞主题非官方点餐概念演示应用（`hdl-order-demo`）。React SPA，业务逻辑全部在浏览器内存中运行，不依赖后端 API。`server/` 仅为可选的健康检查 Express 应用，不参与核心链路。

首版点餐主流程视图状态机：`home → welcome → menu → order`。视图经 hash 路由与 URL 一一对应（`#/home`、`#/welcome`、`#/menu`、`#/order`），支持深链接与浏览器前进/后退；选用 hash 模式（非 History 模式）以兼容 Vite `base './'` 与 GitHub Pages 子路径部署。

首版主导航仅暴露桌台选择与点餐主闭环；订单履约进度、桌边服务、结账支付、演示控制台、会员排号、优惠券营销、老人模式和多语言切换不纳入主导航，相关组件与状态保留为休眠代码，避免阻断点餐流程。

## 技术栈

React 18 · TypeScript ~5.6 · Vite 6 · Tailwind CSS 3.4 · Radix UI（Dialog）· lucide-react · class-variance-authority · i18next（中/英，默认中文）· Playwright（E2E）。状态用 `useReducer` 内存态管理；ESM；路径别名 `@` → `src/`。

## 目录结构

```
src/
├── main.tsx               # 入口，挂载 React
├── App.tsx                # 根组件：useReducer + 视图路由 + 顶栏/底栏 + 购物车抽屉
├── types.ts               # AppState / AppAction / Product / CartItem / OrderItem（含休眠模块字段）
├── i18n.ts                # i18next 初始化 + zh/en 资源（语言切换入口未接入首版主导航）
├── index.css              # 基础样式、过渡、自定义 utilities（含休眠老人模式样式）
├── state/orderReducer.ts  # 订单/购物车 reducer（含休眠的履约/服务/支付 action）
├── data/menu.ts           # 菜品/分类/桌台静态演示数据
├── hooks/useElderlyMode.ts# 老人模式（休眠代码，未接入首版主导航）
├── hooks/useViewRoute.ts  # 视图 ↔ URL hash 双向同步（含深链接/非法地址纠正）
├── lib/utils.ts           # cn（类名合并）、money（¥ 格式化）、uid
├── components/            # 首版页面：HomeView/WelcomeView/MenuView/OrderView + CartPanel/TopBar；通用件在 components/ui/
│                          # 休眠组件：CheckoutView/ServiceSheet/DemoConsole（保留但未接入主导航）
└── assets/                # hotpot/broth/beef/vegetables 图片
e2e/super-spicy.spec.ts    # 超级辣风险提示 E2E 验收
e2e/view-routing.spec.ts   # 视图 URL hash 路由 E2E 验收
index.html                 # 入口，含初始化语言的内联脚本
tailwind.config.js         # 自定义色板；vite.config.ts 配 base './' 与 @ 别名
playwright.config.ts       # E2E 配置
```

> 页面级视图组件统一以 `*View.tsx` 命名，文件名与视图状态一一对应（`home`→`HomeView`、`welcome`→`WelcomeView`…）。新增首版主流程视图时同步：`ViewName` 类型、`useViewRoute` 的 `VIEWS`、对应 `*View.tsx` 组件与主导航入口。

## 样式约定

首版延续红金暖色视觉风格（`chili` 红、`amber` 金、`rice` 暖白），品牌仅使用“海底捞”文字主题和非官方概念演示说明，不使用官方 Logo、门店实拍或真实门店价格。

颜色类名直接硬编码在 JSX（如 `bg-rice-100`、`text-charcoal-900`、`border-charcoal-900/5`），不用 CSS 变量或语义 token 层，新组件沿用此模式。

`tailwind.config.js` 的自定义色板：

| 色系 | 色阶 | 用途 |
| --- | --- | --- |
| rice | 50 `#fffdf8` / 100 `#fbf5ea` / 200 `#f3e6d0` | 背景、卡片、次级面板 |
| charcoal | 500 `#5f5b55` / 700 `#34312d` / 900 `#211f1c` | 文字、深色背景 |
| chili | 50 `#fff1ef` / 100 `#ffddd8` / 500 `#e13b2b` / 600 `#c92f21` / 700 `#a9231a` | 按钮、强调、徽章 |
| amber | 100 `#fff2c7` / 400 `#f5b83f` / 500 `#e69b18` | 徽章、进度色 |

当前为单一浅色主题，Tailwind 未配置 `darkMode`，组件中没有 `dark:` 变体。全局颜色/字号变化有 250ms 过渡（`src/index.css`）。

## 编码约定

- 页面组件放 `src/components/`，通用件放 `src/components/ui/`；弹窗用封装的 `Dialog`，按钮用 CVA `Button`（default/secondary/outline/ghost），图标用 lucide-react 并靠 `currentColor` 继承。
- 样式只用 Tailwind 类名，不用 CSS Modules / styled-components。
- 新增 i18n 文案在 `src/i18n.ts` 的 zh/en 两处同步添加，按功能分组（`common.`、`menu.`、`cart.`、`order.` 等）。
- 首版主导航只包含桌台选择、点餐菜单和当前桌台订单摘要；不得新增履约、桌边服务、支付、演示控制台、会员、老人模式或语言切换入口。
- 新增 `localStorage` 持久化一律 `try/catch` 包裹，不可用时降级内存态；现有 key：`i18nextLng`、`elderly-mode`（`true`/`false`，休眠模块）。
- 需要在 React 挂载前设置 html 属性/class 时，扩展 `index.html` 的内联脚本。
- npm 源默认走 `https://registry.npmmirror.com`（见根目录与 `server/.npmrc`）。

## 验证命令

| 命令 | 作用 |
| --- | --- |
| `npm ci` / `npm install` | 安装依赖（缺 `node_modules` 时先装） |
| `npm run build` | `tsc -b && vite build`，产物到 `dist/`（入口 `dist/index.html`） |
| `npm run lint` | ESLint，零警告通过 |
| `npx tsc -b --noEmit` | 仅类型检查 |
| `npx playwright test` | E2E，webServer 自动拉起 `npm run dev` |

E2E 的执行约束（浏览器来源、报告路径、批量修复、不重跑等）与用例编写/自审规范见 [docs/agent-testing.md](docs/agent-testing.md)。

## 不要做

- 不引入额外的 UI 库或设计系统框架。
- 不使用 CSS Modules 或 styled-components。
- 不修改 `server/`（仅健康检查，无业务逻辑）。
- 不引入后端 API 调用，所有数据为前端内存态。
- 不复制或默认使用海底捞官方 Logo、门店实拍、官方宣传素材或真实门店价格。

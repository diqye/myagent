
## Bun 优先

- `bun` 代替 `node`/`npm`/`npx`/`ts-node`
- `Bun.serve()` 代替 `express`
- `bun test` 代替 `jest`/`vitest`
- `bun build` 代替 `webpack`/`vite`/`esbuild`
- `Bun.file` 代替 `node:fs` readFile/writeFile
- `bun:sqlite` 代替 `better-sqlite3`
- Bun 自动加载 `.env`，不需要 `dotenv`

## TypeScript

- Bun 内置 TS 5.9.3，`bunx tsc` 使用此版本
- 项目安装了 `typescript@5.9.3`，VSCode 须切换为工作区 TS 版本
- 已配置 Stop hook 自动执行 tsc 类型检查，无需手动运行，类型通过即通过，无需手动起服务验证。

## 技术栈

- **服务端**: `Bun.serve()` + 路由
- **前端**: React 19 + Tailwind CSS 4 + wouter（路由）
- **项目结构**: `src/index.ts`（服务入口）、`src/web/`（前端）、`src/api/`（API）
- **共享定义**: 前后端通用的类型、常量、zod schema 写入 `src/const.ts`，前端专用写入 `src/web/const.ts`，后端专用写入 `src/api/const.ts`
- **运行时校验**: TypeScript 无法验证的 any 数据（API 响应、表单输入、外部数据）必须通过 zod parse，TypeScript 只保证内部代码安全

## 代码风格

- Props 定义为类型，不解构：`function Foo(props: FooProps)` 而非 `function Foo({ bar }: FooProps)`
- 避免单行过长，及时换行
- 复杂业务采用 hook 注入模式：
  - 每个 UI 组件对应一个 hook（如 `UserList` ↔ `useUserList`）
  - 组件是纯渲染，逻辑全在 hook 中
  - hook 通过 `hook` prop 由外部注入，组件内部不自己调用 hook
  - hook 之间可组合，组件之间可组合

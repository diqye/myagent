# bun-react-tailwind-template

To install dependencies:

```bash
bun install
```

To start a development server:

```bash
bun dev
```

To run for production:

```bash
bun start
```

This project was created using `bun init` in bun v1.3.11. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.

## TypeScript 版本说明

`bunx tsc` 使用 Bun 内置的 TypeScript（当前 5.9.3），而非全局安装的版本。VSCode 默认使用内置 TS（6.x），会导致 `baseUrl` 废弃警告等不一致问题。

项目已安装 `typescript@5.9.3` 作为 devDependency，VSCode 需切换为工作区 TS 版本：

1. 打开任意 `.ts` 文件
2. `Cmd+Shift+P` → `TypeScript: Select TypeScript Version`
3. 选择工作区版本（`Workspace: 5.9.3`）

<div align="center">

# 🌌 StarryShelf · 星空书架

**以 3D 星空呈现的个人知识图谱 —— 知识如星辰，阅读即点亮**

把「学科大类 → 学科 → 星群 → 书本」的知识体系铺成一片可旋转、可缩放的星空；
每读完一本书，就有一颗星真正亮起来，久而久之，你拥有的是一片属于自己的知识星图。



## ✨ 项目简介

`StarryShelf` 是一个把「个人阅读/学习体系」可视化成 3D 星空的全栈应用。

传统书架是线性的：一排一排、一层一层。StarryShelf 换了一种隐喻——知识是一整片天空：

- **星域（Discipline）**：人文科学 · 社会科学 · 自然科学 · 应用技术科学，共 4 片天区
- **星座（Constellation）**：哲学、历史学、经济学、物理学、计算机与 AI 等 12 个学科
- **星群（Star Group）**：每个学科再细分 5～6 个研究方向，共 62 个星群
- **星星（Star）**：每本书就是星群图案中的一颗星

书本不是被"读完"就划掉，而是在星空里**点亮**——未读是暗星，在读是微光，读完则持续发亮。你的知识星空就是你读过的路。

## 🎯 核心特性

| 特性 | 说明 |
| --- | --- |
| 🌠 3D 星空场景 | 基于 `three.js` + `@react-three/fiber`，真实天文星座图案排布，支持旋转、缩放、阻尼惯性；移动端触控优化 |
| 💡 星级点亮机制 | 以单颗星（`sg:xxx`）为粒度记录状态：`not_started` / `in_progress` / `completed`，登录后云端同步 |
| 🧠 思维导图 | 每个星群可维护三级 / 四级知识节点树，纯 CSS 树状编辑，无需 Canvas |
| 🔐 账号体系 | 邮箱注册登录，密码 `bcrypt` 哈希，`jose` 签发 JWT 并写入 HttpOnly Cookie |
| 🪐 沉浸式引导 | 首次进入触发 Onboarding 弹窗，各页面配有分步式 `TourGuide` |
| 📱 全端可用 | Web + PWA（可"添加到主屏幕"）、Electron 桌面端（Windows / macOS / Linux）、局域网手机访问 |
| 🎨 无 UI 框架依赖 | Tailwind CSS 4 + 原生组件，交互层全部自研 |

## 🧱 技术栈

| 分层 | 选型 |
| --- | --- |
| 框架 | Next.js 16（App Router）+ React 19 + TypeScript 5 |
| 3D 渲染 | three.js · @react-three/fiber · @react-three/drei |
| 状态管理 | Zustand 5 |
| 样式 | Tailwind CSS 4 + PostCSS |
| 数据层 | Supabase（PostgreSQL + REST API）· Prisma 6（Schema / 种子） |
| 认证 | jose（JWT）· bcryptjs · cookie |
| 桌面端 | Electron + electron-builder |
| 质量 | ESLint 9 + eslint-config-next |

> 说明：运行时数据访问走 **Supabase REST API**（HTTPS），而非直连 PostgreSQL 5432 端口，因此在网络受限环境下也能稳定连接；Prisma 主要用于 Schema 定义与数据播种。

## 🗺️ 项目结构

```
.
├── src/
│   ├── app/
│   │   ├── (auth)/login · register/            # 登录 / 注册
│   │   ├── planet/[discipline]/[constellation]/[starGroup]/   # 星群详情
│   │   ├── mindmap/[discipline]/[constellation]/[starGroup]/  # 思维导图
│   │   ├── api/                                # auth · books · progress · lit · mindmap
│   │   ├── layout.tsx · page.tsx · globals.css
│   ├── components/
│   │   ├── three/        # R3F 星空场景、星群、辉光特效
│   │   ├── ui/           # TopBar · BottomBar · 书本浮层 · 引导层
│   │   └── starfield/    # 2D 降级星空
│   ├── lib/              # constants（学科体系）· auth · prisma · supabase
│   └── stores/           # Zustand 全局状态
├── prisma/
│   ├── schema.prisma     # User / Book / UserProgress / MindmapNode / UserStarLit
│   ├── seed.ts           # Prisma 种子脚本
│   └── seeds/*.sql       # 建表与数据 SQL（Supabase SQL Editor 直接执行）
├── public/               # 图标 · manifest.json · Service Worker
├── electron/             # 桌面端主进程
├── server.js             # 局域网启动脚本（关闭 HMR WebSocket）
├── start.bat             # Windows 一键启动（自动清理 3000 端口）
└── .trellis/ · .claude/  # Trellis 工作流与 AI 协作配置（开发辅助，可忽略）
```

## 🚀 快速开始

### 环境要求

- Node.js ≥ 20
- npm ≥ 10
- 一个 Supabase 项目（免费层即可）

### 1. 克隆并安装

```bash
git clone https://github.com/zdyzdy613/starryshelf.git
cd starryshelf
npm install          # postinstall 会自动执行 prisma generate
```

### 2. 配置环境变量

```bash
cp .env.example .env.local
```

然后填入自己的值（见下方[环境变量](#-环境变量)）。

### 3. 初始化数据库

在 Supabase 控制台打开 **SQL Editor**，按顺序执行：

```sql
-- 1) 建表（Prisma schema 对应的表结构）
--    也可在本地执行：npx prisma db push
prisma/seeds/mindmap_schema.sql
prisma/seeds/star_lit_schema.sql

-- 2) 学科体系与书目种子数据（二选一，v2 更全）
prisma/seeds/seed.sql        -- 12 本占位书
prisma/seeds/seed_v2.sql     -- 62 个星群约 120+ 本占位书
```

### 4. 启动

```bash
npm run dev          # 开发模式 → http://localhost:3000
```

**Windows 用户**也可以直接双击 `start.bat`，按提示选择 Web / Electron / 生产模式（脚本会自动清理被占用的 3000 端口、缺依赖时自动安装）。

### 5. 局域网 / 手机访问

```bash
npm run start:lan    # 通过 server.js 启动，监听所有网卡
```

手机与电脑连同一 Wi-Fi，访问 `http://<电脑局域网IP>:3000` 即可。注意 `next.config.ts` 中的 `allowedDevOrigins` 需要按需加入你自己的网卡地址，否则 `/_next/*` 资源可能返回 403。

## 🔐 环境变量

| 变量 | 必填 | 说明 |
| --- | --- | --- |
| `SUPABASE_URL` | ✅ | Supabase 项目 URL，形如 `https://<project-ref>.supabase.co` |
| `SUPABASE_ANON_KEY` | ✅ | Supabase 匿名公钥（`sb_publishable_...`），可安全暴露在客户端 |
| `JWT_SECRET` | ✅ | 登录令牌签名密钥，**生产环境务必替换为随机长字符串** |
| `DATABASE_URL` | ⬜ | 仅 Prisma 直连 / `prisma db push` 时需要；走 REST 模式可不填 |

> ⚠️ `.env` / `.env.local` 已被 `.gitignore` 排除。**请勿把真实密钥提交到仓库**；`.env.example` 只放占位模板。

## 📜 可用脚本

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 启动 Next.js 开发服务器（含 HMR） |
| `npm run build` | 生产构建 |
| `npm start` | 启动生产服务器 |
| `npm run start:lan` | 局域网模式启动（`server.js`，关闭 HMR） |
| `npm run lint` | ESLint 检查 |
| `npm run electron:dev` | Electron + Next dev 联合调试 |
| `npm run electron:build` | 构建并打包桌面端（输出至 `release/`） |
| `npm run package:all` | 全平台打包 |

## 🚀 部署

<details>
<summary><b>Electron 桌面端</b></summary>

```bash
npm run electron:build
```
产物在 `release/` 目录，`package.json` 的 `build` 字段已配置 Windows（NSIS）、macOS（DMG）、Linux（AppImage）目标。

</details>

<details>
<summary><b>Netlify</b></summary>

仓库内的 `netlify.toml` 已配置：`command = "npm run build"`，`publish = ".next"`。在 Netlify 后台导入仓库并补齐环境变量即可。

</details>

<details>
<summary><b>Vercel</b></summary>

直接导入仓库，Vercel 会自动识别 Next.js；在项目设置里补齐 `SUPABASE_URL` / `SUPABASE_ANON_KEY` / `JWT_SECRET`。

</details>

## ⚠️ 已知限制

- 书目种子数据中的 `summary` / `key_points` 目前是**占位文本**，用于跑通渲染与交互，正式使用前需自行填充。
- 依赖 Supabase 免费层：休眠、行数配额、并发连接均有上限。
- 国内网络安装依赖建议使用镜像（本机可通过本地 `.npmrc` 配置 `registry=https://registry.npmmirror.com`，该文件不入库）。
- Service Worker 采用核心页面预缓存策略，版本升级时会清理旧缓存。

## 🛣️ Roadmap

- [ ] 书架批量导入（豆瓣 / Excel / CSV）
- [ ] 阅读笔记与摘录绑定到具体星星
- [ ] 基于 `connections` 字段自动推荐"相邻知识"连边
- [ ] 多端阅读进度实时同步（Supabase Realtime）
- [ ] 补充 README 截图与在线 Demo

## 🤝 贡献

欢迎提 Issue 与 PR。提交前请确保 `npm run lint` 与 `npm run build` 通过。

## 📄 License

本项目基于 [MIT License](LICENSE) 开源，© 2026 hongma。

## 🇬🇧 English

**StarryShelf** turns your personal knowledge graph into an explorable 3D starfield: four disciplines → twelve constellations → 62 star groups → one star per book. Reading a book lights up its star, so your sky gradually becomes a map of everything you've learned.

Built with Next.js 16 · React 19 · three.js (@react-three/fiber) · Zustand · Tailwind CSS 4 · Supabase (Postgres + REST) · Prisma · Electron.

```bash
git clone https://github.com/zdyzdy613/starryshelf.git && cd starryshelf
npm install
cp .env.example .env.local   # then fill SUPABASE_URL / SUPABASE_ANON_KEY / JWT_SECRET
npm run dev                  # http://localhost:3000
```

See [quick start](#-快速开始) for database seeding. Licensed under MIT.

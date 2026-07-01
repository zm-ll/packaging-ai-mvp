# AI辅助包装升级获客系统 MVP

面向中小食品、零食工厂和外贸食品工厂的包装设计获客网站。客户提交旧包装或产品信息后，系统生成 AI 辅助诊断报告，并在后台管理线索、概念方案、图像提示词和人工审核状态。

## 技术架构

- Next.js App Router + TypeScript
- 本地开发使用 JSON 数据仓储：`data/db.json`
- AI 模块预留：`src/lib/ai.ts`
- 后台登录：`ADMIN_PASSWORD`

## 页面结构

- `/` 首页
- `/cases` 案例展示
- `/diagnosis` 免费包装诊断
- `/pricing` 服务价格
- `/contact` 联系方式
- `/admin/login` 管理员登录
- `/admin/leads` 线索列表
- `/admin/leads/[id]` 线索详情

## API 路由

- `POST /api/leads`
- `POST /api/admin/login`
- `POST /api/admin/logout`
- `GET /api/admin/leads`
- `GET /api/admin/leads/[id]`
- `PATCH /api/admin/leads/[id]`
- `POST /api/admin/leads/[id]/concepts`
- `POST /api/admin/leads/[id]/ai`
- `PATCH /api/admin/images/[id]`

## 本地运行

当前项目带有 `pnpm-lock.yaml`，推荐使用 pnpm：

```bash
pnpm install
pnpm dev
```

也可以使用 npm：

```bash
npm install
npm run dev
```

本地访问：

- 前台：`http://localhost:3000`
- 案例页：`http://localhost:3000/cases`
- 后台：`http://localhost:3000/admin/login`

本地默认后台密码：`admin123`。部署到 Vercel 时必须配置 `ADMIN_PASSWORD`。

## Vercel 环境变量

请复制 `.env.example` 中的变量，并在 Vercel 项目后台配置：

- `ADMIN_PASSWORD`：管理员后台密码，必填。
- `AUTH_SECRET`：Cookie 签名密钥，必填，建议使用长随机字符串。
- `OPENAI_API_KEY`：后续接入真实 OpenAI API 时使用，当前 MVP 可留空。
- `DATA_FILE_PATH`：可选，本地自定义 JSON 数据文件路径；Vercel 一般不配置。

说明：当前 MVP 在 Vercel 上使用临时文件存储，适合演示前台页面、后台流程和 `/cases` 等公开页面。正式获客上线需要替换为 Supabase、Vercel Postgres 或其他持久化数据库与对象存储。

## 部署到 Vercel

1. 创建 GitHub 仓库。

2. 如果当前目录还没有初始化 Git，执行：

```bash
git init
git add .
git commit -m "Initial MVP"
git branch -M main
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

3. 登录 Vercel。

4. 点击 `Add New...`，选择 `Project`。

5. 选择 `Import Git Repository`，导入刚刚推送的 GitHub 仓库。

6. Framework Preset 选择 `Next.js`。Build Command 保持默认即可，Vercel 会读取 `package.json` 的 `build` 脚本。

7. 在 Environment Variables 中配置：

```bash
ADMIN_PASSWORD=你的后台密码
AUTH_SECRET=一段长随机字符串
OPENAI_API_KEY=
```

8. 点击 `Deploy`。

9. 部署成功后访问：

```text
https://项目名.vercel.app/cases
```

# 部署说明

## GitHub 上传

当前项目已经准备好 GitHub 仓库内容，`.env` 和 `node_modules` 不会被提交。

如果你已经在 GitHub 创建了空仓库，执行：

```bash
git remote add origin https://github.com/你的用户名/你的仓库名.git
git add .
git commit -m "Initial furniture fullstack project"
git push -u origin main
```

## 方式一：GitHub Pages 部署前端

项目已添加 GitHub Actions：

```text
.github/workflows/deploy-pages.yml
```

推送到 `main` 分支后，GitHub 会自动构建 `dist/` 并部署到 GitHub Pages。

GitHub 仓库中需要开启：

```text
Settings -> Pages -> Build and deployment -> Source -> GitHub Actions
```

如果前端需要连接线上后端，在仓库中添加变量：

```text
Settings -> Secrets and variables -> Actions -> Variables
VITE_API_BASE=https://你的后端域名/api
```

注意：GitHub Pages 只能部署静态前端，不能运行 Express 后端和 MySQL。

## 方式二：Node 平台部署完整全栈

项目生产模式支持 Express 同时提供：

- React 静态页面
- `/api` 后端接口
- MySQL 数据连接

构建命令：

```bash
pnpm install --frozen-lockfile
pnpm build
```

启动命令：

```bash
pnpm start
```

生产环境变量：

```env
NODE_ENV=production
PORT=3001
MYSQL_HOST=你的 MySQL 地址
MYSQL_PORT=3306
MYSQL_USER=你的 MySQL 用户
MYSQL_PASSWORD=你的 MySQL 密码
MYSQL_DATABASE=furniture_studio
MYSQL_CONNECTION_LIMIT=10
```

可以部署到支持 Node.js 的平台，例如 Render、Railway、Fly.io、云服务器等。

项目已提供 Render 配置：

```text
render.yaml
```

在 Render 上创建服务时，连接 GitHub 仓库，并填写 MySQL 环境变量即可。

## 数据库初始化

线上 MySQL 需要先执行：

```bash
mysql -h 你的数据库地址 -u 用户名 -p < database/schema.sql
```

执行后会创建：

- `products`
- `projects`
- `inquiries`

并写入初始化示例数据。

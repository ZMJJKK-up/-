# Minimal Furniture Site

一个简约大气的家具网站全栈项目，包含 React 前台、项目管理后台、Express API 和 MySQL 数据库交接脚本。

## 启动

```bash
cp .env.example .env
pnpm install
pnpm dev
```

前端默认运行在 `http://localhost:5173`，后端 API 默认运行在 `http://localhost:3001`。

## 数据库初始化

1. 在 MySQL 中创建数据库并导入脚本：

```bash
mysql -u root -p < database/schema.sql
```

2. 修改 `.env` 中的 MySQL 账号、密码、库名。

## 功能

- 家具品牌官网首页、系列产品、工程案例与询盘表单
- 后台仪表盘、项目管理、产品管理、询盘管理
- REST API 与 MySQL 表结构完整对接

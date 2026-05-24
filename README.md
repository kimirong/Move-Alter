# 挪车通知

一个简单的挪车通知系统。当你的车辆挡住他人时，他人可以通过这个页面提交挪车请求，系统通过 WxPusher 微信推送通知你。

## 功能

- 简洁的移动端页面
- 留言 + 联系方式（可选）
- 提交后 10 秒防抖
- 微信推送通知

## 技术栈

- 前端：HTML + CSS + JavaScript
- 后端：Vercel Serverless Functions
- 通知：WxPusher

## 快速开始

```bash
# 安装依赖
npm install -g vercel

# 本地开发
vercel dev
```

访问 http://localhost:3000

## 部署

```bash
vercel deploy
```

详细部署指南请查看 [DEPLOY.md](DEPLOY.md)

## 项目结构

```
├── index.html           # 挪车通知页面
├── styles/main.css      # 样式文件
├── api/notify/index.ts  # WxPusher 通知 API
├── vercel.json          # Vercel 配置
├── .env                 # 环境变量（不提交）
├── .env.example         # 环境变量示例
└── DEPLOY.md            # 部署指南
```

## 配置

创建 `.env` 文件：

```env
WXPUSHER_APP_TOKEN=你的AppToken
WXPUSHER_USER_ID=UID_xxxxxxx
```

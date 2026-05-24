# 挪车通知系统部署指南

## 环境准备

### 1. 获取 WxPusher 凭证

1. 访问 [WxPusher 官网](https://wxpusher.zjiecode.com) 注册账号
2. 登录后创建应用，获取 `App Token`
3. 扫描公众号二维码关注，绑定微信获取 `User UID`

### 2. 配置环境变量

编辑 `.env` 文件（从 `.env.example` 复制）：

```bash
cp env.example .env
```

填入真实凭证：

```env
WXPUSHER_APP_TOKEN=你的AppToken
WXPUSHER_USER_ID=UID_xxxxxxx
```

## 本地开发

```bash
vercel dev
```

访问 http://localhost:3000

## 部署到 Vercel

### 方式一：命令行部署

```bash
vercel
```

按提示操作完成部署。

### 方式二：Git 持续部署

1. 将代码推送到 GitHub/GitLab
2. 在 [Vercel](https://vercel.com) 导入项目
3. 配置环境变量：
   - `WXPUSHER_APP_TOKEN`
   - `WXPUSHER_USER_ID`
4. 点击 Deploy

## 部署后配置

1. 部署完成后复制 URL
2. 将链接分享给需要挪车通知的人
3. 对方打开页面即可提交挪车请求
4. 你会通过 WxPusher 收到微信通知

## 常见问题

### Q: 没有收到微信通知？
- 确认 WxPusher App Token 和 User UID 正确
- 确认已下载 WxPusher App 并登录
- 确认已在 App 中绑定微信

### Q: API 返回 500 错误？
- 检查 `.env` 文件是否正确配置
- 检查 Vercel 环境变量是否设置

### Q: 样式没有加载？
- 确认 `styles/main.css` 文件存在
- 检查 `index.html` 中的 CSS 路径引用

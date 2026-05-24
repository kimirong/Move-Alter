# 挪车通知系统实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个移动端友好的挪车通知页面，用户提交请求后通过 WxPusher 微信推送通知车主。

**Architecture:** 前端单页 HTML + CSS + JS，通过 Vercel Serverless API Route 调用 WxPusher API 发送微信通知。

**Tech Stack:** HTML, CSS, JavaScript, Vercel Serverless Functions, WxPusher API

---

## 文件结构

```
/
├── index.html          # 挪车通知页面（主入口）
├── styles/
│   └── main.css        # 样式文件
├── api/
│   └── notify/
│       └── index.ts    # Serverless API
├── .env.local          # 本地环境变量
└── package.json        # 项目配置
```

---

## 实现任务

### Task 1: 项目初始化

**Files:**
- Create: `package.json`
- Create: `.env.local`

- [ ] **Step 1: 创建 package.json**

```json
{
  "name": "move-alter",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "vercel dev"
  }
}
```

- [ ] **Step 2: 创建 .env.local**

```bash
WXPUSHER_APP_TOKEN=your_app_token_here
WXPUSHER_USER_ID=your_user_id_here
```

- [ ] **Step 3: 提交**

```bash
git init
git add package.json .env.local
git commit -m "chore: initialize project"
```

---

### Task 2: 样式文件

**Files:**
- Create: `styles/main.css`

- [ ] **Step 1: 编写样式文件**

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background-color: #f5f5f5;
  color: #333;
  line-height: 1.6;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  padding: 20px;
}

.container {
  width: 100%;
  max-width: 480px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.header {
  background: #4a90d9;
  color: #fff;
  padding: 24px 20px;
  text-align: center;
}

.header h1 {
  font-size: 20px;
  font-weight: 600;
}

.header .icon {
  font-size: 32px;
  margin-bottom: 8px;
}

.content {
  padding: 24px 20px;
}

.description {
  color: #666;
  font-size: 14px;
  margin-bottom: 20px;
  text-align: center;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  font-size: 14px;
  color: #666;
  margin-bottom: 6px;
}

.form-group textarea,
.form-group input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.2s;
}

.form-group textarea {
  min-height: 100px;
  resize: vertical;
  font-family: inherit;
}

.form-group textarea:focus,
.form-group input:focus {
  outline: none;
  border-color: #4a90d9;
}

.form-group textarea::placeholder,
.form-group input::placeholder {
  color: #aaa;
}

.submit-btn {
  width: 100%;
  padding: 14px;
  background: #4a90d9;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.submit-btn:hover {
  background: #3a7bc8;
}

.submit-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.footer {
  padding: 16px 20px;
  text-align: center;
  color: #999;
  font-size: 12px;
  border-top: 1px solid #eee;
}

.success-message,
.error-message {
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 16px;
  text-align: center;
  font-size: 14px;
}

.success-message {
  background: #e8f5e9;
  color: #2e7d32;
}

.error-message {
  background: #ffebee;
  color: #c62828;
}

.hidden {
  display: none;
}
```

- [ ] **Step 2: 提交**

```bash
git add styles/main.css
git commit -m "style: add main styles"
```

---

### Task 3: HTML 页面

**Files:**
- Create: `index.html`

- [ ] **Step 1: 编写 index.html**

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>挪车通知</title>
  <link rel="stylesheet" href="styles/main.css">
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="icon">🚗</div>
      <h1>挪车通知</h1>
    </div>

    <div class="content">
      <p class="description">您好，您的车需要挪动。<br>请点击下方链接留言</p>

      <div id="successMessage" class="success-message hidden">
        ✓ 已通知车主，感谢您的留言
      </div>

      <div id="errorMessage" class="error-message hidden">
        ✗ 通知发送失败，请稍后重试
      </div>

      <form id="notifyForm">
        <div class="form-group">
          <label for="message">留言（可选）</label>
          <textarea
            id="message"
            name="message"
            placeholder="您好，您的车挡住了我，麻烦挪一下"
          ></textarea>
        </div>

        <div class="form-group">
          <label for="contact">联系方式（可选）</label>
          <input
            type="text"
            id="contact"
            name="contact"
            placeholder="请留下您的联系方式（手机号/微信）"
          >
        </div>

        <button type="submit" class="submit-btn" id="submitBtn">
          提交通知
        </button>
      </form>
    </div>

    <div class="footer">
      © 2026 挪车通知
    </div>
  </div>

  <script>
    const form = document.getElementById('notifyForm');
    const submitBtn = document.getElementById('submitBtn');
    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const message = document.getElementById('message').value.trim();
      const contact = document.getElementById('contact').value.trim();

      submitBtn.disabled = true;
      submitBtn.textContent = '提交中...';
      successMessage.classList.add('hidden');
      errorMessage.classList.add('hidden');

      try {
        const response = await fetch('/api/notify', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ message, contact }),
        });

        const data = await response.json();

        if (data.success) {
          successMessage.classList.remove('hidden');
          form.reset();
          setTimeout(() => {
            successMessage.classList.add('hidden');
          }, 3000);
        } else {
          errorMessage.classList.remove('hidden');
        }
      } catch (err) {
        errorMessage.classList.remove('hidden');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = '提交通知';
      }
    });
  </script>
</body>
</html>
```

- [ ] **Step 2: 提交**

```bash
git add index.html
git commit -m "feat: add move notification page"
```

---

### Task 4: Vercel Serverless API

**Files:**
- Create: `api/notify/index.ts`

- [ ] **Step 1: 编写 API**

```typescript
import type { VercelRequest, VercelResponse } from '@vercel/node';

interface NotifyRequest {
  message?: string;
  contact?: string;
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { message, contact } = req.body as NotifyRequest;

  const appToken = process.env.WXPUSHER_APP_TOKEN;
  const userId = process.env.WXPUSHER_USER_ID;

  if (!appToken || !userId) {
    console.error('Missing WxPusher environment variables');
    return res.status(500).json({
      success: false,
      message: '服务器配置错误'
    });
  }

  const now = new Date();
  const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const content = `【挪车通知】
🔔 有新的挪车请求

📝 留言：${message || '（无）'}
📞 联系方式：${contact || '（无）'}

⏰ 时间：${timeStr}`;

  try {
    const wxPusherResponse = await fetch('https://wxpusher.zjiecode.com/api/send/message', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        appToken,
        uids: [userId],
        content,
      }),
    });

    const result = await wxPusherResponse.json();

    if (result.code === 1000) {
      return res.status(200).json({
        success: true,
        message: '已通知车主',
      });
    } else {
      console.error('WxPusher error:', result);
      return res.status(500).json({
        success: false,
        message: '通知发送失败',
      });
    }
  } catch (error) {
    console.error('Request error:', error);
    return res.status(500).json({
      success: false,
      message: '通知发送失败，请稍后重试',
    });
  }
}
```

- [ ] **Step 2: 提交**

```bash
git add api/notify/index.ts
git commit -m "feat: add WxPusher notification API"
```

---

### Task 5: vercel.json 配置

**Files:**
- Create: `vercel.json`

- [ ] **Step 1: 创建 vercel.json**

```json
{
  "version": 2,
  "builds": [
    {
      "src": "api/**/*.ts",
      "use": "@vercel/node"
    },
    {
      "src": "**/*.html",
      "use": "static"
    },
    {
      "src": "styles/**/*.css",
      "use": "static"
    }
  ],
  "routes": [
    {
      "src": "/api/notify",
      "dest": "/api/notify/index.ts"
    },
    {
      "src": "/styles/(.*)",
      "dest": "/styles/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

- [ ] **Step 2: 提交**

```bash
git add vercel.json
git commit -m "chore: add vercel configuration"
```

---

### Task 6: 本地测试

**Files:**
- Modify: `.env.local`

- [ ] **Step 1: 安装 Vercel CLI 并启动本地服务**

```bash
npm install -g vercel
vercel dev
```

- [ ] **Step 2: 测试页面访问**

打开浏览器访问 http://localhost:3000

- [ ] **Step 3: 提交**

```bash
git add .
git commit -m "chore: local development setup"
```

---

## 实施检查清单

- [ ] Task 1: 项目初始化
- [ ] Task 2: 样式文件
- [ ] Task 3: HTML 页面
- [ ] Task 4: Serverless API
- [ ] Task 5: Vercel 配置
- [ ] Task 6: 本地测试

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
      return res.status(200).json({
        success: false,
        message: '通知发送失败: ' + JSON.stringify(result)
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

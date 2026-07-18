import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Log requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Divination API relay endpoint
app.post('/api/divine', async (req, res) => {
  const { messages, aiType, rootAiType, chatInfo } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid request: messages array is required'
    });
  }

  const apiKey = process.env.SHANGHAITECH_API_KEY;
  const apiUrl = process.env.SHANGHAITECH_API_URL || 'https://genaiapi.shanghaitech.edu.cn/api/v1/start';

  if (!apiKey) {
    return res.status(500).json({
      success: false,
      error: 'Backend Configuration Error: SHANGHAITECH_API_KEY is not set in .env file.'
    });
  }

  // Construct the native payload format for ShanghaiTech GenAI API
  const nativePayload = {
    chatInfo: chatInfo || messages[messages.length - 1]?.content || '',
    messages: messages,
    type: '3',
    stream: false,
    aiType: aiType || 'deepseek-chat',
    aiSecType: '1',
    promptTokens: 0,
    rootAiType: rootAiType || 'xinference'
  };

  console.log(`[Proxy] Forwarding request to ShanghaiTech GenAI API...`);
  console.log(`[Proxy] URL: ${apiUrl}`);
  
  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Access-Token': apiKey,
        'api-key': apiKey,
        'X-API-Key': apiKey,
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify(nativePayload)
    });

    console.log(`[Proxy] ShanghaiTech Response Status: ${response.status}`);

    if (response.status === 403) {
      return res.status(403).json({
        success: false,
        error: '403 Forbidden: 统一身份鉴权失败或无接口访问权限。请确保你已在学校 eGate 平台上提交“AI大模型API”流程申请并获得审批，且 API 密钥填写无误。'
      });
    }

    if (!response.ok) {
      const errText = await response.text();
      return res.status(response.status).json({
        success: false,
        error: `School API Error (HTTP ${response.status}): ${errText || '接口调用异常'}`
      });
    }

    const data = await response.json();
    console.log(`[Proxy] ShanghaiTech Response Data: ${JSON.stringify(data).substring(0, 150)}...`);

    // Check for school API application-level failures (e.g. wrong key returns 200 with success: false)
    if (data.success === false) {
      return res.status(400).json({
        success: false,
        error: `学校接口鉴权失败: ${data.message || '错误的 API Key，请检查配置。'}`
      });
    }

    // Extract text content from ShanghaiTech GenAI response format
    let contentText = '';
    if (data.choices && data.choices[0]) {
      const choice = data.choices[0];
      if (choice.message && choice.message.content) {
        contentText = choice.message.content;
      } else if (choice.delta && choice.delta.content) {
        contentText = choice.delta.content;
      }
    } else if (data.result) {
      contentText = data.result; // fallback
    }

    if (!contentText && data.choices?.[0]) {
      contentText = JSON.stringify(data.choices[0]);
    }

    if (!contentText) {
      return res.status(502).json({
        success: false,
        error: '502 Bad Gateway: 接口响应格式异常，未获取到有效解读文本。',
        raw: data
      });
    }

    res.json({
      success: true,
      content: contentText
    });

  } catch (error) {
    console.error('[Proxy Error] Relay fetch error:', error);
    res.status(500).json({
      success: false,
      error: `Internal Server Error during AI forwarding: ${error.message}`
    });
  }
});

// Start Express server
app.listen(port, () => {
  console.log(`===================================================`);
  console.log(`Tarot AI Backend Relay Service is running`);
  console.log(`Local URL: http://localhost:${port}`);
  console.log(`API Key configured: ${process.env.SHANGHAITECH_API_KEY ? 'Yes' : 'No'}`);
  console.log(`===================================================`);
});

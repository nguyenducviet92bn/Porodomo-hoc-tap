import { extractTasksWithGemini } from '../../lib/extract-tasks.mjs';

const JSON_HEADERS = { 'Content-Type': 'application/json; charset=utf-8' };

export async function handler(event) {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, body: '' };
  }
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: JSON_HEADERS,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  let body;
  try {
    const raw = event.isBase64Encoded
      ? Buffer.from(event.body || '', 'base64').toString('utf8')
      : (event.body || '{}');
    body = JSON.parse(raw);
  } catch {
    return {
      statusCode: 400,
      headers: JSON_HEADERS,
      body: JSON.stringify({ error: 'Dữ liệu gửi lên chưa hợp lệ.' }),
    };
  }

  try {
    const result = await extractTasksWithGemini(body);
    return {
      statusCode: result.status,
      headers: JSON_HEADERS,
      body: JSON.stringify(result.body),
    };
  } catch (error) {
    console.error('[netlify extract-tasks] unexpected error:', error);
    return {
      statusCode: 500,
      headers: JSON_HEADERS,
      body: JSON.stringify({ error: `Lỗi hàm máy chủ: ${error?.message || 'Không xác định'}` }),
    };
  }
}

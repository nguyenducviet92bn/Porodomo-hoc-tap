import { extractTasksWithGemini } from '../../lib/extract-tasks.mjs';

export default async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Dữ liệu gửi lên chưa hợp lệ.' }, { status: 400 });
  }

  const result = await extractTasksWithGemini(body);
  return Response.json(result.body, { status: result.status });
};

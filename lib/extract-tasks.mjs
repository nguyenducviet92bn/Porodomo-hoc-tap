import { GoogleGenAI } from '@google/genai';

const GEMINI_MODEL = 'gemini-3.5-flash-lite';

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function parseImageDataUrl(dataUrl) {
  if (typeof dataUrl !== 'string' || !dataUrl) return null;
  const match = dataUrl.match(/^data:(image\/(?:jpeg|jpg|png|webp|gif));base64,([A-Za-z0-9+/=]+)$/i);
  if (!match) return null;
  const mimeType = match[1].toLowerCase() === 'image/jpg' ? 'image/jpeg' : match[1].toLowerCase();
  return { mime_type: mimeType, data: match[2] };
}

function isValidIsoDate(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() + 1 === m && date.getDate() === d;
}

function sanitizeExtractedTasks(rawTasks) {
  if (!Array.isArray(rawTasks)) return [];
  const validTypes = new Set(['homework', 'prepare', 'review', 'activity']);
  return rawTasks
    .map((item) => {
      if (!item || typeof item !== 'object') return null;
      const title = String(item.title || '').trim().slice(0, 120);
      if (!title) return null;
      const subject = String(item.subject || '').trim().slice(0, 50);
      const type = validTypes.has(item.type) ? item.type : 'homework';
      const required = item.required !== false;
      const due = isValidIsoDate(String(item.due || '').trim()) ? String(item.due).trim() : '';
      const materials = String(item.materials || '').trim().slice(0, 240);
      const note = String(item.note || '').trim().slice(0, 300);
      return { title, subject, type, required, due, materials, note };
    })
    .filter(Boolean)
    .slice(0, 30);
}

async function callGeminiWithRetry(fn, maxAttempts = 2) {
  let lastError;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      const status = Number(error?.status || error?.statusCode || 0);
      const retryable = status === 429 || (status >= 500 && status < 600);
      if (!retryable || attempt === maxAttempts) throw error;
      await new Promise((resolve) => setTimeout(resolve, 250 * attempt));
    }
  }
  throw lastError;
}

const EXTRACT_TASKS_SCHEMA = {
  type: 'object',
  properties: {
    tasks: {
      type: 'array',
      description: 'Danh sách từng bài tập hoặc nhiệm vụ học tập tách ra từ nội dung/ảnh.',
      items: {
        type: 'object',
        properties: {
          title: {
            type: 'string',
            description: 'Tên bài ngắn gọn, rõ ràng cho học sinh lớp 4 (giữ số trang, số phiếu, tên bài).'
          },
          subject: {
            type: 'string',
            description: 'Tên môn học chuẩn tiếng Việt như Toán, Tiếng Việt, Tiếng Anh, Tự nhiên và Xã hội, Khoa học, Lịch sử và Địa lý, Đạo đức, Mỹ thuật, Âm nhạc, Tin học. Nếu không rõ để chuỗi rỗng.'
          },
          type: {
            type: 'string',
            enum: ['homework', 'prepare', 'review', 'activity'],
            description: 'homework: làm phiếu/bài tập/viết vở; review: học thuộc/ôn tập/ôn từ; prepare: chuẩn bị đồ/sách vở; activity: thực hành nói/đọc/quay video/hoạt động.'
          },
          required: {
            type: 'boolean',
            description: 'false nếu nằm dưới mục Khuyến khích / Tự chọn / Làm thêm / Không bắt buộc; true nếu là bài bắt buộc.'
          },
          due: {
            type: 'string',
            description: 'Ngày cần xong định dạng YYYY-MM-DD nếu nội dung có nêu rõ hạn nộp (so với ngày hôm nay); nếu không nêu rõ thì để chuỗi rỗng "".'
          },
          materials: {
            type: 'string',
            description: 'Đồ dùng, phiếu hoặc sách vở cụ thể được nhắc tới (cách nhau bằng dấu phẩy), nếu không có để chuỗi rỗng "".'
          },
          note: {
            type: 'string',
            description: 'Dặn dò thêm ngắn gọn (nếu có), tối đa 1 câu, nếu không có để chuỗi rỗng "".'
          }
        },
        required: ['title', 'subject', 'type', 'required']
      }
    }
  },
  required: ['tasks']
};

export async function extractTasksWithGemini(body) {
  const ai = getGeminiClient();
  if (!ai) {
    return {
      status: 503,
      body: {
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Hãy kiểm tra phần Settings > Secrets (hoặc Environment variables trên Netlify) hoặc dùng nút tách dòng thủ công.'
      }
    };
  }

  const text = typeof body?.text === 'string' ? body.text.trim().slice(0, 12000) : '';
  const sourceTitle = typeof body?.sourceTitle === 'string' ? body.sourceTitle.trim().slice(0, 100) : '';
  const today = isValidIsoDate(body?.today) ? body.today : new Date().toISOString().slice(0, 10);
  const rawImages = Array.isArray(body?.imageDataUrls)
    ? body.imageDataUrls.filter((item) => typeof item === 'string' && item.trim())
    : (typeof body?.imageDataUrl === 'string' && body.imageDataUrl.trim() ? [body.imageDataUrl] : []);

  if (rawImages.length > 6) {
    return { status: 400, body: { error: 'Tối đa 6 ảnh mỗi lần để AI đọc nhanh và chính xác nhé.' } };
  }

  const imageBlocks = [];
  for (const dataUrl of rawImages) {
    const parsed = parseImageDataUrl(dataUrl);
    if (!parsed) {
      return { status: 400, body: { error: 'Định dạng ảnh chưa hợp lệ. Con thử chọn ảnh JPG hoặc PNG nhé.' } };
    }
    imageBlocks.push(parsed);
  }

  if (!text && !imageBlocks.length) {
    return { status: 400, body: { error: 'Cần có nội dung chữ hoặc ảnh bài tập để AI đọc.' } };
  }

  const inputBlocks = imageBlocks.map((img) => ({
    type: 'image',
    mime_type: img.mime_type,
    data: img.data,
  }));
  inputBlocks.push({
    type: 'text',
    text: [
      `Ngày hôm nay: ${today}.`,
      sourceTitle ? `Nguồn giao bài: ${sourceTitle}.` : '',
      text
        ? `Nội dung chữ / tin nhắn kèm theo:\n${text}`
        : (imageBlocks.length > 1
          ? `Hãy đọc kỹ toàn bộ bài tập trong tất cả ${imageBlocks.length} ảnh đính kèm và tách đầy đủ các bài từ mọi ảnh.`
          : 'Hãy đọc kỹ toàn bộ bài tập trong ảnh đính kèm.')
    ].filter(Boolean).join('\n'),
  });

  const systemInstruction = [
    'Bạn là trợ lý học tập thân thiện cho học sinh lớp 4 tại Việt Nam.',
    'Nhiệm vụ: Đọc bảng/phiếu bài tập (worksheet), tin nhắn Zalo/Facebook hoặc ảnh chụp và tách thành danh sách từng bài tập riêng lẻ.',
    'Quy tắc tách bài:',
    '1. Bỏ qua tiêu đề bảng, lời chào phụ huynh, cột STT, ghi chú trang trí.',
    '2. Tách từng đầu việc cụ thể thành 1 mục trong mảng tasks. Giữ nguyên thông tin quan trọng như số phiếu, số trang, tên bài thơ/bài học.',
    '3. Chuẩn hóa tên môn học tiếng Việt: "TV" -> "Tiếng Việt", "TA" -> "Tiếng Anh", "TNXH" -> "Tự nhiên và Xã hội", "LS&ĐL" -> "Lịch sử và Địa lý". Nếu bài nằm trong phần nói/viết tiếng Anh (hoặc nguồn học thêm tiếng Anh), gán môn "Tiếng Anh".',
    '4. Nếu bài nằm dưới mục "Khuyến khích", "Tự chọn", "Làm thêm", "Nếu có thời gian", đặt required = false. Ngược lại đặt required = true.',
    '5. Chọn đúng type: "review" (học thuộc, ôn tập, ôn từ mới), "prepare" (chuẩn bị đồ, mang theo), "activity" (thực hành nói, quay video, đọc truyện, gửi nhóm Facebook/Zalo), "homework" (làm phiếu, làm bài tập, viết vở).',
    '6. Chỉ điền "due" (YYYY-MM-DD) khi nội dung có nhắc thời hạn rõ ràng; nếu không thấy hạn nộp thì để chuỗi rỗng "".',
    '7. Trả về JSON đúng schema, không bịa thêm bài không có trong nội dung.'
  ].join('\n');

  try {
    const interaction = await callGeminiWithRetry(() =>
      ai.interactions.create({
        model: GEMINI_MODEL,
        system_instruction: systemInstruction,
        input: inputBlocks,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: EXTRACT_TASKS_SCHEMA,
        },
        generation_config: {
          thinking_level: 'minimal',
        },
        store: false,
      })
    );

    const rawText = interaction?.output_text?.trim() || '{}';
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return {
        status: 502,
        body: { error: 'AI trả về dữ liệu chưa đúng định dạng. Con thử bấm đọc lại hoặc dùng tách dòng thủ công nhé.' }
      };
    }

    const tasks = sanitizeExtractedTasks(parsed?.tasks);
    return { status: 200, body: { tasks, model: GEMINI_MODEL } };
  } catch (error) {
    const status = Number(error?.status || error?.statusCode || 0);
    const msg = String(error?.message || '');
    console.error('[extract-tasks] Gemini API error:', status, msg);

    if (status === 400 || status === 403 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(msg)) {
      return {
        status: 403,
        body: {
          error: 'GEMINI_API_KEY chưa hợp lệ hoặc chưa được cấp quyền. Hãy kiểm tra lại biến môi trường GEMINI_API_KEY.'
        }
      };
    }
    if (status === 429 || /RESOURCE_EXHAUSTED/i.test(msg)) {
      return {
        status: 429,
        body: {
          error: 'AI đang quá tải hoặc tạm hết lượt. Con đợi một lát rồi thử lại nhé.'
        }
      };
    }
    const shortDetail = [status ? `HTTP ${status}` : '', msg.slice(0, 100)].filter(Boolean).join(': ');
    return {
      status: 502,
      body: {
        error: `Chưa kết nối được tới model AI${shortDetail ? ` (${shortDetail})` : ''}. Con thử lại hoặc dùng nút tách dòng thủ công nhé.`
      }
    };
  }
}

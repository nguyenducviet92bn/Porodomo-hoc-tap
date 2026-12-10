/* Porodomo — bài học lưu trên thiết bị; Gmail chỉ kết nối khi bố mẹ chọn. */
const STORAGE_KEY = 'porodomo-stempetition-v1';
const LEGACY_STORAGE_KEY = 'toi-nay-stempetition-v1';
const FOCUS_MS = 25 * 60 * 1000;
const BREAK_MS = 5 * 60 * 1000;
const GOAL_MS = 90 * 60 * 1000;
const GMAIL_SCOPE = 'https://www.googleapis.com/auth/gmail.send https://www.googleapis.com/auth/userinfo.email';
const OUTFITS = { plain: ['Cà chua nguyên bản', '🍅'], hat: ['Mũ học giỏi', '🎓'], scarf: ['Khăn vui vẻ', '🧣'], glasses: ['Kính thông thái', '👓'], crown: ['Vương miện vàng', '👑'] };
const BOOKS = [
  { id: 'honest', title: 'Chiếc bút màu xanh', trait: 'Trung thực', icon: '🖍️', color: 'peach', description: 'Dám nói thật khi mình mắc lỗi.', pages: [
    'Trong giờ vẽ, Minh mượn chiếc bút màu xanh của Hà. Minh sơ ý làm gãy ngòi bút. Cậu định lặng lẽ đặt bút lại hộp, vì sợ Hà giận.',
    'Nhưng khi nhìn Hà loay hoay tìm bút để tô bầu trời, Minh bước tới: “Tớ xin lỗi. Tớ làm gãy bút của cậu. Tớ sẽ cùng cậu gọt lại nhé.” Hà hơi buồn, rồi gật đầu.',
    'Hai bạn cùng gọt bút và hoàn thành bức tranh. Minh hiểu rằng nói thật có thể khó lúc đầu, nhưng giúp bạn bè tin nhau hơn.'
  ], question: 'Nếu là Minh, con sẽ nói với Hà như thế nào?' },
  { id: 'kind', title: 'Một chỗ dưới mái hiên', trait: 'Tử tế', icon: '☔', color: 'blue', description: 'Giúp bạn bằng một việc nhỏ.', pages: [
    'Tan học, trời bỗng mưa. An có áo mưa, còn bạn Lan đứng nép dưới mái hiên. Lan lo vì bà đang đợi ở cổng trường.',
    'An không thể cho Lan chiếc áo mưa duy nhất của mình. An rủ Lan đứng cạnh, rồi nhờ cô bảo vệ gọi giúp bà của Lan vào chỗ khô ráo. Hai bạn cùng chờ và kể chuyện vui.',
    'Khi bà tới, Lan mỉm cười: “Cảm ơn cậu đã ở cùng tớ.” An nhận ra sự tử tế đôi khi chỉ là để ý và không để ai phải chờ một mình.'
  ], question: 'Con có thể làm việc nhỏ nào để giúp một người đang cần?' },
  { id: 'patient', title: 'Mười lần gấp máy bay', trait: 'Kiên trì', icon: '✈️', color: 'mint', description: 'Thử lại và đổi cách khi chưa thành công.', pages: [
    'Bình muốn gấp một chiếc máy bay giấy bay qua sân. Chiếc đầu tiên lao xuống đất. Chiếc thứ hai quay vòng. Đến chiếc thứ năm, Bình thở dài: “Chắc tớ không làm được.”',
    'Chị của Bình hỏi: “Mỗi lần thử, em học được điều gì?” Bình xem lại nếp gấp, làm hai cánh bằng nhau rồi thử thả nhẹ hơn. Chiếc thứ sáu bay xa hơn một chút.',
    'Đến chiếc thứ mười, máy bay bay qua vạch Bình đặt ra. Bình vui vì đã biết quan sát, sửa cách làm và nghỉ một lát khi mệt. Kiên trì không có nghĩa là phải làm mãi một cách.'
  ], question: 'Khi một bài khó, con có thể thử cách nào khác?' },
  { id: 'responsible', title: 'Tấm bảng của nhóm Bốn', trait: 'Trách nhiệm', icon: '🧩', color: 'lavender', description: 'Nhớ phần việc của mình và báo cho nhóm.', pages: [
    'Nhóm Bốn chuẩn bị bảng giới thiệu cây xanh. Vy nhận vẽ hình, Nam viết chữ, Huy tìm thông tin, còn Mai mang giấy A3. Tối trước ngày nộp, Mai mới nhớ giấy vẫn ở hiệu sách.',
    'Mai nhắn ngay cho nhóm: “Tớ quên mua giấy. Sáng mai tớ sẽ đến sớm và mang giấy. Nếu không kịp, nhóm mình dùng tờ dự phòng nhé.” Cả nhóm cùng chọn cách dự phòng.',
    'Sáng hôm sau, Mai mang giấy đến đúng giờ. Các bạn hoàn thành tấm bảng. Mai học được rằng nhận trách nhiệm là nhớ việc của mình, và báo sớm khi có khó khăn để mọi người cùng giải quyết.'
  ], question: 'Khi con lỡ quên một việc của nhóm, con sẽ làm gì trước?' },
  { id: 'positive', title: 'Ngày mưa vẫn có cầu vồng', trait: 'Suy nghĩ tích cực', icon: '🌈', color: 'sunny', description: 'Nhận ra điều chưa tốt và tìm một bước nhỏ để thử tiếp.', pages: [
    'Sáng thứ Bảy, Linh mang bức tranh tới cuộc thi của lớp. Khi nhận kết quả, Linh không có giải. Bạn buồn và chỉ muốn cất bức tranh thật sâu trong cặp.',
    'Mẹ ngồi cạnh Linh: “Buồn vì đã cố gắng mà chưa đạt giải là điều bình thường. Con thích nhất phần nào trong tranh?” Linh chỉ vào những đám mây mình đã tô rất đẹp. Rồi bạn hỏi cô giáo cách vẽ người cho cân đối hơn.',
    'Chiều đó, Linh thử vẽ thêm một nhân vật nhỏ. Bạn vẫn tiếc cuộc thi, nhưng thấy mình học được một cách mới. Linh hiểu rằng suy nghĩ tích cực là nhìn thấy điều mình làm được và chọn bước tiếp theo, ngay cả khi hôm nay chưa như ý.'
  ], question: 'Khi một việc chưa như con mong muốn, con đã làm được điều gì và muốn thử bước nhỏ nào tiếp theo?' }
];
const SOURCES = [
  ['sheet', 'Worksheet bài tập về nhà'],
  ['zaloClass', 'Tin nhắn Zalo 4A2'],
  ['facebook', 'Facebook'],
  ['oral', 'Bài tập cô dặn miệng'],
  ['extraMath', 'Học thêm môn Toán'],
  ['extraLiterature', 'Học thêm môn Văn'],
  ['extraEnglish', 'Học thêm tiếng Anh'],
  ['book', 'Sách, vở đã ghi trước đây'],
  ['zaloExtra', 'Zalo học thêm (dữ liệu cũ)'],
  ['english', 'Bản tin tiếng Anh (dữ liệu cũ)'],
  ['other', 'Nguồn khác']
];
const CHECK_SOURCES = SOURCES.filter(([id]) => ['sheet', 'zaloClass', 'facebook', 'oral', 'extraMath', 'extraLiterature', 'extraEnglish'].includes(id));
const SOURCE_GROUPS = [
  { id: 'sheet', title: 'Worksheet bài tập về nhà', icon: '📝', iconClass: 'icon-worksheet', section: 'class', sources: ['sheet'], addSource: 'sheet' },
  { id: 'zaloClass', title: 'Tin nhắn Zalo 4A2', icon: 'Z', iconClass: 'icon-zalo', section: 'class', sources: ['zaloClass'], addSource: 'zaloClass' },
  { id: 'facebook', title: 'Facebook', icon: 'f', iconClass: 'icon-facebook', section: 'class', sources: ['facebook'], addSource: 'facebook' },
  { id: 'oral', title: 'Cô dặn miệng', icon: '🗣️', iconClass: 'icon-oral', section: 'class', sources: ['oral'], addSource: 'oral' },
  { id: 'extraMath', title: 'Học thêm môn Toán', icon: '🧮', iconClass: 'icon-math', section: 'extra', sources: ['extraMath'], addSource: 'extraMath' },
  { id: 'extraLiterature', title: 'Học thêm môn Văn', icon: '📖', iconClass: 'icon-literature', section: 'extra', sources: ['extraLiterature'], addSource: 'extraLiterature' },
  { id: 'extraEnglish', title: 'Học thêm tiếng Anh', icon: '🔤', iconClass: 'icon-english', section: 'extra', sources: ['extraEnglish', 'zaloExtra', 'english'], addSource: 'extraEnglish' }
];
const PREP_BASICS = [
  ['water', 'Nước uống đã ở gần bàn'],
  ['toilet', 'Đã đi vệ sinh hoặc không cần'],
  ['pen', 'Bút đã sẵn sàng'],
  ['ruler', 'Thước đã sẵn sàng'],
  ['eraser', 'Tẩy đã sẵn sàng']
];
const TYPE_LABELS = { homework: 'Bài cần nộp', prepare: 'Chuẩn bị', review: 'Ôn tập', activity: 'Hoạt động' };
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const sourceName = (key) => SOURCES.find(([id]) => id === key)?.[1] || 'Nguồn khác';
const taskImage = (task) => task.evidenceImage || state.tasks.find((item) => item.id === task.imageTaskId)?.evidenceImage || null;
const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const localDay = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const completedDay = (task) => task.completedOn || (task.completedAt ? localDay(new Date(task.completedAt)) : null);
const addDays = (dateString, days) => { const [y, m, d] = dateString.split('-').map(Number); const date = new Date(y, m - 1, d + days); return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`; };
const dateLabel = (dateString) => { if (!dateString) return 'Chưa rõ hạn'; const [y, m, d] = dateString.split('-').map(Number); return `${d}/${m}/${y}`; };
const validDate = (s) => { if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false; const [y, m, d] = s.split('-').map(Number); const date = new Date(y, m - 1, d); return date.getFullYear() === y && date.getMonth() + 1 === m && date.getDate() === d; };
const validUrl = (s) => { if (!s) return true; try { return ['http:', 'https:'].includes(new URL(s).protocol); } catch { return false; } };

function freshState() { return { tasks: [], daily: { date: todayISO(), sources: [], sourceStatus: {}, materials: [], prepBasics: [], effort: '', studyStartedAt: null, finishedAt: null }, rewards: { days: [], coins: 0, outfit: 'plain', items: [], claimed: [] }, libraryRead: [], rewardRules: '', musicEnabled: true, musicVolume: 70, timer: { phase: 'idle', endAt: null, breakEndedAt: null, taskId: null, remainingMs: 0, resumePhase: null, focusStartedAt: null } }; }
function loadState() {
  try {
    const current = localStorage.getItem(STORAGE_KEY);
    const legacy = current ? null : localStorage.getItem(LEGACY_STORAGE_KEY);
    const raw = current || legacy;
    if (!raw) return freshState();
    const data = JSON.parse(raw);
    if (!data || !Array.isArray(data.tasks)) return freshState();
    const base = freshState();
    base.tasks = data.tasks.filter((t) => t && typeof t.id === 'string' && typeof t.title === 'string');
    base.rewardRules = typeof data.rewardRules === 'string' ? data.rewardRules : '';
    base.musicEnabled = data.musicEnabled !== false;
    base.musicVolume = Number.isFinite(Number(data.musicVolume)) ? Math.max(0, Math.min(100, Number(data.musicVolume))) : 70;
    base.libraryRead = Array.isArray(data.libraryRead) ? [...new Set(data.libraryRead.filter((id) => BOOKS.some((book) => book.id === id)))] : [];
    if (data.rewards && typeof data.rewards === 'object') base.rewards = { days: Array.isArray(data.rewards.days) ? [...new Set(data.rewards.days.filter(validDate))] : [], coins: Math.max(0, Number(data.rewards.coins) || 0), outfit: OUTFITS[data.rewards.outfit] ? data.rewards.outfit : 'plain', items: Array.isArray(data.rewards.items) ? data.rewards.items.filter((x) => x === 'crown') : [], claimed: Array.isArray(data.rewards.claimed) ? data.rewards.claimed.filter((x) => Number.isInteger(x) && x > 0) : [] };
    if (data.daily?.date === todayISO()) {
      base.daily = { ...base.daily, ...data.daily, sources: Array.isArray(data.daily.sources) ? data.daily.sources : [], sourceStatus: data.daily.sourceStatus && typeof data.daily.sourceStatus === 'object' ? data.daily.sourceStatus : {}, materials: Array.isArray(data.daily.materials) ? data.daily.materials : [], prepBasics: Array.isArray(data.daily.prepBasics) ? data.daily.prepBasics : [] };
      if (base.daily.sources.includes('zaloExtra') || base.daily.sources.includes('english')) base.daily.sources.push('extraEnglish');
      CHECK_SOURCES.forEach(([id]) => { if (!['has', 'none', 'off', 'seen'].includes(base.daily.sourceStatus[id]) && base.daily.sources.includes(id)) base.daily.sourceStatus[id] = 'seen'; });
      base.daily.sources = CHECK_SOURCES.filter(([id]) => ['has', 'none', 'off', 'seen'].includes(base.daily.sourceStatus[id])).map(([id]) => id);
    }
    if (data.timer && typeof data.timer === 'object') {
      base.timer = { ...base.timer, ...data.timer };
      if (base.timer.phase === 'focus' && !('focusStartedAt' in data.timer) && Number.isFinite(base.timer.endAt)) base.timer.focusStartedAt = base.timer.endAt - FOCUS_MS;
    }
    if (legacy) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(base)); } catch { /* Dữ liệu cũ vẫn còn. */ } }
    return base;
  } catch { return freshState(); }
}
let state = loadState();
let editingId = null;
let currentTab = 'summary';
let currentFilter = 'open';
let toastTimer = null;
let audioContext = null;
let musicHandle = null;
let musicStep = 0;
let greetingVoiceTimer = null;
let gmailToken = null;
let parentEmail = null;
let gmailClient = null;
let gmailBusy = false;
let currentBookId = null;
let currentBookPage = 0;
let currentSourceGroupId = null;
let captureDraft = null;
let captureRecognition = null;
let captureImageToken = 0;
let captureImagePending = false;
let ocrLibraryPromise = null;
let reviewDraft = null;
let rewardTaskId = null;
function setCaptureReading(reading) {
  captureImagePending = reading;
  $('#captureContinue').disabled = reading;
  $('#captureContinue').textContent = reading ? '🍅 Đang đọc ảnh...' : 'Tiếp: Xem danh sách bài →';
  $('#captureSkipRead').classList.toggle('hidden', !reading);
}

function speakGreeting(manual = false) {
  const synth = window.speechSynthesis;
  const Utterance = window.SpeechSynthesisUtterance;
  if (!synth || !Utterance) { if (manual) toast('Trình duyệt này chưa đọc lời chào được. Con vẫn thấy lời chào trên màn hình nhé.'); return; }
  try {
    synth.cancel();
    const message = new Utterance('Hi, cùng học nào!');
    message.lang = 'vi-VN';
    message.rate = 1;
    message.pitch = 1.15;
    const vietnameseVoice = (synth.getVoices?.() || []).find((voice) => voice.lang?.toLowerCase().startsWith('vi'));
    if (vietnameseVoice) message.voice = vietnameseVoice;
    synth.speak(message);
  } catch { if (manual) toast('Không phát được tiếng nói. Con có thể đọc lời chào trên màn hình nhé.'); }
}
function closeGreeting() {
  clearTimeout(greetingVoiceTimer);
  const overlay = $('#greetingOverlay');
  if (overlay.classList.contains('hidden') || overlay.classList.contains('is-leaving')) return;
  overlay.classList.add('is-leaving');
  setTimeout(() => { overlay.classList.add('hidden'); document.body.classList.remove('greeting-active'); $('#addTaskTop').focus(); }, 300);
}
function showGreeting() {
  const overlay = $('#greetingOverlay');
  overlay.classList.remove('hidden', 'is-leaving');
  document.body.classList.add('greeting-active');
  $('#greetingEnter').focus();
  greetingVoiceTimer = setTimeout(() => speakGreeting(false), 1150);
}

function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); $('#storageWarning').classList.add('hidden'); return true; }
  catch { $('#storageWarning').textContent = 'Trình duyệt chưa lưu được dữ liệu. Hãy kiểm tra dung lượng hoặc chế độ duyệt riêng tư trước khi đóng trang.'; $('#storageWarning').classList.remove('hidden'); return false; }
}
function ensureToday() {
  if (state.daily.date !== todayISO()) { state.daily = { date: todayISO(), sources: [], sourceStatus: {}, materials: [], prepBasics: [], effort: '', studyStartedAt: null, finishedAt: null }; persist(); return true; }
  return false;
}
function toast(message) { const el = $('#toast'); el.textContent = message; el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 3000); }
function uid() { return globalThis.crypto?.randomUUID?.() || `task-${Date.now()}-${Math.random().toString(36).slice(2)}`; }

function isOverdue(task) {
  if (!task.due || task.done) return false;
  const today = todayISO();
  if (task.due < today) return true;
  if (task.due > today || !task.dueTime) return false;
  const now = new Date();
  const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  return hhmm > task.dueTime;
}
function isTodayTask(task) {
  const today = todayISO();
  if (task.done) return completedDay(task) === today || task.plan === today || task.due === today;
  return (!task.plan && !task.due) || (task.plan && task.plan <= today) || (task.due && task.due <= addDays(today, 1));
}
function carryoverSince(task) {
  if (task.done) return null;
  const today = todayISO();
  if (task.plan && task.plan < today) return task.plan;
  if (task.due && task.due < today) return task.due;
  if (!task.plan && !task.due && task.createdAt) {
    const created = new Date(task.createdAt);
    if (!Number.isNaN(created.getTime())) {
      const day = localDay(created);
      if (day < today) return day;
    }
  }
  return null;
}
function taskRank(task) {
  if (task.done) return 100;
  const today = todayISO();
  const optionalOffset = task.required === false ? 20 : 0;
  if (isOverdue(task)) return optionalOffset;
  if (task.due === today) return optionalOffset + 1;
  if (carryoverSince(task)) return optionalOffset + 2;
  if (task.due === addDays(today, 1)) return optionalOffset + 3;
  if (task.plan === today) return optionalOffset + 4;
  if (!task.due) return optionalOffset + 5;
  return optionalOffset + 6;
}
function sortTasks(tasks) {
  return [...tasks].sort((a, b) => taskRank(a) - taskRank(b) || (a.due || '9999').localeCompare(b.due || '9999') || (a.plan || '9999').localeCompare(b.plan || '9999') || a.title.localeCompare(b.title, 'vi'));
}
function studySubject(task) {
  if (task.subject?.trim()) return task.subject.trim();
  if (task.source === 'extraMath' || /toán/i.test(task.title)) return 'Toán';
  if (task.source === 'extraEnglish' || /tiếng anh/i.test(task.title)) return 'Tiếng Anh';
  if (task.source === 'extraLiterature' || /tiếng việt|ngữ văn|môn văn/i.test(task.title)) return 'Tiếng Việt';
  return '';
}
function settleFocusTime(now = Date.now()) {
  const timer = state.timer;
  if (timer.phase !== 'focus' || !timer.taskId || !timer.endAt || timer.focusStartedAt == null) return;
  const task = state.tasks.find((item) => item.id === timer.taskId);
  if (!task) return;
  const start = Number(timer.focusStartedAt);
  const end = Math.min(now, timer.endAt);
  const elapsed = Math.max(0, Math.min(FOCUS_MS, end - start));
  timer.focusStartedAt = null;
  if (!elapsed) return;
  const day = localDay(new Date(start));
  task.studyMsByDay ||= {};
  task.studyMsByDay[day] = Math.min(12 * 60 * 60 * 1000, (Number(task.studyMsByDay[day]) || 0) + elapsed);
}
function makeStudyAdvice(task) {
  const subject = studySubject(task);
  const day = completedDay(task) || todayISO();
  const elapsed = Number(task.studyMsByDay?.[day]) || 0;
  const check = 'Con nhớ xem lại đáp án và đồ cần nộp nhé.';
  if (elapsed < 60 * 1000) return `🍅 Con đã hoàn thành bài! ${check}`;
  const minutes = Math.max(1, Math.round(elapsed / 60000));
  const yesterday = addDays(day, -1);
  const previous = subject && state.tasks.filter((item) => item.id !== task.id && item.done && completedDay(item) === yesterday && studySubject(item).toLocaleLowerCase('vi') === subject.toLocaleLowerCase('vi') && (Number(item.studyMsByDay?.[yesterday]) || 0) >= 60 * 1000).sort((a, b) => String(b.completedAt || '').localeCompare(String(a.completedAt || '')))[0];
  const saved = previous ? Number(previous.studyMsByDay[yesterday]) - elapsed : 0;
  if (saved >= 5 * 60 * 1000) return `🍅 Hôm nay con làm bài ${subject} trong ${minutes} phút, nhanh hơn bài ${subject} hôm qua ${Math.round(saved / 60000)} phút! Giỏi lắm! ${check}`;
  return `🍅 Con đã tập trung ${minutes} phút${subject ? ` cho bài ${subject}` : ' cho bài này'}. Cà chua thấy con rất cố gắng! ${check}`;
}
function taskBadges(task) {
  if (task.done) return `<span class="badge badge-done">Đã xong</span>${task.rewardChoice === 'app' ? '<span class="badge">⭐ Đã nhận sao</span>' : task.rewardChoice === 'mom' ? `<span class="badge">${task.momRewardedAt ? '💚 Mẹ đã thưởng' : '💌 Đợi mẹ xem'}</span>` : ''}`;
  const today = todayISO();
  const badges = [];
  if (isOverdue(task)) badges.push('<span class="badge badge-urgent">Quá hạn · còn việc</span>');
  else if (task.due === today) badges.push('<span class="badge badge-urgent">Cần xong hôm nay</span>');
  else if (task.due === addDays(today, 1)) badges.push('<span class="badge badge-soon">Cần xong ngày mai</span>');
  const carryover = carryoverSince(task);
  if (carryover) badges.push(`<span class="badge badge-urgent">Làm bù từ ${dateLabel(carryover)}</span>`);
  else if (task.plan === today && task.due !== today) badges.push('<span class="badge badge-soon">Con định làm hôm nay</span>');
  if (!task.due) badges.push('<span class="badge badge-unknown">Cần hỏi hạn</span>');
  if (task.required === false) badges.push('<span class="badge">Khuyến khích · làm sau</span>');
  else badges.push('<span class="badge badge-required">Bắt buộc</span>');
  return badges.join('');
}
function taskHTML(task) {
  const meta = [task.subject, TYPE_LABELS[task.type] || 'Việc học', sourceName(task.source), `Hạn: ${dateLabel(task.due)}${task.dueTime ? ` lúc ${esc(task.dueTime)}` : ''}`, task.plan ? `Ngày làm: ${dateLabel(task.plan)}` : null].filter(Boolean);
  const href = validUrl(task.url) && task.url ? `<a class="task-link" href="${esc(task.url)}" target="_blank" rel="noopener noreferrer">↗ Mở link cô giao</a>` : '';
  return `<article class="task ${task.done ? 'is-done' : ''}"><input class="task-checkbox" type="checkbox" data-action="toggle" data-id="${esc(task.id)}" aria-label="${task.done ? 'Chuyển về chưa xong' : 'Đánh dấu đã xong'}: ${esc(task.title)}" ${task.done ? 'checked' : ''}><div class="task-main"><p class="task-title">${esc(task.title)}</p><div class="task-meta">${meta.map((x) => `<span>${esc(x)}</span>`).join('')}</div><div class="task-badges">${taskBadges(task)}</div>${task.materials ? `<p class="task-note">🎒 Cần: ${esc(task.materials)}</p>` : ''}${task.note ? `<p class="task-note">${esc(task.note)}</p>` : ''}${task.done && task.studyAdvice ? `<p class="task-advice task-advice-inline">${esc(task.studyAdvice)}</p>` : ''}${href}</div><div class="task-actions">${task.done ? (!task.rewardChoice ? `<button class="button button-primary button-small" type="button" data-action="reward" data-id="${esc(task.id)}">🎁 Chọn thưởng</button>` : '') : `<button class="button button-quiet button-small" type="button" data-action="focus" data-id="${esc(task.id)}">Học bài này</button>`}${task.evidenceText || taskImage(task) ? `<button class="button button-text button-small" type="button" data-action="evidence" data-id="${esc(task.id)}">Xem nội dung gốc</button>` : ''}<button class="button button-text button-small" type="button" data-action="edit" data-id="${esc(task.id)}">Sửa</button><button class="button button-text button-small" type="button" data-action="delete" data-id="${esc(task.id)}">Xóa</button></div></article>`;
}
function taskMaterialItems(task) {
  return String(task.materials || '').split(/[,;\n]/).map((name) => name.trim()).filter(Boolean).map((name) => ({ key: name.toLocaleLowerCase('vi'), name }));
}
function materialItems() {
  const unique = new Map();
  state.tasks.filter(isTodayTask).forEach((task) => {
    taskMaterialItems(task).forEach(({ key, name }) => { if (!unique.has(key)) unique.set(key, name); });
  });
  return [...unique].map(([key, name]) => ({ key, name }));
}
function renderSources() {
  $('#sourceList').innerHTML = CHECK_SOURCES.map(([id, name]) => `<label class="check-row ${state.daily.sources.includes(id) ? 'checked' : ''}"><input type="checkbox" data-source="${id}" ${state.daily.sources.includes(id) ? 'checked' : ''}><span class="check-text">${esc(name)}</span></label>`).join('');
  const checked = CHECK_SOURCES.filter(([id]) => state.daily.sources.includes(id)).length;
  $('#sourceCount').textContent = `${checked}/${CHECK_SOURCES.length} đã xem`;
  const msg = $('#sourceMessage');
  msg.textContent = checked === CHECK_SOURCES.length ? 'Đã xem đủ các nơi giao bài. Có bài mới thì con ghi lại nhé!' : `Còn ${CHECK_SOURCES.length - checked} nơi chưa xem. Con xem tiếp để không sót bài nhé.`;
  msg.classList.toggle('good', checked === CHECK_SOURCES.length);
}
function updateSourceCheck(id, checked) {
  if (!CHECK_SOURCES.some(([sourceId]) => sourceId === id)) return;
  if (checked) state.daily.sourceStatus[id] = 'seen'; else delete state.daily.sourceStatus[id];
  state.daily.sources = checked ? [...new Set([...state.daily.sources, id])] : state.daily.sources.filter((sourceId) => sourceId !== id);
  persist(); render();
}
function sourceStatus(id) { return state.daily.sourceStatus?.[id] || (state.daily.sources.includes(id) ? 'seen' : 'unchecked'); }
function sourceHasTask(group) { return state.tasks.some((task) => group.sources.includes(task.source) && (!task.done || completedDay(task) === todayISO())); }
function sourceResolved(group) { const status = sourceStatus(group.id); return status === 'none' || status === 'off' || status === 'seen' || (status === 'has' && sourceHasTask(group)); }
function sourcesResolved() { return SOURCE_GROUPS.every(sourceResolved); }
function setSourceStatus(id, status) {
  const group = SOURCE_GROUPS.find((item) => item.id === id);
  if (!group || !['has', 'none', 'off'].includes(status) || (status === 'off' && group.section !== 'extra')) return;
  state.daily.sourceStatus[id] = status;
  state.daily.sources = [...new Set([...state.daily.sources, id])];
  persist(); render();
}
function renderMaterials() {
  const items = materialItems();
  const checked = items.filter(({ key }) => state.daily.materials.includes(key)).length;
  $('#materialCount').textContent = `${checked}/${items.length} sẵn sàng`;
  $('#materialList').innerHTML = items.length ? items.map(({ key, name }) => `<label class="check-row ${state.daily.materials.includes(key) ? 'checked' : ''}"><input type="checkbox" data-material="${esc(key)}" ${state.daily.materials.includes(key) ? 'checked' : ''}><span class="check-text">${esc(name)}</span></label>`).join('') : '<div class="empty"><strong>Chưa có đồ riêng cần chuẩn bị</strong>Thêm đồ vào từng việc nếu bài đó cần nhé.</div>';
}
function updateMaterialCheck(key, checked) {
  if (!materialItems().some((item) => item.key === key)) return;
  state.daily.materials = checked ? [...new Set([...state.daily.materials, key])] : state.daily.materials.filter((item) => item !== key);
  persist(); render();
}
function updatePrepBasic(id, checked) {
  if (!PREP_BASICS.some(([key]) => key === id)) return;
  state.daily.prepBasics = checked ? [...new Set([...state.daily.prepBasics, id])] : state.daily.prepBasics.filter((key) => key !== id);
  persist(); render();
}
function renderStats() {
  const todayTasks = state.tasks.filter(isTodayTask);
  const open = todayTasks.filter((t) => !t.done).length;
  const done = todayTasks.length - open;
  const sourceChecked = CHECK_SOURCES.filter(([id]) => state.daily.sources.includes(id)).length;
  const materials = materialItems();
  const materialChecked = materials.filter(({ key }) => state.daily.materials.includes(key)).length;
  $('#stats').innerHTML = `<a class="stat stat-link ${sourceChecked === CHECK_SOURCES.length ? 'stat-good' : 'stat-warn'}" href="#sourceTitle"><span class="stat-question">Đã đủ bài chưa?</span><span class="stat-value">${sourceChecked}/${CHECK_SOURCES.length}</span><span class="stat-label">nguồn đã kiểm tra</span></a><a class="stat stat-link ${open === 0 && todayTasks.length ? 'stat-good' : 'stat-warn'}" href="#todayTitle"><span class="stat-question">Bài nào xong rồi?</span><span class="stat-value">${done}/${todayTasks.length}</span><span class="stat-label">đã xong · còn ${open} việc</span></a><a class="stat stat-link ${materials.length && materialChecked === materials.length ? 'stat-good' : ''}" href="#materialsTitle"><span class="stat-question">Đồ đã sẵn chưa?</span><span class="stat-value">${materials.length ? `${materialChecked}/${materials.length}` : '—'}</span><span class="stat-label">${materials.length ? 'món đã chuẩn bị' : 'chưa ghi đồ riêng'}</span></a>`;
}
function renderTasks() {
  const todayTasks = sortTasks(state.tasks.filter(isTodayTask));
  const openToday = todayTasks.filter((t) => !t.done);
  const carryover = openToday.filter(carryoverSince);
  const newToday = openToday.filter((t) => !carryoverSince(t));
  const doneToday = todayTasks.filter((t) => t.done);
  $('#todayTasks').innerHTML = todayTasks.length ? `${carryover.length ? `<div class="task-group task-group-carryover"><h3>↪ Làm bù từ hôm trước <span class="count-pill">${carryover.length}</span></h3><p class="muted">Bài chưa xong hôm qua vẫn ở đây để con nhớ làm tiếp.</p>${carryover.map(taskHTML).join('')}</div>` : ''}<div class="task-group"><h3>Chưa xong hôm nay <span class="count-pill">${newToday.length}</span></h3>${newToday.length ? newToday.map(taskHTML).join('') : '<div class="empty">Không có bài mới cần chú ý hôm nay. Con nhớ kiểm tra đủ nguồn nhé.</div>'}</div><div class="task-group"><h3>Đã xong <span class="count-pill">${doneToday.length}</span></h3>${doneToday.length ? doneToday.map(taskHTML).join('') : '<div class="empty">Làm xong bài nào, con tích vào ô của bài đó nhé.</div>'}</div>` : '<div class="empty"><strong>Chưa có việc nào cho tối nay</strong>Hãy kiểm tra các nguồn giao bài trước khi yên tâm nghỉ nhé.</div>';
  let all = sortTasks(state.tasks);
  if (currentFilter === 'open') all = all.filter((t) => !t.done);
  if (currentFilter === 'done') all = all.filter((t) => t.done);
  $('#allTasks').innerHTML = all.length ? all.map(taskHTML).join('') : '<div class="empty"><strong>Chưa có bài ở đây</strong>Bấm “Ghi bài mới” để thêm bài, hoặc chọn mục khác nhé.</div>';
}
function renderSummary() {
  const resolved = SOURCE_GROUPS.filter(sourceResolved).length;
  const tonight = state.tasks.filter(isTodayTask);
  const open = tonight.filter((task) => !task.done);
  const missing = SOURCE_GROUPS.length - resolved;
  $('#summaryStats').innerHTML = `<div class="stat ${missing ? 'stat-warn' : 'stat-good'}"><span class="stat-value">${resolved}/${SOURCE_GROUPS.length}</span><span class="stat-label">nguồn đã xem</span></div><div class="stat"><span class="stat-value">${tonight.length}</span><span class="stat-label">bài trong kế hoạch tối nay</span></div><div class="stat ${open.length ? 'stat-warn' : 'stat-good'}"><span class="stat-value">${open.length}</span><span class="stat-label">bài tối nay chưa xong</span></div>`;
  const notice = $('#summaryNotice');
  const unrecorded = SOURCE_GROUPS.filter((group) => sourceStatus(group.id) === 'has' && !sourceHasTask(group));
  notice.textContent = unrecorded.length ? `Con đã chọn “Có bài” ở ${unrecorded.map((group) => group.title).join(', ')}. Bấm “Nhập bài” để không quên nhé!` : missing ? `Còn ${missing} nơi chưa xem. Không có bài thì chọn “Không có bài”; lớp học thêm nghỉ thì chọn “Hôm nay nghỉ”.` : 'Đã xem đủ 7 nguồn. Mình cùng xếp thứ tự bài nhé!';
  notice.classList.toggle('summary-notice-good', missing === 0);
  const labelFor = (group) => { const status = sourceStatus(group.id); if (status === 'has') return sourceHasTask(group) ? '✓ Có bài · đã ghi' : '⚠ Có bài · chưa ghi'; if (status === 'none') return '✓ Không có bài'; if (status === 'off') return '✓ Hôm nay nghỉ'; if (status === 'seen') return '✓ Đã xem'; return '○ Chưa kiểm tra'; };
  const tile = (group) => `<button class="source-tile ${sourceResolved(group) ? 'source-tile-done' : ''}" type="button" data-open-source-group="${group.id}"><span class="source-tile-icon ${group.iconClass}" aria-hidden="true">${group.icon}</span><strong>${esc(group.title)}</strong><span>${labelFor(group)}</span><small>Xem bài ở đây →</small></button>`;
  $('#summarySources').innerHTML = `<section class="source-section"><div class="source-section-heading"><h3>🏫 Bài tập trên lớp</h3><span class="count-pill">4 nguồn</span></div><div class="source-section-grid">${SOURCE_GROUPS.filter((group) => group.section === 'class').map(tile).join('')}</div></section><section class="source-section"><div class="source-section-heading"><h3>📚 Bài tập học thêm</h3><span class="count-pill">3 lớp</span></div><div class="source-section-grid">${SOURCE_GROUPS.filter((group) => group.section === 'extra').map(tile).join('')}</div></section>`;
  $('#summaryNext').disabled = missing > 0;
  ['priority', 'prep', 'timer'].forEach((tab) => { const button = $(`.tab[data-tab="${tab}"]`); button.disabled = missing > 0; button.setAttribute('aria-disabled', String(missing > 0)); });
  if ($('#sourceDetailDialog').open) renderSourceDetail();
}
function renderSourceDetail() {
  const group = SOURCE_GROUPS.find((item) => item.id === currentSourceGroupId);
  if (!group) return;
  $('#sourceDetailTitle').textContent = group.title;
  $('#sourceDetailIcon').textContent = group.icon;
  $('#sourceDetailIcon').className = `source-tile-icon ${group.iconClass}`;
  const status = sourceStatus(group.id);
  const options = [['has', 'Có bài'], ['none', 'Không có bài'], ...(group.section === 'extra' ? [['off', 'Hôm nay nghỉ']] : [])];
  $('#sourceDetailChecks').innerHTML = options.map(([value, label]) => `<label class="source-status-choice ${status === value ? 'selected' : ''}"><input type="radio" name="sourceStatus" value="${value}" data-status-source="${group.id}" ${status === value ? 'checked' : ''}><span>${label}</span></label>`).join('');
  $('#sourceDetailHint').textContent = status === 'has' && !sourceHasTask(group) ? 'Có bài rồi! Bấm “Nhập bài” để cà chua nhớ giúp con.' : status === 'none' ? 'Đã xem rồi, hôm nay không có bài ở đây.' : status === 'off' ? 'Hôm nay lớp này nghỉ. Cà chua đã nhớ rồi!' : status === 'seen' ? 'Con đã xem nơi này. Hãy chọn lại nếu hôm nay có thay đổi nhé.' : 'Xem nơi cô giao bài, rồi chọn một kết quả nhé.';
  const tasks = sortTasks(state.tasks.filter((task) => group.sources.includes(task.source) && (!task.done || completedDay(task) === todayISO())));
  $('#sourceDetailTasks').innerHTML = tasks.length ? tasks.map(taskHTML).join('') : '<p class="muted">Chưa ghi bài từ nguồn này. Nếu cô không giao bài, con vẫn có thể đánh dấu đã xem.</p>';
}
function openSourceDetail(id) {
  if (!SOURCE_GROUPS.some((group) => group.id === id)) return;
  currentSourceGroupId = id;
  renderSourceDetail();
  $('#sourceDetailDialog').showModal();
  $('#closeSourceDetail').focus();
}
function openCaptureDialog(source) {
  const group = SOURCE_GROUPS.find((item) => item.addSource === source);
  if (!group) return;
  captureDraft = { source, text: '', image: null };
  captureImageToken++;
  setCaptureReading(false);
  $('#captureTitle').textContent = group.title;
  $('#captureText').value = '';
  $('#captureImageInput').value = '';
  $('#captureImage').removeAttribute('src');
  $('#captureImagePreview').classList.add('hidden');
  $('#captureSpeechStatus').textContent = window.SpeechRecognition || window.webkitSpeechRecognition ? 'Bấm micro rồi nói rõ từng bài. Con có thể sửa lại chữ trước khi lưu.' : 'Thiết bị này chưa hỗ trợ micro trong app. Con có thể dùng nút micro trên bàn phím hoặc tự gõ.';
  $('#captureImageStatus').textContent = '';
  $('#captureDialog').showModal();
  $('#captureText').focus();
}
function closeCaptureDialog() {
  captureImageToken++;
  setCaptureReading(false);
  captureRecognition?.stop();
  captureRecognition = null;
  $('#captureDialog').close();
  captureDraft = null;
}
function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/') || file.size > 10 * 1024 * 1024) { reject(new Error('Con hãy chọn một ảnh dưới 10 MB.')); return; }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không mở được ảnh này.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Ảnh này chưa đọc được.'));
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const scale = Math.min(1, 1280 / Math.max(img.width, img.height));
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          let result = canvas.toDataURL('image/jpeg', 0.72);
          if (result.length > 600000) { const smaller = Math.min(1, 900 / Math.max(img.width, img.height)); canvas.width = Math.max(1, Math.round(img.width * smaller)); canvas.height = Math.max(1, Math.round(img.height * smaller)); canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height); result = canvas.toDataURL('image/jpeg', 0.58); }
          if (result.length > 600000) throw new Error('Ảnh vẫn quá lớn. Con hãy cắt bớt phần không phải bài tập rồi thử lại.');
          resolve(result);
        } catch (error) { reject(error); }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
function loadOcrLibrary() {
  if (window.Tesseract?.createWorker) return Promise.resolve(window.Tesseract);
  if (!ocrLibraryPromise) ocrLibraryPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
    script.onload = () => window.Tesseract?.createWorker ? resolve(window.Tesseract) : reject(new Error('Không tải được công cụ đọc ảnh.'));
    script.onerror = () => reject(new Error('Không tải được công cụ đọc ảnh.'));
    document.head.appendChild(script);
  }).catch((error) => { ocrLibraryPromise = null; throw error; });
  return ocrLibraryPromise;
}
async function readCaptureImage(image, token) {
  let worker;
  try {
    const tesseract = await loadOcrLibrary();
    if (token !== captureImageToken) return;
    worker = await tesseract.createWorker('vie+eng');
    if (token !== captureImageToken) return;
    const result = await worker.recognize(image);
    if (token !== captureImageToken || !captureDraft) return;
    const recognized = String(result.data?.text || '').trim();
    if (!recognized) { $('#captureImageStatus').textContent = 'Đã giữ ảnh, nhưng chưa đọc được chữ. Con tự ghi tên bài ở bước tiếp theo nhé.'; return; }
    const current = $('#captureText').value.trim();
    $('#captureText').value = [current, recognized].filter(Boolean).join('\n');
    $('#captureImageStatus').textContent = 'Cà chua đã đọc chữ trong ảnh! Con xem lại và sửa nếu chữ chưa đúng nhé.';
  } catch {
    if (token === captureImageToken && captureDraft) $('#captureImageStatus').textContent = 'Đã giữ ảnh. Chưa đọc được chữ (cần có mạng); con vẫn có thể tự ghi tên bài.';
  } finally { if (worker) await worker.terminate().catch(() => {}); }
}
async function setCaptureImage(file) {
  if (!captureDraft) return;
  const token = ++captureImageToken;
  setCaptureReading(true);
  $('#captureImageStatus').textContent = 'Đang chuẩn bị ảnh...';
  try {
    const image = await compressImageFile(file);
    if (!captureDraft || token !== captureImageToken) return;
    captureDraft.image = image;
    $('#captureImage').src = image;
    $('#captureImagePreview').classList.remove('hidden');
    $('#captureImageStatus').textContent = 'Đã thêm ảnh. Cà chua đang đọc chữ trong ảnh, con đợi một chút nhé...';
    await readCaptureImage(image, token);
  } catch (error) { if (token === captureImageToken) $('#captureImageStatus').textContent = error.message || 'Chưa thêm được ảnh.'; }
  finally { if (token === captureImageToken) setCaptureReading(false); }
}
async function pasteCaptureText() {
  try {
    if (!navigator.clipboard?.readText) throw new Error('unsupported');
    const copied = (await navigator.clipboard.readText()).trim();
    if (!copied) { $('#captureSpeechStatus').textContent = 'Chưa có tin nhắn để dán. Con thử nhấn giữ ô chữ rồi chọn “Dán” nhé.'; return; }
    $('#captureText').value = [$('#captureText').value.trim(), copied].filter(Boolean).join('\n');
    $('#captureSpeechStatus').textContent = 'Đã dán rồi! Con đọc lại xem có đúng bài không nhé.';
  } catch { $('#captureText').focus(); $('#captureSpeechStatus').textContent = 'Con nhấn giữ ô nội dung rồi chọn “Dán”, hoặc tự gõ bài cô giao.'; }
}
function startCaptureSpeech() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) { $('#captureSpeechStatus').textContent = 'Micro chưa hoạt động trên trình duyệt này. Con có thể dùng micro của bàn phím.'; return; }
  if (captureRecognition) { captureRecognition.stop(); return; }
  try {
    const recognition = new Recognition();
    captureRecognition = recognition;
    recognition.lang = 'vi-VN'; recognition.interimResults = false; recognition.maxAlternatives = 1;
    recognition.onresult = (event) => { const spoken = event.results?.[0]?.[0]?.transcript?.trim(); if (spoken) { $('#captureText').value = [$('#captureText').value.trim(), spoken].filter(Boolean).join('\n'); $('#captureSpeechStatus').textContent = 'Cà chua đã nghe và ghi lại. Con đọc xem có đúng không nhé.'; } };
    recognition.onerror = () => { $('#captureSpeechStatus').textContent = 'Micro chưa nghe được. Con có thể thử lại hoặc tự gõ.'; };
    recognition.onend = () => { captureRecognition = null; $('#captureMicrophone').textContent = '🎙️ Nói bài tập'; };
    recognition.start();
    $('#captureMicrophone').textContent = '■ Dừng micro';
    $('#captureSpeechStatus').textContent = 'Micro đang nghe. Con nói một bài, rồi bấm dừng.';
  } catch { captureRecognition = null; $('#captureSpeechStatus').textContent = 'Chưa bật được micro. Con thử cho phép dùng micro trên máy nhé.'; }
}
function continueCapturedTask() {
  if (!captureDraft) return;
  if (captureImagePending) { $('#captureSpeechStatus').textContent = 'Cà chua đang đọc ảnh. Con đợi một chút nhé.'; return; }
  const text = $('#captureText').value.trim();
  if (!text && !captureDraft.image) { $('#captureSpeechStatus').textContent = 'Con hãy nhập chữ, nói hoặc thêm ảnh trước nhé.'; return; }
  const draft = { ...captureDraft, text: text.slice(0, 3000) };
  captureRecognition?.stop(); captureRecognition = null;
  $('#captureDialog').close();
  openReviewDialog(draft);
}
function extractTaskCandidates(text) {
  const lines = String(text || '').split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
    .filter((line) => !/^(bài tập về nhà|hoạt động về nhà|nội dung bài tập|homework)\s*[:：]?$/i.test(line));
  if (!lines.length) return [];
  const numbered = lines.some((line) => /^(?:[-•*]\s*)?(?:\d+[.)]|[a-z][.)])\s+/i.test(line));
  const result = [];
  for (const line of lines) {
    const start = line.match(/^(?:[-•*]\s*)?(?:\d+[.)]|[a-z][.)])\s+(.+)/i);
    if (numbered && !start && result.length) result[result.length - 1] += ` ${line}`;
    else result.push(start ? start[1] : line.replace(/^[-•*]\s+/, ''));
  }
  return result.map((line) => line.trim()).filter(Boolean);
}
function addReviewRow(title = '', due = '', subject = '') {
  const row = document.createElement('div');
  row.className = 'review-row';
  const suggestedSubject = subject || studySubject({ title, source: reviewDraft?.source || '' });
  row.innerHTML = `<div class="review-row-head"><strong>Bài ${$('#reviewList').children.length + 1}</strong><button class="button button-text button-small" type="button" data-review-remove>Bỏ dòng này</button></div><label class="field-label">Tên bài<input data-review-title type="text" maxlength="120" value="${esc(title.slice(0, 120))}" placeholder="Ví dụ: Làm bài Toán trang 15"></label><label class="field-label">Môn học<input data-review-subject type="text" maxlength="50" value="${esc(suggestedSubject)}" placeholder="Ví dụ: Toán"></label><label class="field-label">Cần xong ngày (nếu biết)<input class="review-due" data-review-due type="date" value="${esc(due)}"></label>`;
  $('#reviewList').appendChild(row);
  return row;
}
function renumberReviewRows() { $$('#reviewList .review-row-head strong').forEach((label, index) => { label.textContent = `Bài ${index + 1}`; }); }
function openReviewDialog(draft) {
  reviewDraft = draft;
  $('#reviewTitle').textContent = `Bài tập từ ${sourceName(draft.source)}`;
  const candidates = extractTaskCandidates(draft.text);
  $('#reviewHint').textContent = candidates.length ? 'Cà chua tìm thấy các dòng dưới đây. Con sửa chữ sai, xem lại môn học và bỏ dòng không phải bài nhé.' : 'Cà chua chưa đọc được tên bài trong ảnh. Con xem ảnh và thêm bài ở ô dưới nhé.';
  $('#reviewError').textContent = '';
  $('#reviewList').replaceChildren();
  (candidates.length ? candidates : ['']).forEach((title) => addReviewRow(title));
  const image = $('#reviewImage');
  if (draft.image) { image.src = draft.image; image.classList.remove('hidden'); }
  else { image.removeAttribute('src'); image.classList.add('hidden'); }
  $('#reviewDialog').showModal();
  $('#reviewList input').focus();
}
function backToCapture() {
  if (!reviewDraft) return;
  const draft = reviewDraft;
  $('#reviewDialog').close();
  captureDraft = draft;
  $('#captureText').value = draft.text || '';
  $('#captureImageInput').value = '';
  if (draft.image) { $('#captureImage').src = draft.image; $('#captureImagePreview').classList.remove('hidden'); }
  else { $('#captureImage').removeAttribute('src'); $('#captureImagePreview').classList.add('hidden'); }
  $('#captureImageStatus').textContent = draft.image ? 'Ảnh đã sẵn sàng.' : '';
  $('#captureDialog').showModal();
}
function saveReviewedTasks() {
  if (!reviewDraft) return;
  const rows = $$('#reviewList .review-row').map((row) => ({ title: row.querySelector('[data-review-title]').value.trim(), subject: row.querySelector('[data-review-subject]').value.trim(), due: row.querySelector('[data-review-due]').value }));
  const selected = rows.filter((row) => row.title);
  if (!selected.length) { $('#reviewError').textContent = 'Con giữ lại ít nhất một bài hoặc bấm “Thêm bài còn thiếu” nhé.'; return; }
  if (selected.some((row) => row.due && !validDate(row.due))) { $('#reviewError').textContent = 'Có ngày cần xong chưa đúng. Con xem lại nhé.'; return; }
  const source = reviewDraft.source;
  const firstId = uid();
  const createdAt = new Date().toISOString();
  const tasks = selected.map(({ title, subject, due }, index) => ({ id: index ? uid() : firstId, title: title.slice(0, 120), source, type: 'homework', required: true, subject: subject.slice(0, 50), due, dueTime: '', plan: '', materials: '', url: '', note: '', evidenceText: reviewDraft.text || '', evidenceImage: index ? null : reviewDraft.image || null, imageTaskId: index && reviewDraft.image ? firstId : null, done: false, completedAt: null, completedOn: null, createdAt }));
  const previousStatus = state.daily.sourceStatus[source];
  const previousSources = [...state.daily.sources];
  state.tasks.push(...tasks);
  state.daily.sourceStatus[source] = 'has';
  state.daily.sources = [...new Set([...state.daily.sources, source])];
  if (!persist()) {
    state.tasks.splice(-tasks.length);
    if (previousStatus === undefined) delete state.daily.sourceStatus[source]; else state.daily.sourceStatus[source] = previousStatus;
    state.daily.sources = previousSources;
    $('#reviewError').textContent = 'Chưa lưu được ảnh và bài. Con thử dùng ảnh nhỏ hơn nhé.';
    return;
  }
  $('#reviewDialog').close();
  reviewDraft = null;
  captureDraft = null;
  render();
  const group = SOURCE_GROUPS.find((item) => item.sources.includes(source));
  if (group) openSourceDetail(group.id);
  toast(`Đã lưu ${tasks.length} bài vào ${sourceName(source)}!`);
}
function priorityReason(task) {
  const today = todayISO();
  if (isOverdue(task)) return 'Đã quá hạn — cần xem ngay';
  if (task.due === today) return 'Hạn hôm nay';
  if (carryoverSince(task)) return `Làm bù từ ${dateLabel(carryoverSince(task))}`;
  if (task.due === addDays(today, 1)) return 'Hạn ngày mai';
  if (task.plan === today) return 'Con định làm hôm nay';
  if (task.due) return `Hạn ${dateLabel(task.due)}`;
  return 'Chưa rõ hạn — hỏi lại cô hoặc bố mẹ';
}
function renderPriority() {
  const open = state.tasks.filter((task) => !task.done);
  const requiredTonight = sortTasks(open.filter((task) => task.required !== false && isTodayTask(task)));
  const requiredLater = sortTasks(open.filter((task) => task.required !== false && !isTodayTask(task)));
  const optional = sortTasks(open.filter((task) => task.required === false));
  const recommendation = requiredTonight[0] || requiredLater[0] || optional[0];
  $('#priorityAlert').innerHTML = recommendation ? `<strong>Cà chua gợi ý: ${esc(recommendation.title)}</strong><span>${requiredTonight.length ? `Còn ${requiredTonight.length} bài bắt buộc tối nay. ` : ''}${esc(priorityReason(recommendation))}. ${recommendation.required === false ? 'Bài này làm thêm nếu còn thời gian. Con nhớ kiểm tra bài bắt buộc nhé.' : 'Mình làm bài bắt buộc trước nhé.'}</span>` : '<strong>Chưa có bài nào cần xếp thứ tự.</strong><span>Con xem 7 nơi giao bài, rồi ghi bài mới nếu có nhé.</span>';
  let number = 0;
  const groupHTML = (title, subtitle, tasks, className) => `<section class="priority-group ${className}"><div class="priority-group-heading"><h3>${title}</h3><span class="count-pill">${tasks.length} bài</span></div><p class="muted">${subtitle}</p>${tasks.length ? tasks.map((task) => `<div class="priority-item"><span class="priority-number" aria-label="Thứ tự ${++number}">${number}</span><div class="priority-item-main"><p class="priority-reason">${esc(priorityReason(task))}${['extraMath', 'extraLiterature', 'extraEnglish', 'zaloExtra', 'english'].includes(task.source) ? ' · Lớp học thêm' : ''}</p>${taskHTML(task)}</div></div>`).join('') : '<p class="priority-empty">Không có bài trong nhóm này.</p>'}</section>`;
  $('#priorityList').innerHTML = groupHTML('1. Bài bắt buộc tối nay', 'Làm nhóm này trước để không bỏ lỡ bài cần nộp.', requiredTonight, 'priority-required') + groupHTML('2. Bài bắt buộc sắp tới', 'Xem hạn để chuẩn bị sớm, nhất là bài học thêm.', requiredLater, 'priority-upcoming') + groupHTML('3. Bài khuyến khích', 'Làm khi bài bắt buộc đã xong và còn thời gian.', optional, 'priority-optional');
}
function renderPrep() {
  const open = sortTasks(state.tasks.filter((task) => !task.done && isTodayTask(task)));
  const groups = new Map();
  open.forEach((task) => { const subject = task.subject?.trim() || 'Chưa ghi môn'; if (!groups.has(subject)) groups.set(subject, []); groups.get(subject).push(task); });
  const special = new Map();
  open.forEach((task) => taskMaterialItems(task).forEach(({ key, name }) => { if (!special.has(key)) special.set(key, name); }));
  const basicReady = PREP_BASICS.filter(([id]) => state.daily.prepBasics.includes(id)).length;
  const specialReady = [...special.keys()].filter((key) => state.daily.materials.includes(key)).length;
  const remaining = PREP_BASICS.length + special.size - basicReady - specialReady;
  $('#prepSummary').innerHTML = `<strong>${remaining ? `Còn ${remaining} món cần xem trước khi học.` : 'Đồ dùng đã đủ rồi!'}</strong><span>${basicReady}/${PREP_BASICS.length} mục chung · ${specialReady}/${special.size} món đồ riêng của bài tối nay. Tích vào ô sau khi con đã kiểm tra.</span>`;
  $('#prepBasicCount').textContent = `${basicReady}/${PREP_BASICS.length} đã sẵn`;
  $('#prepBasicList').innerHTML = PREP_BASICS.map(([id, name]) => `<label class="check-row ${state.daily.prepBasics.includes(id) ? 'checked' : ''}"><input type="checkbox" data-prep-basic="${id}" ${state.daily.prepBasics.includes(id) ? 'checked' : ''}><span class="check-text">${esc(name)}</span></label>`).join('');
  $('#prepSubjects').innerHTML = groups.size ? [...groups].map(([subject, tasks]) => `<section class="card prep-subject-card"><div class="section-heading"><div><p class="eyebrow">MÔN HỌC</p><h3>${esc(subject)}</h3></div><span class="count-pill">${tasks.length} bài</span></div>${tasks.map((task) => { const items = taskMaterialItems(task); return `<div class="prep-task"><div class="prep-task-heading"><strong>${esc(task.title)}</strong><span>${task.due ? `Hạn ${dateLabel(task.due)}` : 'Chưa rõ hạn'}</span></div>${items.length ? `<div class="prep-task-materials">${items.map(({ key, name }) => `<label class="check-row ${state.daily.materials.includes(key) ? 'checked' : ''}"><input type="checkbox" data-material="${esc(key)}" ${state.daily.materials.includes(key) ? 'checked' : ''}><span class="check-text">${esc(name)}</span></label>`).join('')}</div>` : '<p class="muted">Bài này chưa ghi đồ dùng. Con xem có cần giấy, bút màu hay kéo không nhé.</p>'}<button class="button button-quiet button-small" type="button" data-action="focus" data-id="${esc(task.id)}">Đủ đồ rồi · Học bài này</button></div>`; }).join('')}</section>`).join('') : '<section class="card"><p class="muted">Chưa có bài nào trong kế hoạch tối nay. Con hãy kiểm tra nguồn giao bài trước nhé.</p></section>';
}
function renderParent() {
  const open = sortTasks(state.tasks.filter((t) => !t.done && isTodayTask(t)));
  const unviewed = CHECK_SOURCES.filter(([id]) => !state.daily.sources.includes(id));
  const undoneMaterials = materialItems().filter(({ key }) => !state.daily.materials.includes(key));
  const completed = state.tasks.filter((t) => t.done && isTodayTask(t));
  $('#parentSummary').innerHTML = `<div class="stat ${open.length ? 'stat-warn' : 'stat-good'}"><span class="stat-value">${open.length}</span><span class="stat-label">việc còn lại tối nay</span></div><div class="stat ${unviewed.length ? 'stat-warn' : 'stat-good'}"><span class="stat-value">${unviewed.length}</span><span class="stat-label">nguồn chưa xem</span></div><div class="stat stat-good"><span class="stat-value">${completed.length}</span><span class="stat-label">bài đã xong trong kế hoạch</span></div>`;
  const lines = [
    ...open.map((t) => `<li><strong>${esc(t.title)}</strong> — ${carryoverSince(t) ? `làm bù từ ${dateLabel(carryoverSince(t))}; ` : ''}${isOverdue(t) ? 'đã quá hạn' : t.due ? `hạn ${dateLabel(t.due)}` : 'chưa rõ hạn'}</li>`),
    ...unviewed.map(([, name]) => `<li>Chưa xem nguồn: <strong>${esc(name)}</strong></li>`),
    ...undoneMaterials.map(({ name }) => `<li>Chưa chuẩn bị: <strong>${esc(name)}</strong></li>`)
  ];
  $('#parentOpen').innerHTML = lines.length ? `<ul class="parent-list">${lines.join('')}</ul>` : '<div class="all-clear">Đã làm xong các việc đã ghi và kiểm tra các nguồn. Cả nhà có thể đối chiếu lần cuối với lời cô dặn nhé.</div>';
  $('#parentDoneCount').textContent = `${completed.length} bài`;
  $('#parentDone').innerHTML = completed.length ? `<ul class="parent-list">${completed.map((t) => `<li><strong>${esc(t.title)}</strong>${t.subject ? ` · ${esc(t.subject)}` : ''}</li>`).join('')}</ul>` : '<p class="muted">Chưa có bài nào được đánh dấu xong hôm nay.</p>';
  const rewardRequests = state.tasks.filter((task) => task.done && task.rewardChoice === 'mom' && !task.momRewardedAt);
  $('#parentRewardRequests').innerHTML = rewardRequests.length ? rewardRequests.map((task) => `<div class="parent-reward-item"><div><strong>💌 ${esc(task.title)}</strong><span class="muted">Con đã xong bài và muốn mẹ xem.</span></div><button class="button button-quiet button-small" type="button" data-mom-reward="${esc(task.id)}">Mẹ đã thưởng ✓</button></div>`).join('') : '<p class="muted">Chưa có lời nhắn xin thưởng nào.</p>';
  const completedToday = completed.filter((t) => completedDay(t) === todayISO()).length;
  const facts = [];
  const sourceDoneCount = CHECK_SOURCES.filter(([id]) => state.daily.sources.includes(id)).length;
  if (sourceDoneCount) facts.push(`Con đã tự xem ${sourceDoneCount} nguồn giao việc.`);
  if (completedToday) facts.push(`Con đã đánh dấu xong ${completedToday} việc hôm nay.`);
  const readyMaterials = materialItems().filter(({ key }) => state.daily.materials.includes(key)).length;
  if (readyMaterials) facts.push(`Con đã chuẩn bị ${readyMaterials} món đồ cần dùng.`);
  $('#effortFacts').innerHTML = facts.length ? facts.map((f) => `<div class="fact">✦ ${esc(f)}</div>`).join('') : '<p class="muted">Những bước con tự làm sẽ hiện ở đây. Bố mẹ cũng có thể khen điều con đã cố gắng mà ứng dụng chưa nhìn thấy.</p>';
  if (document.activeElement !== $('#effortInput')) $('#effortInput').value = state.daily.effort || '';
  if (document.activeElement !== $('#rewardRules')) $('#rewardRules').value = state.rewardRules || '';
}
function renderRewards() {
  const r = state.rewards;
  const achieved = r.days.length;
  const stars = state.tasks.filter((task) => task.done && task.rewardChoice === 'app').length;
  const unlocked = achieved > 0;
  const pending = Array.from({ length: Math.floor(achieved / 5) }, (_, i) => i + 1).filter((n) => !r.claimed.includes(n));
  $('#rewardStatus').innerHTML = `<div class="reward-numbers"><span><strong>${stars} ⭐</strong> thưởng từng bài</span><span><strong>${r.coins} xu</strong> thưởng 90 phút</span><span><strong>${achieved % 5}/5</strong> tới mốc 5 ngày</span></div><p class="small-note">Mỗi bài chỉ chọn một cách thưởng. Xu 90 phút được tính riêng, mỗi ngày tối đa một xu.</p>`;
  $('#finishDay').disabled = Boolean(state.daily.finishedAt);
  if (state.daily.finishedAt) $('#finishMessage').textContent = r.days.includes(todayISO()) ? 'Hôm nay con đã nhận 1 xu. Giỏi lắm!' : 'Đã ghi nhận hoàn tất hôm nay. Con có thể nghỉ và chuẩn bị đi ngủ nhé.';
  else if (state.daily.studyStartedAt) $('#finishMessage').textContent = `Buổi học bắt đầu lúc ${new Date(state.daily.studyStartedAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}.`;
  else $('#finishMessage').textContent = 'Khi bắt đầu đồng hồ học, Porodomo sẽ tính 90 phút.';
  $('#wardrobeHint').textContent = unlocked ? 'Con đã mở khóa tủ đồ! Chọn một món để cà chua mặc khi chạy.' : 'Đạt mục tiêu 90 phút một ngày để mở khóa tủ đồ.';
  const selected = OUTFITS[r.outfit] ? r.outfit : 'plain';
  $('#wardrobePreview').innerHTML = `<div class="dressed-tomato"><img src="tomato-character.svg" alt="Cà chua Porodomo"><span aria-hidden="true">${OUTFITS[selected][1]}</span></div><strong>${esc(OUTFITS[selected][0])}</strong>`;
  $('#wardrobeItems').innerHTML = Object.entries(OUTFITS).map(([id, [name, icon]]) => { const available = id === 'plain' || (unlocked && id !== 'crown') || r.items.includes(id); return `<button class="outfit-choice ${selected === id ? 'selected' : ''}" type="button" data-outfit="${id}" ${available ? '' : 'disabled'} aria-pressed="${selected === id}"><span aria-hidden="true">${icon}</span>${esc(name)}${available ? '' : ' 🔒'}</button>`; }).join('');
  $('#milestoneChoices').innerHTML = pending.length ? `<p>Con đã đủ ${achieved} ngày! Chọn phần thưởng cho mốc ${pending[0] * 5} ngày:</p><div class="milestone-actions"><button id="claimItem" class="button button-primary" type="button">👑 Nhận vương miện trong app</button><button id="claimEmail" class="button button-quiet" type="button">✉ Báo Gmail cho mẹ tự thưởng</button></div><p class="small-note">Email chỉ gửi sau khi bố mẹ kết nối Gmail và con bấm chọn cách này.</p>` : `<p class="muted">${achieved < 5 ? `Còn ${5 - achieved % 5} ngày đạt mục tiêu để mở một lựa chọn thưởng.` : 'Các mốc 5 ngày đã được nhận thưởng.'}</p>`;
  const runner = $('.runner');
  runner.dataset.outfit = selected;
  runner.style.setProperty('--outfit-icon', `"${OUTFITS[selected][1]}"`);
}
function startStudyClock() { ensureToday(); if (!state.daily.studyStartedAt) state.daily.studyStartedAt = new Date().toISOString(); }
function finishDay() {
  ensureToday();
  if (state.daily.finishedAt) return;
  if (!state.daily.studyStartedAt) { toast('Con hãy bấm bắt đầu học trước nhé.'); return; }
  if (!sourcesResolved()) { toast('Con xem đủ 7 nơi giao bài trước nhé.'); return; }
  const todayTasks = state.tasks.filter(isTodayTask);
  if (!todayTasks.length || !todayTasks.some((t) => completedDay(t) === todayISO())) { toast('Con hãy ghi và hoàn thành ít nhất một việc hôm nay.'); return; }
  if (todayTasks.some((t) => !t.done)) { toast('Vẫn còn bài chưa xong trong kế hoạch tối nay.'); return; }
  const elapsed = Date.now() - Date.parse(state.daily.studyStartedAt);
  if (!Number.isFinite(elapsed) || elapsed < 0) { toast('Đồng hồ buổi học chưa hợp lệ. Hãy tải lại trang.'); return; }
  state.daily.finishedAt = new Date().toISOString();
  if (elapsed <= GOAL_MS && !state.rewards.days.includes(todayISO())) { state.rewards.days.push(todayISO()); state.rewards.coins += 1; toast('Con đã xong trong 90 phút! Nhận 1 xu và mở tủ đồ.'); }
  else toast('Con đã hoàn tất bài tối nay. Cảm ơn con đã cố gắng!');
  persist(); render();
}
function claimItem() {
  const n = Math.floor(state.rewards.days.length / 5);
  const milestone = Array.from({ length: n }, (_, i) => i + 1).find((x) => !state.rewards.claimed.includes(x));
  if (!milestone) return;
  state.rewards.items = [...new Set([...state.rewards.items, 'crown'])];
  state.rewards.claimed.push(milestone);
  state.rewards.outfit = 'crown';
  persist(); render(); toast('Cà chua đã nhận vương miện vàng!');
}
function renderGmailStatus(message) {
  const configured = Boolean(window.PORODOMO_CONFIG?.googleClientId);
  $('#gmailStatus').textContent = message || (parentEmail ? `Đã kết nối: ${parentEmail}. Chỉ gửi thư khi chọn phần thưởng qua email.` : configured ? 'Chưa kết nối Gmail.' : 'Cần bố mẹ hoặc giáo viên cài mã Google Client ID theo hướng dẫn trong README.');
  $('#gmailConnect').disabled = !configured;
  $('#gmailConnect').textContent = parentEmail ? 'Đổi tài khoản Gmail' : 'Kết nối Gmail của bố mẹ';
  $('#gmailDisconnect').classList.toggle('hidden', !parentEmail);
}
function connectGmail() {
  const clientId = window.PORODOMO_CONFIG?.googleClientId;
  if (!clientId) { renderGmailStatus(); return; }
  if (!window.google?.accounts?.oauth2) { renderGmailStatus('Chưa tải được Google. Bố mẹ hãy kiểm tra kết nối mạng rồi thử lại.'); return; }
  gmailClient ||= google.accounts.oauth2.initTokenClient({ client_id: clientId, scope: GMAIL_SCOPE, callback: async (response) => {
    if (!response?.access_token || !google.accounts.oauth2.hasGrantedAllScopes(response, 'https://www.googleapis.com/auth/gmail.send', 'https://www.googleapis.com/auth/userinfo.email')) { renderGmailStatus('Chưa được cấp quyền gửi email. Bố mẹ có thể thử lại.'); return; }
    try {
      const reply = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: `Bearer ${response.access_token}` } });
      if (!reply.ok) throw new Error('profile');
      const profile = await reply.json();
      if (!profile.email || !profile.email_verified) throw new Error('email');
      gmailToken = response.access_token; parentEmail = profile.email; renderGmailStatus(); toast('Đã kết nối Gmail của bố mẹ.');
    } catch { gmailToken = null; parentEmail = null; renderGmailStatus('Chưa xác nhận được Gmail. Bố mẹ hãy thử lại.'); }
  } });
  gmailClient.requestAccessToken({ prompt: 'select_account' });
}
function disconnectGmail() {
  const token = gmailToken; gmailToken = null; parentEmail = null;
  if (token && window.google?.accounts?.oauth2?.revoke) google.accounts.oauth2.revoke(token, () => {});
  renderGmailStatus(); toast('Đã ngắt kết nối Gmail.');
}
async function claimEmail() {
  const n = Math.floor(state.rewards.days.length / 5);
  const milestone = Array.from({ length: n }, (_, i) => i + 1).find((x) => !state.rewards.claimed.includes(x));
  if (!milestone || gmailBusy) return;
  if (!gmailToken || !parentEmail) { setTab('parent'); toast('Bố mẹ hãy kết nối Gmail trước, rồi con quay lại chọn phần thưởng.'); return; }
  if (!confirm(`Gửi một email từ ${parentEmail} đến chính địa chỉ này để báo con đạt ${milestone * 5} ngày học trong 90 phút?`)) return;
  gmailBusy = true;
  const body = `Porodomo báo tin vui!\r\n\r\nCon đã có ${milestone * 5} ngày hoàn thành bài học trong 90 phút. Con chọn để bố mẹ tự quyết định một phần thưởng ngoài đời.\r\n\r\nBố mẹ hãy cùng con kiểm tra lại các bài đã làm và thỏa thuận phần thưởng phù hợp nhé.\r\n`;
  const mime = `To: ${parentEmail}\r\nSubject: Porodomo - 5 ngay hoc trong 90 phut\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n${body}`;
  const bytes = new TextEncoder().encode(mime);
  const raw = btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  try {
    const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', { method: 'POST', headers: { Authorization: `Bearer ${gmailToken}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ raw }) });
    if (!response.ok) throw new Error(String(response.status));
    state.rewards.claimed.push(milestone); persist(); render(); toast('Đã gửi tin thưởng vào Gmail của bố mẹ.');
  } catch (error) { renderGmailStatus(error.message === '401' ? 'Phiên Gmail đã hết hạn. Bố mẹ hãy kết nối lại.' : 'Chưa gửi được email. Mốc thưởng vẫn còn để thử lại.'); toast('Chưa gửi được email.'); }
  finally { gmailBusy = false; }
}
function renderLibrary() {
  $('#libraryBooks').innerHTML = BOOKS.map((book) => `<article class="book-card book-${book.color}"><div class="book-cover" aria-hidden="true"><span>${book.icon}</span><small>PORODOMO • TRUYỆN NGẮN</small></div><div class="book-card-body"><p class="eyebrow">${esc(book.trait)}</p><h3>${esc(book.title)}</h3><p>${esc(book.description)}</p><div class="book-card-footer"><span class="book-read-status">${state.libraryRead.includes(book.id) ? '✓ Đã đọc' : '3 trang'}</span><button class="button button-quiet button-small" type="button" data-book="${book.id}">${state.libraryRead.includes(book.id) ? 'Đọc lại' : 'Mở sách'}</button></div></div></article>`).join('');
}
function renderBookPage() {
  const book = BOOKS.find((item) => item.id === currentBookId);
  if (!book) return;
  $('#bookTrait').textContent = book.trait;
  $('#bookTitle').textContent = book.title;
  $('#bookPage').textContent = book.pages[currentBookPage];
  $('#bookPageCount').textContent = `Trang ${currentBookPage + 1}/${book.pages.length}`;
  const last = currentBookPage === book.pages.length - 1;
  $('#bookReflection').textContent = last ? `Cùng nghĩ và kể: ${book.question}` : '';
  $('#bookReflection').classList.toggle('hidden', !last);
  $('#bookPrev').disabled = currentBookPage === 0;
  $('#bookNext').classList.toggle('hidden', last);
  $('#bookDone').classList.toggle('hidden', !last);
}
function openBook(id) {
  if (!BOOKS.some((book) => book.id === id)) return;
  currentBookId = id; currentBookPage = 0;
  renderBookPage();
  $('#bookDialog').showModal();
  $('#closeBook').focus();
}
function turnBookPage(direction) {
  const book = BOOKS.find((item) => item.id === currentBookId);
  if (!book) return;
  currentBookPage = Math.max(0, Math.min(book.pages.length - 1, currentBookPage + direction));
  renderBookPage();
}
function finishBook() {
  const book = BOOKS.find((item) => item.id === currentBookId);
  if (!book || currentBookPage !== book.pages.length - 1) return;
  state.libraryRead = [...new Set([...state.libraryRead, book.id])];
  persist(); renderLibrary(); $('#bookDialog').close();
  toast(`Đã đọc xong “${book.title}”. Con thử kể câu trả lời cho bố mẹ nhé!`);
}
function render() { ensureToday(); renderStats(); renderSources(); renderMaterials(); renderTasks(); renderSummary(); renderPriority(); renderPrep(); renderParent(); renderRewards(); renderLibrary(); renderGmailStatus(); renderTimer(); }

function openTaskDialog(task = null, suggestedSource = 'sheet', draft = null) {
  captureDraft = draft;
  editingId = task?.id || null;
  $('#taskForm').reset();
  $('#formError').textContent = '';
  $('#dialogTitle').textContent = task ? 'Sửa bài đã ghi' : 'Ghi bài mới';
  $('#taskDialogHint').textContent = draft?.image ? 'Cà chua đã giữ ảnh. Con xem lại chữ, ghi tên bài và ngày cần xong rồi bấm “Lưu bài” nhé. Nếu ảnh có nhiều bài, con ghi từng bài.' : 'Ghi tên bài và nơi cô giao trước. Các ô khác con có thể điền sau.';
  const reviewImage = draft?.image || (task && taskImage(task));
  $('#taskImageReview').classList.toggle('hidden', !reviewImage);
  if (reviewImage) $('#taskReviewImage').src = reviewImage;
  else $('#taskReviewImage').removeAttribute('src');
  const fields = $('#taskForm').elements;
  if (task) {
    for (const key of ['title', 'source', 'type', 'subject', 'due', 'dueTime', 'plan', 'materials', 'url', 'note']) fields.namedItem(key).value = task[key] || '';
    fields.namedItem('required').value = task.required === false ? 'no' : 'yes';
  } else { fields.namedItem('source').value = suggestedSource; fields.namedItem('required').value = 'yes'; if (draft?.text) { fields.namedItem('title').value = draft.text.split(/\r?\n/).find((line) => line.trim())?.trim().slice(0, 120) || ''; fields.namedItem('note').value = draft.text.slice(0, 300); } }
  $('#taskDialog').showModal();
  $('#taskTitle').focus();
}
function saveTask(event) {
  event.preventDefault();
  const form = new FormData($('#taskForm'));
  const data = Object.fromEntries(form.entries());
  const title = String(data.title || '').trim();
  const source = String(data.source || '');
  const due = String(data.due || '');
  const plan = String(data.plan || '');
  const url = String(data.url || '').trim();
  const error = (message) => { $('#formError').textContent = message; return false; };
  if (!title) return error('Con hãy ghi tên bài trước nhé. Xem ảnh ở trên nếu cần.');
  if (!SOURCES.some(([id]) => id === source)) return error('Con hãy chọn nguồn giao việc.');
  if (due && !validDate(due)) return error('Ngày cần xong chưa đúng. Con chọn lại nhé.');
  if (plan && !validDate(plan)) return error('Ngày dự định làm chưa đúng.');
  if (due && plan && plan > due) return error('Ngày dự định làm cần trước hoặc đúng ngày hết hạn.');
  if (url && !validUrl(url)) return error('Link cần bắt đầu bằng http:// hoặc https://.');
  const current = state.tasks.find((t) => t.id === editingId);
  const task = { id: current?.id || uid(), title: title.slice(0, 120), source, type: TYPE_LABELS[data.type] ? data.type : 'homework', required: data.required !== 'no', subject: String(data.subject || '').trim().slice(0, 50), due, dueTime: due ? String(data.dueTime || '') : '', plan, materials: String(data.materials || '').trim().slice(0, 240), url, note: String(data.note || '').trim().slice(0, 300), evidenceText: current?.evidenceText || captureDraft?.text || '', evidenceImage: current?.evidenceImage || captureDraft?.image || null, imageTaskId: current?.imageTaskId || null, studyMsByDay: current?.studyMsByDay || {}, studyAdvice: current?.studyAdvice || '', rewardChoice: current?.rewardChoice || null, momRewardedAt: current?.momRewardedAt || null, done: current?.done || false, completedAt: current?.completedAt || null, completedOn: current?.completedOn || null, createdAt: current?.createdAt || new Date().toISOString() };
  const oldIndex = current ? state.tasks.indexOf(current) : -1;
  const previousSources = [...state.daily.sources];
  const previousStatus = { ...state.daily.sourceStatus };
  if (current) state.tasks[oldIndex] = task; else state.tasks.push(task);
  if (!current || current.source !== source) { const group = SOURCE_GROUPS.find((item) => item.id === source); if (group) { state.daily.sourceStatus[source] = 'has'; state.daily.sources = [...new Set([...state.daily.sources, source])]; } }
  if (!persist()) { if (current) state.tasks[oldIndex] = current; else state.tasks.pop(); state.daily.sources = previousSources; state.daily.sourceStatus = previousStatus; return error('Chưa lưu được bài hoặc ảnh quá lớn. Con thử dùng ảnh nhỏ hơn nhé.'); }
  const imageSource = !current && captureDraft?.image ? source : null;
  $('#taskDialog').close();
  captureDraft = null;
  render();
  if (imageSource && SOURCE_GROUPS.some((group) => group.id === imageSource)) openSourceDetail(imageSource);
  toast(current ? 'Cà chua đã lưu bài rồi!' : 'Đã ghi bài mới rồi!');
  return true;
}
function openTaskReward(task) {
  if (!task?.done || task.rewardChoice) return;
  if ($('#sourceDetailDialog').open) $('#sourceDetailDialog').close();
  rewardTaskId = task.id;
  $('#taskRewardName').textContent = `Con đã làm xong “${task.title}”. Con muốn chọn cách nào?`;
  $('#taskAdvice').textContent = task.studyAdvice || makeStudyAdvice(task);
  $('#taskRewardDialog').showModal();
  $('#chooseAppReward').focus();
}
function chooseTaskReward(choice) {
  const task = state.tasks.find((item) => item.id === rewardTaskId);
  if (!task?.done || task.rewardChoice || !['app', 'mom'].includes(choice)) return;
  task.rewardChoice = choice;
  task.momRewardedAt = null;
  if (!persist()) { task.rewardChoice = null; toast('Chưa lưu được phần thưởng. Con thử lại nhé.'); return; }
  $('#taskRewardDialog').close();
  rewardTaskId = null;
  render();
  toast(choice === 'app' ? 'Cà chua tặng con 1 ngôi sao! ⭐' : 'Đã ghi lời nhắn cho mẹ ở “Mẹ xem nhanh”. 💌');
}
function confirmMomReward(id) {
  const task = state.tasks.find((item) => item.id === id);
  if (!task?.done || task.rewardChoice !== 'mom' || task.momRewardedAt) return;
  task.momRewardedAt = new Date().toISOString();
  if (!persist()) { task.momRewardedAt = null; toast('Chưa lưu được. Mẹ thử lại nhé.'); return; }
  render();
  toast('Cà chua đã ghi lại lời khen của mẹ! 💚');
}
function actOnTask(action, id) {
  const task = state.tasks.find((t) => t.id === id);
  if (!task) return;
  if (action === 'toggle') {
    const previous = { done: task.done, completedAt: task.completedAt, completedOn: task.completedOn, rewardChoice: task.rewardChoice, momRewardedAt: task.momRewardedAt, studyAdvice: task.studyAdvice, studyMsByDay: { ...task.studyMsByDay }, timer: { ...state.timer } };
    if (!task.done && state.timer.taskId === id) settleFocusTime();
    task.done = !task.done;
    task.completedAt = task.done ? new Date().toISOString() : null;
    task.completedOn = task.done ? todayISO() : null;
    if (!task.done) { task.rewardChoice = null; task.momRewardedAt = null; task.studyAdvice = ''; }
    else task.studyAdvice = makeStudyAdvice(task);
    if (task.done && state.timer.taskId === id) state.timer = { phase: 'idle', endAt: null, breakEndedAt: null, taskId: null, remainingMs: 0, resumePhase: null, focusStartedAt: null };
    if (!persist()) {
      Object.assign(task, { done: previous.done, completedAt: previous.completedAt, completedOn: previous.completedOn, rewardChoice: previous.rewardChoice, momRewardedAt: previous.momRewardedAt, studyAdvice: previous.studyAdvice, studyMsByDay: previous.studyMsByDay });
      state.timer = previous.timer;
      render(); toast('Chưa lưu được bài. Con thử lại nhé.'); return;
    }
    render();
    if (task.done) openTaskReward(task);
    else toast('Đã chuyển bài về “Chưa xong”.');
  }
  if (action === 'reward') openTaskReward(task);
  if (action === 'edit') openTaskDialog(task);
  if (action === 'evidence') {
    $('#evidenceTitle').textContent = `Nội dung cô giao: ${task.title}`;
    $('#evidenceText').textContent = task.evidenceText || '';
    const image = $('#evidenceImage');
    const storedImage = taskImage(task);
    if (typeof storedImage === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(storedImage)) { image.src = storedImage; image.classList.remove('hidden'); }
    else { image.removeAttribute('src'); image.classList.add('hidden'); }
    $('#evidenceDialog').showModal();
    $('#closeEvidence').focus();
  }
  if (action === 'delete' && confirm(`Xóa việc “${task.title}”?`)) {
    const linked = state.tasks.filter((item) => item.imageTaskId === id);
    if (task.evidenceImage && linked.length) {
      const nextOwner = linked[0];
      nextOwner.evidenceImage = task.evidenceImage;
      nextOwner.imageTaskId = null;
      linked.slice(1).forEach((item) => { item.imageTaskId = nextOwner.id; });
    }
    state.tasks = state.tasks.filter((t) => t.id !== id);
    if (state.timer.taskId === id) state.timer.taskId = null;
    persist(); render(); toast('Đã xóa việc.');
  }
  if (action === 'focus') {
    if (!sourcesResolved()) { setTab('summary'); toast('Con xem đủ 7 nơi giao bài ở bước 1 trước nhé.'); return; }
    const requiredTonight = sortTasks(state.tasks.filter((item) => !item.done && item.required !== false && isTodayTask(item)));
    if (task.required === false && requiredTonight.length && !confirm(`Con còn ${requiredTonight.length} bài bắt buộc trong kế hoạch tối nay, ví dụ “${requiredTonight[0].title}”. Con vẫn muốn làm bài khuyến khích trước?`)) return;
    const missingBasics = PREP_BASICS.filter(([key]) => !state.daily.prepBasics.includes(key));
    const missingMaterials = taskMaterialItems(task).filter(({ key }) => !state.daily.materials.includes(key));
    if ((missingBasics.length || missingMaterials.length) && confirm(`Còn ${missingBasics.length + missingMaterials.length} mục chuẩn bị chưa đánh dấu cho bài này. Bấm OK để xem màn Chuẩn bị đồ, hoặc Hủy để học tiếp.`)) { setTab('prep'); return; }
    settleFocusTime();
    startStudyClock(); state.timer = { phase: 'focus', endAt: Date.now() + FOCUS_MS, breakEndedAt: null, taskId: id, remainingMs: 0, resumePhase: null, focusStartedAt: Date.now() }; unlockAudio(); persist(); setTab('timer'); renderRewards(); renderTimer(); $('#timerTitle').scrollIntoView({ behavior: 'smooth', block: 'center' }); toast(`Bắt đầu học: ${task.title}`);
  }
}

function setTab(tab) {
  if (['priority', 'prep', 'timer'].includes(tab) && !sourcesResolved() && !(tab === 'timer' && state.timer.phase !== 'idle')) { toast('Con xem đủ 7 nơi giao bài ở bước 1 trước nhé.'); return; }
  currentTab = tab;
  $$('.tab[data-tab]').forEach((button) => { const active = button.dataset.tab === tab; button.classList.toggle('active', active); if (active) button.setAttribute('aria-current', 'page'); else button.removeAttribute('aria-current'); });
  $('#todayPanel').classList.add('hidden');
  $('#summaryPanel').classList.toggle('hidden', tab !== 'summary');
  $('#priorityPanel').classList.toggle('hidden', tab !== 'priority');
  $('#prepPanel').classList.toggle('hidden', tab !== 'prep');
  $('#timerPanel').classList.toggle('hidden', tab !== 'timer');
  $('#upcomingPanel').classList.toggle('hidden', tab !== 'upcoming');
  $('#libraryPanel').classList.toggle('hidden', tab !== 'library');
  $('#wardrobePanel').classList.toggle('hidden', tab !== 'wardrobe');
  $('#parentPanel').classList.toggle('hidden', tab !== 'parent');
  $('#moreMenu').classList.add('hidden');
  $('#moreButton').setAttribute('aria-expanded', 'false');
  $('#moreButton').classList.toggle('active', ['upcoming', 'library', 'wardrobe', 'parent'].includes(tab));
  if (window.scrollTo) window.scrollTo({ top: 0, behavior: 'auto' });
}

function unlockAudio() { try { audioContext ||= new (window.AudioContext || window.webkitAudioContext)(); audioContext.resume?.(); } catch { /* Âm thanh là tùy chọn. */ } }
function playFocusNote() {
  if (!audioContext || state.musicVolume <= 0) return;
  try {
    const melody = [392, 494, 587, 494, 440, 523, 659, 523];
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = 'triangle';
    oscillator.frequency.value = melody[musicStep++ % melody.length];
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.25 * state.musicVolume / 100, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.43);
  } catch { /* Trình duyệt vẫn có thể hiện hình khi không phát được nhạc. */ }
}
function syncFocusMusic() {
  const shouldPlay = state.musicEnabled && state.musicVolume > 0 && state.timer.phase === 'focus' && audioContext;
  if (shouldPlay && !musicHandle) { playFocusNote(); musicHandle = setInterval(playFocusNote, 550); }
  if (!shouldPlay && musicHandle) { clearInterval(musicHandle); musicHandle = null; }
}
function toggleMusic() {
  state.musicEnabled = !state.musicEnabled;
  if (state.musicEnabled) unlockAudio();
  persist(); renderTimer();
  toast(state.musicEnabled ? 'Đã bật nhạc Porodomo.' : 'Đã tắt nhạc Porodomo.');
}
function previewMusic() {
  unlockAudio();
  if (!audioContext) { toast('Thiết bị này chưa phát được nhạc.'); return; }
  [50, 380, 710].forEach((delay) => setTimeout(playFocusNote, delay));
}
function bell() {
  try {
    if (!audioContext) return;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = 'sine'; oscillator.frequency.value = 660;
    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, audioContext.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.55);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(); oscillator.stop(audioContext.currentTime + 0.56);
  } catch { /* Vẫn có tín hiệu trên màn hình. */ }
}
function advanceTimer(sound = false) {
  const timer = state.timer;
  if (!['focus', 'break'].includes(timer.phase) || !timer.endAt || Date.now() < timer.endAt) return;
  if (timer.phase === 'focus') {
    settleFocusTime();
    if (Date.now() < timer.endAt + BREAK_MS) { timer.phase = 'break'; timer.endAt += BREAK_MS; timer.breakEndedAt = null; if (sound) { bell(); toast('Đã học 25 phút. Con nghỉ 5 phút nhé!'); } }
    else { timer.phase = 'ready'; timer.breakEndedAt = timer.endAt + BREAK_MS; timer.endAt = null; if (sound) { bell(); toast('Đã hết 5 phút nghỉ. Con quay lại bài đang làm nhé!'); } }
  } else { timer.phase = 'ready'; timer.breakEndedAt = timer.endAt; timer.endAt = null; if (sound) { bell(); toast('Đã hết 5 phút nghỉ. Con quay lại bài đang làm nhé!'); } }
  syncFocusMusic();
  persist();
}
function timeText(ms) { const seconds = Math.max(0, Math.ceil(ms / 1000)); return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`; }
function renderTimer() {
  const t = state.timer;
  const task = state.tasks.find((x) => x.id === t.taskId);
  const labels = { idle: 'Sẵn sàng bắt đầu', focus: 'Đang học một bài', break: 'Đang nghỉ ngắn', ready: 'Hết 5 phút nghỉ rồi', paused: 'Đã tạm dừng' };
  const scenePhase = t.phase === 'paused' && t.resumePhase === 'break' ? 'break-paused' : t.phase;
  const scene = $('#timerScene');
  if (scene.dataset.phase !== scenePhase) { scene.className = `timer-scene scene-${scenePhase}`; scene.dataset.phase = scenePhase; }
  const captions = { idle: 'Cà chua đang đợi con chọn bài. 🍅', focus: 'Nhạc Porodomo bật, cà chua đang chạy cùng con!', break: 'Cà chua nghỉ chân ở quán nước trong 5 phút.', 'break-paused': 'Cà chua vẫn đang nghỉ ở quán nước.', ready: 'Hết giờ nghỉ rồi! Cà chua chạy về bàn, con bấm bắt đầu học tiếp nhé.', paused: 'Cà chua đang đợi con tiếp tục.' };
  $('#sceneCaption').textContent = t.phase === 'focus' && !state.musicEnabled ? 'Cà chua đang chạy cùng con. Nhạc đang tắt.' : captions[scenePhase] || captions.idle;
  $('#timerPhase').textContent = labels[t.phase] || labels.idle;
  $('#timerDisplay').textContent = t.phase === 'focus' || t.phase === 'break' ? timeText(t.endAt - Date.now()) : t.phase === 'paused' ? timeText(t.remainingMs) : t.phase === 'ready' ? '00:00' : '25:00';
  const overrun = t.phase === 'ready' && t.breakEndedAt ? Math.max(0, Date.now() - t.breakEndedAt) : 0;
  $('#breakOverrun').textContent = t.phase === 'ready' ? `Hết 5 phút nghỉ rồi${overrun ? ` · quá ${timeText(overrun)}` : ''}. Con quay lại học nhé!` : '';
  $('#breakOverrun').classList.toggle('hidden', t.phase !== 'ready');
  $('#timerTask').textContent = task ? `Bài đang làm: ${task.title}` : 'Chọn “Học bài này” ở danh sách hoặc bắt đầu đồng hồ.';
  const link = $('#timerLink');
  if (task?.url && validUrl(task.url)) { link.href = task.url; link.classList.remove('hidden'); }
  else { link.removeAttribute('href'); link.classList.add('hidden'); }
  const main = $('#timerMain');
  main.classList.toggle('hidden', ['focus', 'break'].includes(t.phase));
  main.textContent = t.phase === 'ready' ? 'Quay lại học ngay' : t.phase === 'paused' ? 'Tiếp tục' : 'Bắt đầu học';
  $('#timerPause').classList.toggle('hidden', !['focus', 'break'].includes(t.phase));
  $('#timerStop').classList.toggle('hidden', t.phase === 'idle');
  $('#timerComplete').classList.toggle('hidden', !task || task.done || t.phase === 'idle');
  const musicButton = $('#musicToggle');
  musicButton.textContent = state.musicEnabled ? '♫ Nhạc Porodomo: bật' : '♫ Nhạc Porodomo: tắt';
  musicButton.setAttribute('aria-pressed', String(state.musicEnabled));
  $('#musicVolume').value = String(state.musicVolume);
  $('#musicVolumeValue').textContent = `${state.musicVolume}%`;
  syncFocusMusic();
}
function timerMain() {
  unlockAudio();
  startStudyClock();
  const t = state.timer;
  if (t.phase === 'paused') { t.phase = t.resumePhase || 'focus'; t.endAt = Date.now() + t.remainingMs; t.remainingMs = 0; t.resumePhase = null; }
  else { t.phase = 'focus'; t.endAt = Date.now() + FOCUS_MS; t.remainingMs = 0; }
  if (t.phase === 'focus') { t.breakEndedAt = null; t.focusStartedAt = Date.now(); }
  else t.focusStartedAt = null;
  persist(); renderRewards(); renderTimer();
}
function timerPause() { const t = state.timer; if (!['focus', 'break'].includes(t.phase)) return; settleFocusTime(); t.remainingMs = Math.max(0, t.endAt - Date.now()); t.resumePhase = t.phase; t.phase = 'paused'; t.endAt = null; persist(); renderTimer(); }
function timerStop() { if (!confirm('Kết thúc đồng hồ hiện tại?')) return; settleFocusTime(); state.timer = { phase: 'idle', endAt: null, breakEndedAt: null, taskId: null, remainingMs: 0, resumePhase: null, focusStartedAt: null }; persist(); renderTimer(); }
function completeTimerTask() {
  const id = state.timer.taskId;
  const task = state.tasks.find((item) => item.id === id);
  if (state.timer.phase === 'idle' || !task || task.done) return;
  actOnTask('toggle', id);
}

function loadDemo() {
  if (state.tasks.length && !confirm('Thêm bài mẫu vào danh sách của con?')) return;
  const today = todayISO();
  const examples = [
    { title: 'Bài Toán còn từ hôm qua', source: 'sheet', type: 'homework', subject: 'Toán', due: addDays(today, 1), plan: addDays(today, -1), materials: 'vở Toán', note: 'Bài chưa xong sẽ tự hiện lại hôm nay.', required: true },
    { title: 'Làm bài tiếng Anh cho buổi học thêm', source: 'extraEnglish', type: 'homework', subject: 'Tiếng Anh', due: addDays(today, 1), plan: today, materials: 'sách tiếng Anh', note: 'Cần xong trước buổi học thêm.', required: true },
    { title: 'Làm sơ đồ bài học', source: 'oral', type: 'prepare', subject: 'Tự nhiên và Xã hội', due: addDays(today, 2), plan: today, materials: 'giấy A3, bút màu, băng dính', note: 'Lời cô dặn ở lớp.', required: true },
    { title: 'Quay video đọc bài', source: 'facebook', type: 'activity', subject: 'Tiếng Việt', due: addDays(today, 3), plan: addDays(today, 1), materials: 'điện thoại đủ pin', required: true },
    { title: 'Ôn từ mới cho bài kiểm tra', source: 'extraEnglish', type: 'review', subject: 'Tiếng Anh', due: addDays(today, 5), plan: addDays(today, 3), materials: '', required: true }
  ];
  state.tasks.push(...examples.map((x) => ({ id: uid(), ...x, dueTime: '', url: '', done: false, completedAt: null, completedOn: null, createdAt: new Date().toISOString() })));
  persist(); render(); toast('Đã thêm bài mẫu để con thử!');
}

function init() {
  $('#timerPanel').appendChild($('.timer-card'));
  $('#greetingSpeak').addEventListener('click', () => { clearTimeout(greetingVoiceTimer); speakGreeting(true); });
  $('#greetingEnter').addEventListener('click', closeGreeting);
  $('#greetingOverlay').addEventListener('keydown', (event) => { if (event.key === 'Escape') closeGreeting(); });
  $('#taskSource').innerHTML = SOURCES.map(([id, name]) => `<option value="${id}">${esc(name)}</option>`).join('');
  ['#addTaskTop', '#addTaskInline', '#addTaskAll'].forEach((id) => $(id).addEventListener('click', () => openTaskDialog()));
  $('#taskForm').addEventListener('submit', saveTask);
  $('#closeDialog').addEventListener('click', () => $('#taskDialog').close());
  $('#cancelDialog').addEventListener('click', () => $('#taskDialog').close());
  $$('.tab[data-tab]').forEach((button) => button.addEventListener('click', () => setTab(button.dataset.tab)));
  $('#moreButton').addEventListener('click', () => { const open = $('#moreMenu').classList.toggle('hidden'); $('#moreButton').setAttribute('aria-expanded', String(!open)); });
  $$('.filter').forEach((button) => button.addEventListener('click', () => { currentFilter = button.dataset.filter; $$('.filter').forEach((b) => b.classList.toggle('active', b === button)); renderTasks(); }));
  $('#sourceList').addEventListener('change', (event) => updateSourceCheck(event.target.dataset.source, event.target.checked));
  $('#summarySources').addEventListener('click', (event) => { const button = event.target.closest('button[data-open-source-group]'); if (button) openSourceDetail(button.dataset.openSourceGroup); });
  $('#closeSourceDetail').addEventListener('click', () => $('#sourceDetailDialog').close());
  $('#sourceDetailAdd').addEventListener('click', () => { const group = SOURCE_GROUPS.find((item) => item.id === currentSourceGroupId); $('#sourceDetailDialog').close(); openCaptureDialog(group?.addSource || 'sheet'); });
  $('#sourceDetailDialog').addEventListener('change', (event) => {
    const status = event.target.closest('input[data-status-source]');
    if (status) setSourceStatus(status.dataset.statusSource, status.value);
    const task = event.target.closest('input[data-action="toggle"]');
    if (task) actOnTask('toggle', task.dataset.id);
  });
  $('#sourceDetailDialog').addEventListener('click', (event) => {
    const taskButton = event.target.closest('button[data-action]');
    if (taskButton) { $('#sourceDetailDialog').close(); actOnTask(taskButton.dataset.action, taskButton.dataset.id); }
  });
  $('#summaryNext').addEventListener('click', () => { if (sourcesResolved()) setTab('priority'); });
  $('#closeCapture').addEventListener('click', closeCaptureDialog);
  $('#captureCancel').addEventListener('click', closeCaptureDialog);
  $('#captureDialog').addEventListener('cancel', () => { captureRecognition?.stop(); captureRecognition = null; captureDraft = null; });
  $('#capturePasteText').addEventListener('click', pasteCaptureText);
  $('#captureMicrophone').addEventListener('click', startCaptureSpeech);
  $('#captureImageInput').addEventListener('change', (event) => { if (event.target.files?.[0]) setCaptureImage(event.target.files[0]); });
  $('#captureSkipRead').addEventListener('click', () => { captureImageToken++; setCaptureReading(false); $('#captureImageStatus').textContent = 'Ảnh đã được giữ. Con xem ảnh rồi thêm từng bài ở bước sau nhé.'; continueCapturedTask(); });
  $('#capturePasteArea').addEventListener('click', () => $('#capturePasteArea').focus());
  $('#captureDialog').addEventListener('paste', (event) => { const item = [...(event.clipboardData?.items || [])].find((entry) => entry.type.startsWith('image/')); if (item?.getAsFile()) { event.preventDefault(); setCaptureImage(item.getAsFile()); } });
  $('#captureRemoveImage').addEventListener('click', () => { captureImageToken++; setCaptureReading(false); if (captureDraft) captureDraft.image = null; $('#captureImage').removeAttribute('src'); $('#captureImagePreview').classList.add('hidden'); $('#captureImageInput').value = ''; $('#captureImageStatus').textContent = 'Đã bỏ ảnh.'; });
  $('#captureContinue').addEventListener('click', continueCapturedTask);
  $('#closeReview').addEventListener('click', () => { $('#reviewDialog').close(); reviewDraft = null; captureDraft = null; });
  $('#reviewDialog').addEventListener('cancel', () => { reviewDraft = null; captureDraft = null; });
  $('#reviewBack').addEventListener('click', backToCapture);
  $('#reviewAdd').addEventListener('click', () => { addReviewRow().querySelector('[data-review-title]').focus(); });
  $('#reviewList').addEventListener('click', (event) => { const button = event.target.closest('[data-review-remove]'); if (button) { button.closest('.review-row').remove(); renumberReviewRows(); } });
  $('#reviewSave').addEventListener('click', saveReviewedTasks);
  $('#closeTaskReward').addEventListener('click', () => { $('#taskRewardDialog').close(); rewardTaskId = null; });
  $('#taskRewardDialog').addEventListener('cancel', () => { rewardTaskId = null; });
  $('#chooseAppReward').addEventListener('click', () => chooseTaskReward('app'));
  $('#chooseMomReward').addEventListener('click', () => chooseTaskReward('mom'));
  $('#closeEvidence').addEventListener('click', () => $('#evidenceDialog').close());
  $('#materialList').addEventListener('change', (event) => updateMaterialCheck(event.target.dataset.material, event.target.checked));
  $('#prepBasicList').addEventListener('change', (event) => updatePrepBasic(event.target.dataset.prepBasic, event.target.checked));
  $('#prepSubjects').addEventListener('change', (event) => { const checkbox = event.target.closest('input[data-material]'); if (checkbox) updateMaterialCheck(checkbox.dataset.material, checkbox.checked); });
  $('#prepSubjects').addEventListener('click', (event) => { const button = event.target.closest('button[data-action="focus"]'); if (button) actOnTask('focus', button.dataset.id); });
  ['#todayTasks', '#allTasks', '#priorityList'].forEach((id) => {
    $(id).addEventListener('click', (event) => { const button = event.target.closest('button[data-action]'); if (button) actOnTask(button.dataset.action, button.dataset.id); });
    $(id).addEventListener('change', (event) => { const checkbox = event.target.closest('input[data-action="toggle"]'); if (checkbox) actOnTask('toggle', checkbox.dataset.id); });
  });
  $('#parentRewardRequests').addEventListener('click', (event) => { const button = event.target.closest('[data-mom-reward]'); if (button) confirmMomReward(button.dataset.momReward); });
  $('#timerMain').addEventListener('click', timerMain);
  $('#timerPause').addEventListener('click', timerPause);
  $('#timerStop').addEventListener('click', timerStop);
  $('#timerComplete').addEventListener('click', completeTimerTask);
  $('#musicToggle').addEventListener('click', toggleMusic);
  $('#musicVolume').addEventListener('input', (event) => { state.musicVolume = Number(event.target.value); $('#musicVolumeValue').textContent = `${state.musicVolume}%`; if (state.musicEnabled) unlockAudio(); syncFocusMusic(); });
  $('#musicVolume').addEventListener('change', () => persist());
  $('#musicPreview').addEventListener('click', previewMusic);
  $('#finishDay').addEventListener('click', finishDay);
  $('#wardrobeItems').addEventListener('click', (event) => { const button = event.target.closest('button[data-outfit]'); if (!button || button.disabled) return; state.rewards.outfit = button.dataset.outfit; persist(); renderRewards(); });
  $('#milestoneChoices').addEventListener('click', (event) => { if (event.target.closest('#claimItem')) claimItem(); if (event.target.closest('#claimEmail')) claimEmail(); });
  $('#gmailConnect').addEventListener('click', connectGmail);
  $('#gmailDisconnect').addEventListener('click', disconnectGmail);
  $('#libraryBooks').addEventListener('click', (event) => { const button = event.target.closest('button[data-book]'); if (button) openBook(button.dataset.book); });
  $('#closeBook').addEventListener('click', () => $('#bookDialog').close());
  $('#bookPrev').addEventListener('click', () => turnBookPage(-1));
  $('#bookNext').addEventListener('click', () => turnBookPage(1));
  $('#bookDone').addEventListener('click', finishBook);
  $('#saveEffort').addEventListener('click', () => { state.daily.effort = $('#effortInput').value.trim().slice(0, 300); persist(); toast('Đã lưu lời của con.'); });
  $('#saveReward').addEventListener('click', () => { state.rewardRules = $('#rewardRules').value.trim().slice(0, 500); persist(); toast('Đã lưu thỏa thuận.'); });
  $('#loadDemo').addEventListener('click', loadDemo);
  $('#loadDemoMobile').addEventListener('click', () => { $('#moreMenu').classList.add('hidden'); $('#moreButton').setAttribute('aria-expanded', 'false'); loadDemo(); });
  advanceTimer(false); render();
  if (state.timer.phase === 'idle') showGreeting();
  setInterval(() => { const dayChanged = ensureToday(); const before = state.timer.phase; advanceTimer(true); if (dayChanged || state.timer.phase !== before) render(); else renderTimer(); }, 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { advanceTimer(true); render(); } });
}
document.addEventListener('DOMContentLoaded', init);

/* Pomodoro — bài học lưu riêng từng bé trên thiết bị; Gmail chỉ kết nối khi bố mẹ chọn. */
/* Tên ô lưu dữ liệu giữ cách viết cũ “porodomo” để không mất bài, sao, xu và nhật ký đã lưu của các bé. */
const STORAGE_KEY = 'porodomo-stempetition-v1';
const LEGACY_STORAGE_KEY = 'toi-nay-stempetition-v1';
const PROFILES_KEY = 'porodomo-profiles-v1';
const ACTIVE_PROFILE_KEY = 'porodomo-active-profile';
const PROFILE_STATE_PREFIX = 'porodomo-v1-profile-';
const PROFILE_AVATARS = [
  ['🐱', 'Mèo con'],
  ['🐶', 'Cún con'],
  ['🐰', 'Thỏ trắng'],
  ['🐼', 'Gấu trúc'],
  ['🦊', 'Cáo nhỏ'],
  ['🐸', 'Ếch xanh'],
  ['🦁', 'Sư tử'],
  ['🐥', 'Gà con']
];
const PROFILE_COLORS = [
  { id: 'green', label: 'Xanh lá', accent: '#1f755d', dark: '#155442', soft: '#e8f4ec', border: '#b8dac4' },
  { id: 'sky', label: 'Xanh biển', accent: '#1f6fa8', dark: '#154e78', soft: '#e8f3fb', border: '#b4d6ef' },
  { id: 'coral', label: 'Cam đào', accent: '#c95a38', dark: '#983d21', soft: '#fdf0ea', border: '#f0c4b2' },
  { id: 'berry', label: 'Hồng dâu', accent: '#b84878', dark: '#883056', soft: '#fcecf3', border: '#eabbd0' },
  { id: 'amber', label: 'Vàng nắng', accent: '#b57816', dark: '#825409', soft: '#fdf6e4', border: '#edd59c' },
  { id: 'violet', label: 'Tím mộng mơ', accent: '#6d4db3', dark: '#4d3385', soft: '#f2edfc', border: '#cfc0ef' }
];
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
  ['toilet', '🚻', 'Đi vệ sinh', 'Xong trước khi học'],
  ['drink', '🥤', 'Bình nước', 'Để bên cạnh, uống 1 ngụm'],
  ['draft', '📄', 'Giấy nháp', 'Mỗi môn một tờ'],
  ['pencilcase', '👝', 'Hộp bút', '', [['✏️', 'Bút'], ['📏', 'Thước'], ['🩹', 'Tẩy']]]
];
function materialIcon(name) {
  const s = String(name || '').toLocaleLowerCase('vi');
  if (/giấy nháp|giấy vẽ|giấy a3|nháp/.test(s)) return '📄';
  if (/bút màu|màu vẽ|sáp màu/.test(s)) return '🎨';
  if (/bút/.test(s)) return '✏️';
  if (/thước/.test(s)) return '📏';
  if (/sách/.test(s)) return '📘';
  if (/vở/.test(s)) return '📓';
  if (/tẩy/.test(s)) return '🩹';
  if (/kéo/.test(s)) return '✂️';
  if (/băng dính|keo|hồ/.test(s)) return '🧴';
  if (/điện thoại|pin|ipad|máy/.test(s)) return '📱';
  return '🎒';
}
function subjectIcon(subject) {
  const s = String(subject || '').toLocaleLowerCase('vi');
  if (/toán|math/.test(s)) return '🧮';
  if (/tiếng việt|ngữ văn|văn/.test(s)) return '📖';
  if (/tiếng anh|english/.test(s)) return '🔤';
  if (/tự nhiên|xã hội|khoa học|lịch sử|địa lý/.test(s)) return '🌍';
  if (/mỹ thuật|vẽ|thủ công/.test(s)) return '🎨';
  return '📚';
}
const LITTLE_KID_DEFAULT_SOURCE_IDS = ['sheet', 'zaloClass', 'oral'];
const LITTLE_KID_SOURCE_DEFAULTS = {
  sheet: 'Worksheet',
  zaloClass: 'Tin nhắn Zalo lớp',
  oral: 'Cô dặn miệng'
};
const LITTLE_KID_PREP_BASIC_IDS = ['toilet', 'drink', 'draft', 'pencilcase'];
const SUBJECT_DAILY_MATERIALS = [
  { match: /toán|math/i, items: ['Giấy nháp', 'Bút', 'Thước', 'Sách Toán', 'Vở bài tập Toán'] },
  { match: /tiếng việt|ngữ văn|môn văn|^văn$/i, items: ['Sách Tiếng Việt', 'Vở ghi', 'Bút', 'Thước'] },
  { match: /tiếng anh|english/i, items: ['Sách Tiếng Anh', 'Vở ghi', 'Bút'] },
  { match: /tự nhiên|xã hội|khoa học|lịch sử|địa lý/i, items: ['Sách giáo khoa', 'Vở ghi', 'Bút', 'Thước'] },
  { match: /mỹ thuật|vẽ|thủ công/i, items: ['Giấy vẽ', 'Bút chì', 'Bút màu', 'Tẩy'] }
];
const DEFAULT_DAILY_MATERIALS = ['Vở ghi', 'Bút', 'Thước', 'Giấy nháp'];
const PREP_COMMON_SUBJECTS = ['Toán', 'Tiếng Việt', 'Tiếng Anh'];
const TYPE_LABELS = { homework: 'Bài cần nộp', prepare: 'Chuẩn bị', review: 'Ôn tập', activity: 'Hoạt động' };
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
function isLittleKidMode(profile = activeProfile()) {
  return Boolean(profile && Number(profile.grade) <= 2);
}
function defaultFocusMinutes(profile = activeProfile()) {
  return isLittleKidMode(profile) ? 15 : 25;
}
function defaultBreakMinutes() {
  return 5;
}
function clampFocusMinutes(value, fallback = 25) {
  const n = Math.round(Number(value));
  return Number.isFinite(n) ? Math.max(10, Math.min(30, n)) : fallback;
}
function clampBreakMinutes(value, fallback = 5) {
  const n = Math.round(Number(value));
  return Number.isFinite(n) ? Math.max(3, Math.min(10, n)) : fallback;
}
function activeFocusMinutes(profile = activeProfile(), targetState = state) {
  const custom = targetState?.studySettings?.focusMinutes;
  const fallback = defaultFocusMinutes(profile);
  return custom !== null && custom !== undefined && custom !== '' && Number.isFinite(Number(custom))
    ? clampFocusMinutes(custom, fallback)
    : fallback;
}
function activeBreakMinutes(targetState = state) {
  const custom = targetState?.studySettings?.breakMinutes;
  const fallback = defaultBreakMinutes();
  return custom !== null && custom !== undefined && custom !== '' && Number.isFinite(Number(custom))
    ? clampBreakMinutes(custom, fallback)
    : fallback;
}
function activeFocusMs() {
  return activeFocusMinutes() * 60 * 1000;
}
function activeBreakMs() {
  return activeBreakMinutes() * 60 * 1000;
}
function defaultSourceTitle(group, profile = activeProfile()) {
  if (!group) return 'Nguồn khác';
  if (isLittleKidMode(profile) && LITTLE_KID_SOURCE_DEFAULTS[group.id]) {
    return LITTLE_KID_SOURCE_DEFAULTS[group.id];
  }
  return group.title;
}
function groupDisplayTitle(group, profile = activeProfile(), targetState = state) {
  if (!group) return 'Nguồn khác';
  const custom = targetState?.studySettings?.sourceLabels?.[group.id];
  if (typeof custom === 'string' && custom.trim()) return custom.trim();
  return defaultSourceTitle(group, profile);
}
function activeSourceGroups(profile = activeProfile(), targetState = state) {
  const customIds = targetState?.studySettings?.enabledSources;
  if (Array.isArray(customIds) && customIds.length > 0) {
    const validSet = new Set(customIds);
    const filtered = SOURCE_GROUPS.filter((g) => validSet.has(g.id));
    if (filtered.length > 0) return filtered;
  }
  if (isLittleKidMode(profile)) {
    return SOURCE_GROUPS.filter((g) => LITTLE_KID_DEFAULT_SOURCE_IDS.includes(g.id));
  }
  return SOURCE_GROUPS;
}
function activeCheckSources(profile = activeProfile(), targetState = state) {
  return activeSourceGroups(profile, targetState).map((g) => [g.addSource, groupDisplayTitle(g, profile, targetState)]);
}
function activePrepBasics(profile = activeProfile()) {
  return isLittleKidMode(profile)
    ? PREP_BASICS.filter(([id]) => LITTLE_KID_PREP_BASIC_IDS.includes(id))
    : PREP_BASICS;
}
function sourceName(key, profile = activeProfile(), targetState = state) {
  const group = SOURCE_GROUPS.find((g) => g.id === key || g.addSource === key || (key === 'extraEnglish' && g.sources.includes(key)));
  if (group) return groupDisplayTitle(group, profile, targetState);
  return SOURCES.find(([id]) => id === key)?.[1] || 'Nguồn khác';
}
const MAX_CAPTURE_IMAGES = 6;
const isValidStoredImage = (value) => typeof value === 'string' && /^data:image\/(?:jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(value);
const taskImages = (task) => {
  if (!task) return [];
  const owner = task.imageTaskId ? state.tasks.find((item) => item.id === task.imageTaskId) : null;
  const target = owner || task;
  if (Array.isArray(target.evidenceImages) && target.evidenceImages.length) {
    return target.evidenceImages.filter(isValidStoredImage);
  }
  return isValidStoredImage(target.evidenceImage) ? [target.evidenceImage] : [];
};
const taskImage = (task) => taskImages(task)[0] || null;
function renderImageGrid(containerEl, images = [], altPrefix = 'Ảnh bài tập') {
  if (!containerEl) return;
  const list = (Array.isArray(images) ? images : []).filter(isValidStoredImage);
  containerEl.replaceChildren();
  containerEl.classList.toggle('hidden', list.length === 0);
  list.forEach((src, index) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = list.length > 1 ? `${altPrefix} ${index + 1}` : altPrefix;
    containerEl.appendChild(img);
  });
}
const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const localDay = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const completedDay = (task) => task.completedOn || (task.completedAt ? localDay(new Date(task.completedAt)) : null);
const addDays = (dateString, days) => { const [y, m, d] = dateString.split('-').map(Number); const date = new Date(y, m - 1, d + days); return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`; };
const dateLabel = (dateString) => { if (!dateString) return 'Chưa rõ hạn'; const [y, m, d] = dateString.split('-').map(Number); return `${d}/${m}/${y}`; };
const validDate = (s) => { if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false; const [y, m, d] = s.split('-').map(Number); const date = new Date(y, m - 1, d); return date.getFullYear() === y && date.getMonth() + 1 === m && date.getDate() === d; };
const validUrl = (s) => { if (!s) return true; try { return ['http:', 'https:'].includes(new URL(s).protocol); } catch { return false; } };

const RECALL_BEFORE_BREAK_END_MS = 60 * 1000;
const RECALL_REPEAT_MS = 20 * 1000;
/* Nguồn nhạc thuần Web Audio API — chỉ dùng giai điệu cổ điển đã hết bản quyền (public domain) hoặc giai điệu tự sáng tác riêng cho Pomodoro. */
const MUSIC_ORIGIN_LABELS = {
  public_domain: '📜 Nhạc cổ điển – đã hết bản quyền',
  original: '✨ Nhạc Pomodoro tự sáng tác',
  user_file: '🎧 Nhạc thu âm thật'
};
const LEGACY_MUSIC_MAP = {
  stream: 'twinkle',
  rain: 'twinkle',
  lullaby: 'twinkle',
  stars: 'calm_lake',
  chime: 'drifting_clouds'
};
const MUSIC_TRACKS = {
  /* NHẠC HỌC (60–75 BPM, êm dịu) */
  /* Bài thu âm thật: phát từ file (src) thay vì tự tạo nốt bằng Web Audio. */
  piano_rain: {
    id: 'piano_rain',
    mode: 'focus',
    label: '🌧️ Piano êm & mưa nhẹ (2 giờ)',
    durationLabel: '2 giờ',
    src: 'music/piano-rain.m4a',
    origin: 'user_file',
    originDetail: 'Calm Piano, Soft Rain — bản thu âm piano thật kèm tiếng mưa'
  },
  twinkle: {
    id: 'twinkle',
    mode: 'focus',
    label: '✨ Hộp nhạc lấp lánh (Twinkle)',
    bpm: 68,
    origin: 'public_domain',
    originDetail: 'Dân ca Pháp “Ah! vous dirai-je, maman” (1761) — hết bản quyền',
    wave: 'sine',
    melody: [
      [523.25, 1], [523.25, 1], [783.99, 1], [783.99, 1], [880.00, 1], [880.00, 1], [783.99, 2],
      [698.46, 1], [698.46, 1], [659.25, 1], [659.25, 1], [587.33, 1], [587.33, 1], [523.25, 2],
      [783.99, 1], [783.99, 1], [698.46, 1], [698.46, 1], [659.25, 1], [659.25, 1], [587.33, 2],
      [783.99, 1], [783.99, 1], [698.46, 1], [698.46, 1], [659.25, 1], [659.25, 1], [587.33, 2],
      [523.25, 1], [523.25, 1], [783.99, 1], [783.99, 1], [880.00, 1], [880.00, 1], [783.99, 2],
      [698.46, 1], [698.46, 1], [659.25, 1], [659.25, 1], [587.33, 1], [587.33, 1], [523.25, 2]
    ],
    chords: [
      [261.63, 329.63, 392.00], [261.63, 349.23, 440.00], [261.63, 329.63, 392.00], [246.94, 293.66, 392.00],
      [261.63, 329.63, 392.00], [261.63, 349.23, 440.00], [261.63, 329.63, 392.00], [246.94, 293.66, 392.00],
      [261.63, 329.63, 392.00], [261.63, 349.23, 440.00], [261.63, 329.63, 392.00], [246.94, 293.66, 392.00]
    ],
    chordBeats: 4
  },
  calm_lake: {
    id: 'calm_lake',
    mode: 'focus',
    label: '🪷 Mặt hồ yên (Ngũ cung)',
    bpm: 62,
    origin: 'original',
    originDetail: 'Giai điệu ngũ cung chậm rãi sáng tác riêng cho Pomodoro',
    wave: 'sine',
    melody: [
      [523.25, 1.5], [659.25, 0.5], [783.99, 2],
      [880.00, 1], [783.99, 1], [659.25, 2],
      [587.33, 1.5], [659.25, 0.5], [523.25, 2],
      [392.00, 1], [440.00, 1], [523.25, 2],
      [659.25, 1], [783.99, 1], [880.00, 1.5], [1046.50, 0.5],
      [880.00, 1], [783.99, 1], [659.25, 2],
      [587.33, 1], [659.25, 1], [523.25, 1], [440.00, 1],
      [392.00, 2], [523.25, 2]
    ],
    chords: [
      [261.63, 329.63, 392.00], [220.00, 329.63, 392.00], [293.66, 392.00, 440.00], [261.63, 329.63, 392.00],
      [220.00, 261.63, 392.00], [261.63, 329.63, 392.00], [293.66, 349.23, 440.00], [261.63, 329.63, 392.00]
    ],
    chordBeats: 4
  },
  drifting_clouds: {
    id: 'drifting_clouds',
    mode: 'focus',
    label: '☁️ Mây trôi (Arpeggio)',
    bpm: 72,
    origin: 'original',
    originDetail: 'Giai điệu arpeggio nhẹ nhàng sáng tác riêng cho Pomodoro',
    wave: 'triangle',
    melody: [
      [523.25, 1], [659.25, 1], [783.99, 1], [987.77, 1],
      [783.99, 1], [659.25, 1], [587.33, 2],
      [440.00, 1], [523.25, 1], [659.25, 1], [783.99, 1],
      [659.25, 1], [523.25, 1], [587.33, 2],
      [349.23, 1], [440.00, 1], [523.25, 1], [659.25, 1],
      [523.25, 1], [440.00, 1], [392.00, 2],
      [392.00, 1], [493.88, 1], [587.33, 1], [783.99, 1],
      [659.25, 1], [587.33, 1], [523.25, 2]
    ],
    chords: [
      [261.63, 329.63, 493.88], [261.63, 329.63, 392.00], [220.00, 261.63, 392.00], [220.00, 293.66, 392.00],
      [174.61, 261.63, 329.63], [196.00, 293.66, 392.00], [196.00, 246.94, 392.00], [261.63, 329.63, 392.00]
    ],
    chordBeats: 4
  },
  /* NHẠC NGHỈ / TẬP THỂ DỤC (100–115 BPM, vui tươi) */
  ode_to_joy: {
    id: 'ode_to_joy',
    mode: 'break',
    label: '🎵 Ode to Joy (Beethoven)',
    bpm: 108,
    origin: 'public_domain',
    originDetail: 'Ludwig van Beethoven — Giao hưởng số 9 (1824) — hết bản quyền',
    wave: 'triangle',
    melody: [
      [659.25, 1], [659.25, 1], [698.46, 1], [783.99, 1],
      [783.99, 1], [698.46, 1], [659.25, 1], [587.33, 1],
      [523.25, 1], [523.25, 1], [587.33, 1], [659.25, 1],
      [659.25, 1.5], [587.33, 0.5], [587.33, 2],
      [659.25, 1], [659.25, 1], [698.46, 1], [783.99, 1],
      [783.99, 1], [698.46, 1], [659.25, 1], [587.33, 1],
      [523.25, 1], [523.25, 1], [587.33, 1], [659.25, 1],
      [587.33, 1.5], [523.25, 0.5], [523.25, 2],
      [587.33, 1], [587.33, 1], [659.25, 1], [523.25, 1],
      [587.33, 1], [659.25, 0.5], [698.46, 0.5], [659.25, 1], [523.25, 1],
      [587.33, 1], [659.25, 0.5], [698.46, 0.5], [659.25, 1], [587.33, 1],
      [523.25, 1], [587.33, 1], [392.00, 2],
      [659.25, 1], [659.25, 1], [698.46, 1], [783.99, 1],
      [783.99, 1], [698.46, 1], [659.25, 1], [587.33, 1],
      [523.25, 1], [523.25, 1], [587.33, 1], [659.25, 1],
      [587.33, 1.5], [523.25, 0.5], [523.25, 2]
    ],
    chords: [
      [261.63, 329.63, 392.00], [246.94, 293.66, 392.00], [261.63, 329.63, 392.00], [246.94, 293.66, 392.00],
      [261.63, 329.63, 392.00], [246.94, 293.66, 392.00], [261.63, 329.63, 392.00], [246.94, 293.66, 392.00],
      [246.94, 293.66, 392.00], [261.63, 329.63, 392.00], [246.94, 293.66, 392.00], [261.63, 293.66, 392.00],
      [261.63, 329.63, 392.00], [246.94, 293.66, 392.00], [261.63, 329.63, 392.00], [261.63, 329.63, 392.00]
    ],
    chordBeats: 4
  },
  tomato_dance: {
    id: 'tomato_dance',
    mode: 'break',
    label: '🍅 Cà Chua nhảy múa',
    bpm: 112,
    origin: 'original',
    originDetail: 'Giai điệu vui tươi sáng tác riêng cho giờ nghỉ Pomodoro',
    wave: 'triangle',
    melody: [
      [523.25, 0.5], [659.25, 0.5], [783.99, 1], [783.99, 0.5], [880.00, 0.5], [783.99, 1],
      [698.46, 0.5], [659.25, 0.5], [587.33, 1], [659.25, 1], [523.25, 1],
      [587.33, 0.5], [659.25, 0.5], [698.46, 1], [880.00, 1], [783.99, 1],
      [659.25, 0.5], [587.33, 0.5], [523.25, 3],
      [783.99, 0.5], [880.00, 0.5], [1046.50, 1], [880.00, 1], [783.99, 1],
      [698.46, 0.5], [783.99, 0.5], [880.00, 1], [698.46, 1], [659.25, 1],
      [587.33, 0.5], [659.25, 0.5], [698.46, 1], [783.99, 1], [587.33, 1],
      [523.25, 1], [659.25, 1], [523.25, 2]
    ],
    chords: [
      [261.63, 329.63, 392.00], [261.63, 349.23, 440.00], [246.94, 293.66, 392.00], [261.63, 329.63, 392.00],
      [261.63, 329.63, 392.00], [261.63, 349.23, 440.00], [246.94, 293.66, 392.00], [261.63, 329.63, 392.00]
    ],
    chordBeats: 4
  }
};
const FOCUS_MUSIC_TRACKS = MUSIC_TRACKS;
function musicTracksForMode(mode = 'focus') {
  return Object.values(MUSIC_TRACKS).filter((track) => track.mode === mode);
}
function resolveMusicTrackId(rawId, mode = 'focus') {
  const mapped = LEGACY_MUSIC_MAP[rawId] || rawId;
  const candidate = MUSIC_TRACKS[mapped];
  if (candidate && candidate.mode === mode) return candidate.id;
  return mode === 'break' ? 'tomato_dance' : 'piano_rain';
}
const EYE_EXERCISES = [
  { id: 'blink', title: 'Bước 1 · Chớp mắt nhẹ 10 lần', detail: 'Nhắm mở mắt thật nhẹ nhàng để làm dịu và giữ ẩm cho mắt sau giờ học.' },
  { id: 'lr', title: 'Bước 2 · Đảo mắt Trái ↔ Phải theo chấm cam', detail: 'Giữ đầu thẳng, chỉ đưa mắt nhìn theo chấm cam di chuyển qua lại từ trái sang phải.' },
  { id: 'ud', title: 'Bước 3 · Đảo mắt Lên ↕ Xuống theo chấm cam', detail: 'Nhìn theo chấm cam đi lên trên rồi xuống dưới thật chậm rãi, không gồng cổ.' },
  { id: 'far', title: 'Bước 4 · Nhìn ra xa 20 giây (Quy tắc 20-20-20)', detail: 'Ngẩng lên nhìn ra cửa sổ hoặc vật ở xa khoảng 6 mét để mắt thư giãn hoàn toàn.' }
];
const EXERCISE_TOTAL_SEC = 90;
const EXERCISE_STEP_SEC = 15;
const LIGHT_EXERCISES = [
  { id: 'neck', title: 'Động tác 1 · Xoay nghiêng cổ nhẹ nhàng (0:00 – 0:15)', detail: 'Nghiêng đầu sang trái rồi sang phải thật chậm, vai thả lỏng cho hết mỏi gáy.', voiceCue: 'Bắt đầu tập cùng Cà Chua nhé! Nghiêng cổ sang trái, sang phải thật nhẹ nhàng nào!' },
  { id: 'shoulder', title: 'Động tác 2 · Xoay tròn đôi vai thư giãn (0:15 – 0:30)', detail: 'Đưa hai vai xoay tròn nhẹ ra phía sau 5 vòng để lưng và vai hết căng thẳng.', voiceCue: 'Động tác hai! Xoay tròn hai vai ra sau nào! Một, hai, ba, bốn!' },
  { id: 'stretch', title: 'Động tác 3 · Vươn tay hái sao & hít sâu (0:30 – 0:45)', detail: 'Vươn hai tay cao lên trần nhà, hít vào bằng mũi thật sâu rồi thở ra êm ái.', voiceCue: 'Vươn hai tay thật cao hái sao nào! Hít sâu vào... rồi thở ra thật thoải mái!' },
  { id: 'side', title: 'Động tác 4 · Nghiêng lườn dẻo dai (0:45 – 1:00)', detail: 'Giơ một tay qua đầu nghiêng người sang bên trái rồi đổi bên phải theo nhịp nhạc.', voiceCue: 'Nghiêng lườn sang trái... rồi đổi sang phải nào! Rất giỏi!' },
  { id: 'wrist', title: 'Động tác 5 · Lắc cổ tay & thả lỏng ngón tay (1:00 – 1:15)', detail: 'Xòe rộng rồi nắm nhẹ bàn tay, xoay tròn cổ tay để tay cầm bút hết bị mỏi.', voiceCue: 'Thả lỏng bàn tay cầm bút nhé! Lắc nhẹ cổ tay trái phải thật vui nào!' },
  { id: 'march', title: 'Động tác 6 · Nhún chân tại chỗ & vỗ tay kết thúc (1:15 – 1:30)', detail: 'Đứng dậy nhún chân bước đều theo nhạc vui rồi hít thở sâu thêm một nhịp cuối.', voiceCue: 'Động tác cuối cùng! Nhún bước đều tại chỗ, một hai, một hai! Hoan hô con thật khỏe khoắn!' }
];
const SECRET_CHALLENGES = [
  { id: 'laugh', title: '😂 Thử thách Cười giòn tan', detail: 'Đứng lên, chống hai tay vào hông như siêu nhân và cười “Ha ha hi hi” 3 tiếng thật to cho bay hết mệt mỏi, rồi uống 2 ngụm nước mát!' },
  { id: 'riddle_pencil', title: '✏️ Đố vui siêu dễ #1', detail: 'Cái gì càng đi làm việc nhiều thì người càng ngắn lại, nhưng lại giúp con viết chữ thật đẹp?', answer: 'Đáp án: Cây bút chì đó con ơi! ✏️' },
  { id: 'color_hunt', title: '🟢 Săn tìm màu sắc trong 15 giây', detail: 'Đứng dậy đi một vòng quanh phòng và chạm tay vào đúng 2 đồ vật màu xanh lá (hoặc màu đỏ giống Cà Chua)!' },
  { id: 'riddle_clock', title: '⏰ Đố vui siêu dễ #2', detail: 'Con gì không có chân mà vẫn chạy đều đặn tíc tắc suốt ngày đêm để nhắc mình giờ học?', answer: 'Đáp án: Cái đồng hồ! ⏰' },
  { id: 'cheek_puff', title: '🍅 Hóa thân thành Quả Cà Chua phồng má', detail: 'Hít một hơi đầy vào hai má cho tròn xoe như quả Cà Chua trong 5 giây rồi thở “phù…” ra thật nhẹ và nói với bố mẹ một câu thật dễ thương!' }
];

const JOURNAL_MOODS = [
  ['happy', '😄 Rất vui'],
  ['proud', '💪 Tự hào'],
  ['calm', '😌 Thoải mái'],
  ['excited', '🤩 Hào hứng'],
  ['tired', '😅 Hơi mệt chút'],
  ['tricky', '🤔 Có bài hơi khó']
];
const JOURNAL_QUESTIONS = [
  {
    id: 'q1_learned',
    label: 'Câu 1',
    question: 'Hôm nay con học được điều gì mới? Có điều gì khiến con thấy mình giỏi hơn hôm qua không?',
    starter: 'Câu 1: '
  },
  {
    id: 'q2_feelings',
    label: 'Câu 2',
    question: 'Hôm nay điều gì làm con vui nhất? Có chuyện gì khiến con buồn hay không vui không? Vì sao vậy con?',
    starter: 'Câu 2: '
  },
  {
    id: 'q3_difficulty',
    label: 'Câu 3',
    question: 'Hôm nay con có gặp khó khăn gì không? Nếu gặp lại chuyện đó vào ngày mai, con muốn làm thế nào?',
    starter: 'Câu 3: '
  }
];

const WEEKDAY_META = [
  { key: 'mon', label: 'Thứ 2', jsDay: 1 },
  { key: 'tue', label: 'Thứ 3', jsDay: 2 },
  { key: 'wed', label: 'Thứ 4', jsDay: 3 },
  { key: 'thu', label: 'Thứ 5', jsDay: 4 },
  { key: 'fri', label: 'Thứ 6', jsDay: 5 },
  { key: 'sat', label: 'Thứ 7', jsDay: 6 }
];
function defaultTimetable() {
  return {
    mon: ['Toán', 'Tiếng Việt', 'Đạo đức', 'Hoạt động trải nghiệm'],
    tue: ['Toán', 'Tiếng Việt', 'Tiếng Anh', 'Tự nhiên và Xã hội'],
    wed: ['Toán', 'Tiếng Việt', 'Âm nhạc', 'Thể dục'],
    thu: ['Toán', 'Tiếng Việt', 'Tiếng Anh', 'Tin học'],
    fri: ['Toán', 'Tiếng Việt', 'Mỹ thuật', 'Khoa học / Lịch sử - Địa lý'],
    sat: ['Ôn tập cuối tuần', 'Đọc sách thiếu nhi']
  };
}

const DEFAULT_FAMILY_PRIZES = [
  '🎁 Chọn 1 món ăn tối yêu thích',
  '📖 Bố mẹ đọc cùng 1 cuốn truyện tranh',
  '🎮 Thêm 20 phút chơi hoặc xem hoạt hình cuối tuần',
  '🚲 Đi công viên hoặc đạp xe cùng bố mẹ',
  '🍦 Một que kem hoặc ly sinh tố mát lành',
  '🌟 Một cái ôm thật chặt & sticker ngôi sao'
];
const WHEEL_COLORS = ['#f5c469', '#8bc9a3', '#f29577', '#94c5e3', '#d6b4e8', '#f7df86', '#a8d59b', '#f2b18d'];
function defaultFamilyAgreement() {
  return {
    rules: 'Con tự xem các nguồn giao bài, hoàn thành hết bài hôm nay và kể lại Nhật ký kì diệu để nhận Điểm Cà Chua hoặc Quay quà may mắn từ bố mẹ.',
    deliveryNote: 'Quà nhỏ trao ngay buổi tối; quà đi chơi hoặc món đặc biệt trao vào cuối tuần.',
    parentName: '',
    childName: '',
    agreedAt: null,
    prizes: [...DEFAULT_FAMILY_PRIZES]
  };
}

function freshState() { return { tasks: [], daily: { date: todayISO(), sources: [], sourceStatus: {}, materials: [], prepBasics: [], prepSubject: '', effort: '', parentAlerts: [], journal: { mood: '', entry: '', updatedAt: null }, tomorrowPrep: { checkedSubjects: [], teacherNote: '' }, rewardOutcome: null, praisedMilestones: [], studyStartedAt: null, finishedAt: null }, rewards: { days: [], coins: 0, outfit: 'plain', items: [], claimed: [] }, tomatoPoints: 0, praiseCounters: { sources_complete: 0, first_task: 0, focus_25m: 0, return_on_time: 0, all_done_before_2130: 0 }, familyAgreement: defaultFamilyAgreement(), timetable: defaultTimetable(), libraryRead: [], journals: [], rewardRules: '', parentNotify: { telegramToken: '', telegramChatId: '', webhookUrl: '' }, studySettings: { focusMinutes: null, breakMinutes: null, sourceLabels: {}, enabledSources: null }, musicEnabled: true, musicTrack: 'piano_rain', breakMusicTrack: 'tomato_dance', breakMusicChosen: false, musicVolume: 70, timer: { phase: 'idle', endAt: null, breakEndedAt: null, taskId: null, remainingMs: 0, resumePhase: null, focusStartedAt: null, recallCount: 0, lastRecallAt: null, parentNotifiedAt: null } }; }
function normalizeState(data) {
  if (!data || typeof data !== 'object') return freshState();
  const base = freshState();
  base.tasks = Array.isArray(data.tasks) ? data.tasks.filter((t) => t && typeof t.id === 'string' && typeof t.title === 'string') : [];
  base.rewardRules = typeof data.rewardRules === 'string' ? data.rewardRules : '';
  base.tomatoPoints = Math.max(0, Number(data.tomatoPoints) || 0);
  if (data.praiseCounters && typeof data.praiseCounters === 'object') {
    Object.keys(base.praiseCounters).forEach((key) => {
      base.praiseCounters[key] = Math.max(0, Number(data.praiseCounters[key]) || 0);
    });
  }
  if (data.familyAgreement && typeof data.familyAgreement === 'object') {
    const ag = data.familyAgreement;
    const prizes = Array.isArray(ag.prizes) ? ag.prizes.map((p) => String(p || '').trim()).filter(Boolean).slice(0, 10) : [];
    base.familyAgreement = {
      rules: typeof ag.rules === 'string' && ag.rules.trim() ? ag.rules : (base.rewardRules || base.familyAgreement.rules),
      deliveryNote: typeof ag.deliveryNote === 'string' ? ag.deliveryNote : base.familyAgreement.deliveryNote,
      parentName: typeof ag.parentName === 'string' ? ag.parentName : '',
      childName: typeof ag.childName === 'string' ? ag.childName : '',
      agreedAt: typeof ag.agreedAt === 'string' ? ag.agreedAt : null,
      prizes: prizes.length >= 2 ? prizes : [...DEFAULT_FAMILY_PRIZES]
    };
  } else if (base.rewardRules) {
    base.familyAgreement.rules = base.rewardRules;
  }
  base.journals = Array.isArray(data.journals) ? data.journals.filter((item) => item && typeof item.date === 'string' && typeof item.entry === 'string') : [];
  if (data.parentNotify && typeof data.parentNotify === 'object') {
    base.parentNotify = {
      telegramToken: typeof data.parentNotify.telegramToken === 'string' ? data.parentNotify.telegramToken : '',
      telegramChatId: typeof data.parentNotify.telegramChatId === 'string' ? data.parentNotify.telegramChatId : '',
      webhookUrl: typeof data.parentNotify.webhookUrl === 'string' ? data.parentNotify.webhookUrl : ''
    };
  }
  if (data.studySettings && typeof data.studySettings === 'object') {
    const st = data.studySettings;
    const labels = {};
    if (st.sourceLabels && typeof st.sourceLabels === 'object') {
      SOURCE_GROUPS.forEach((g) => {
        const val = typeof st.sourceLabels[g.id] === 'string' ? st.sourceLabels[g.id].trim().slice(0, 60) : '';
        if (val) labels[g.id] = val;
      });
    }
    const validIds = new Set(SOURCE_GROUPS.map((g) => g.id));
    const enabled = Array.isArray(st.enabledSources) ? [...new Set(st.enabledSources.filter((id) => validIds.has(id)))] : null;
    base.studySettings = {
      focusMinutes: st.focusMinutes !== null && st.focusMinutes !== undefined && Number.isFinite(Number(st.focusMinutes)) ? clampFocusMinutes(st.focusMinutes) : null,
      breakMinutes: st.breakMinutes !== null && st.breakMinutes !== undefined && Number.isFinite(Number(st.breakMinutes)) ? clampBreakMinutes(st.breakMinutes) : null,
      sourceLabels: labels,
      enabledSources: enabled && enabled.length > 0 ? enabled : null
    };
  }
  base.musicEnabled = data.musicEnabled !== false;
  base.musicTrack = resolveMusicTrackId(data.musicTrack, 'focus');
  base.breakMusicChosen = Boolean(data.breakMusicChosen);
  /* Nhạc giờ nghỉ mặc định là “Cà Chua nhảy múa”; chỉ giữ bài khác khi con đã tự chọn. */
  base.breakMusicTrack = !base.breakMusicChosen && (!data.breakMusicTrack || data.breakMusicTrack === 'ode_to_joy')
    ? 'tomato_dance'
    : resolveMusicTrackId(data.breakMusicTrack, 'break');
  base.musicVolume = Number.isFinite(Number(data.musicVolume)) ? Math.max(0, Math.min(100, Number(data.musicVolume))) : 70;
  if (data.timetable && typeof data.timetable === 'object') {
    const tt = defaultTimetable();
    WEEKDAY_META.forEach(({ key }) => {
      if (Array.isArray(data.timetable[key])) {
        tt[key] = data.timetable[key].map((s) => String(s || '').trim().slice(0, 40)).filter(Boolean);
      }
    });
    base.timetable = tt;
  }
  base.libraryRead = Array.isArray(data.libraryRead) ? [...new Set(data.libraryRead.filter((id) => BOOKS.some((book) => book.id === id)))] : [];
  if (data.rewards && typeof data.rewards === 'object') base.rewards = { days: Array.isArray(data.rewards.days) ? [...new Set(data.rewards.days.filter(validDate))] : [], coins: Math.max(0, Number(data.rewards.coins) || 0), outfit: OUTFITS[data.rewards.outfit] ? data.rewards.outfit : 'plain', items: Array.isArray(data.rewards.items) ? data.rewards.items.filter((x) => x === 'crown') : [], claimed: Array.isArray(data.rewards.claimed) ? data.rewards.claimed.filter((x) => Number.isInteger(x) && x > 0) : [] };
  if (data.daily?.date === todayISO()) {
    const tp = data.daily.tomorrowPrep && typeof data.daily.tomorrowPrep === 'object' ? data.daily.tomorrowPrep : {};
    base.daily = { ...base.daily, ...data.daily, sources: Array.isArray(data.daily.sources) ? data.daily.sources : [], sourceStatus: data.daily.sourceStatus && typeof data.daily.sourceStatus === 'object' ? data.daily.sourceStatus : {}, materials: Array.isArray(data.daily.materials) ? data.daily.materials : [], prepBasics: Array.isArray(data.daily.prepBasics) ? data.daily.prepBasics : [], parentAlerts: Array.isArray(data.daily.parentAlerts) ? data.daily.parentAlerts : [], journal: data.daily.journal && typeof data.daily.journal === 'object' ? { mood: String(data.daily.journal.mood || ''), entry: String(data.daily.journal.entry || ''), updatedAt: data.daily.journal.updatedAt || null } : { mood: '', entry: '', updatedAt: null }, tomorrowPrep: { checkedSubjects: Array.isArray(tp.checkedSubjects) ? tp.checkedSubjects.map((s) => String(s || '').trim()).filter(Boolean) : [], teacherNote: typeof tp.teacherNote === 'string' ? tp.teacherNote.slice(0, 500) : '' }, rewardOutcome: data.daily.rewardOutcome && typeof data.daily.rewardOutcome === 'object' ? data.daily.rewardOutcome : null, praisedMilestones: Array.isArray(data.daily.praisedMilestones) ? data.daily.praisedMilestones : [] };
    if (base.daily.sources.includes('zaloExtra') || base.daily.sources.includes('english')) base.daily.sources.push('extraEnglish');
    CHECK_SOURCES.forEach(([id]) => { if (!['has', 'none', 'off', 'seen'].includes(base.daily.sourceStatus[id]) && base.daily.sources.includes(id)) base.daily.sourceStatus[id] = 'seen'; });
    base.daily.sources = CHECK_SOURCES.filter(([id]) => ['has', 'none', 'off', 'seen'].includes(base.daily.sourceStatus[id])).map(([id]) => id);
  }
  if (data.timer && typeof data.timer === 'object') {
    base.timer = { ...base.timer, ...data.timer };
    if (base.timer.phase === 'focus' && !('focusStartedAt' in data.timer) && Number.isFinite(base.timer.endAt)) base.timer.focusStartedAt = base.timer.endAt - FOCUS_MS;
  }
  return base;
}
function profileStateKey(profileId) {
  return `${PROFILE_STATE_PREFIX}${profileId}`;
}
function profileColorMeta(colorId) {
  return PROFILE_COLORS.find((item) => item.id === colorId) || PROFILE_COLORS[0];
}
function normalizeProfile(raw, index = 0) {
  if (!raw || typeof raw !== 'object') return null;
  const id = String(raw.id || '').trim();
  const name = String(raw.name || '').trim();
  if (!id || !name) return null;
  const grade = Math.min(5, Math.max(1, Math.round(Number(raw.grade) || 4)));
  const avatar = PROFILE_AVATARS.some(([emoji]) => emoji === raw.avatar) ? raw.avatar : PROFILE_AVATARS[index % PROFILE_AVATARS.length][0];
  const color = PROFILE_COLORS.some((c) => c.id === raw.color) ? raw.color : PROFILE_COLORS[index % PROFILE_COLORS.length].id;
  return { id, name: name.slice(0, 40), grade, avatar, color, createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : new Date().toISOString() };
}
function readProfilesList() {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item, idx) => normalizeProfile(item, idx)).filter(Boolean);
  } catch { return []; }
}
function saveProfilesList(list) {
  try {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}
function loadProfileState(profileId) {
  if (!profileId) return freshState();
  try {
    const raw = localStorage.getItem(profileStateKey(profileId));
    if (!raw) return freshState();
    return normalizeState(JSON.parse(raw));
  } catch { return freshState(); }
}
function saveProfileState(profileId, profileState) {
  if (!profileId) return false;
  localStorage.setItem(profileStateKey(profileId), JSON.stringify(profileState));
  return true;
}
function activeProfile() {
  return profiles.find((p) => p.id === activeProfileId) || null;
}
function readProfileSnapshot(profileId) {
  if (profileId === activeProfileId && state) return state;
  return loadProfileState(profileId);
}
function applyProfileTheme(profile) {
  const palette = profileColorMeta(profile?.color);
  const root = document.documentElement;
  const little = isLittleKidMode(profile);
  if (root?.style) {
    root.style.setProperty('--green', palette.accent);
    root.style.setProperty('--green-dark', palette.dark);
    root.style.setProperty('--profile-soft', palette.soft);
  }
  root?.classList?.toggle('mode-little-kid', little);
  document.body?.classList?.toggle('mode-little-kid', little);
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute('content', palette.soft);
}
function bootstrapProfiles() {
  let list = readProfilesList();
  let activeId = null;
  let renameId = null;
  if (list.length === 0) {
    try {
      const legacyRaw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        const parsedLegacy = JSON.parse(legacyRaw);
        if (parsedLegacy && typeof parsedLegacy === 'object') {
          const migratedState = normalizeState(parsedLegacy);
          const migratedProfile = {
            id: 'be-1',
            name: 'Bé 1',
            grade: 4,
            avatar: '🐱',
            color: 'green',
            createdAt: new Date().toISOString()
          };
          saveProfileState(migratedProfile.id, migratedState);
          list = [migratedProfile];
          saveProfilesList(list);
          localStorage.setItem(ACTIVE_PROFILE_KEY, migratedProfile.id);
          activeId = migratedProfile.id;
          renameId = migratedProfile.id;
          /* Giữ nguyên STORAGE_KEY (porodomo-stempetition-v1) làm bản sao lưu. */
        }
      }
    } catch { /* Không đọc được dữ liệu cũ thì bỏ qua để tạo hồ sơ mới sạch sẽ. */ }
  }
  if (list.length > 0 && !activeId) {
    const savedActive = localStorage.getItem(ACTIVE_PROFILE_KEY);
    activeId = list.some((p) => p.id === savedActive) ? savedActive : list[0].id;
    try { localStorage.setItem(ACTIVE_PROFILE_KEY, activeId); } catch { /* Bỏ qua lỗi ghi bộ nhớ tạm. */ }
  }
  return {
    profiles: list,
    activeProfileId: activeId,
    pendingMigrationRenameId: renameId,
    state: activeId ? loadProfileState(activeId) : freshState()
  };
}
const _boot = bootstrapProfiles();
let profiles = _boot.profiles;
let activeProfileId = _boot.activeProfileId;
let pendingMigrationRenameId = _boot.pendingMigrationRenameId;
let state = _boot.state;
applyProfileTheme(activeProfile());

let editingId = null;
let currentTab = 'summary';
let currentFilter = 'open';
let currentPrepSubject = 'all';
let prepDialogTaskId = null;
let currentBreakActivity = 'exercise';
let eyeStepIndex = 0;
let exerciseStepIndex = 0;
let exerciseRemainingSec = EXERCISE_TOTAL_SEC;
let exerciseVoiceEnabled = true;
let eyeLastSpokenStep = -1;
let exerciseLastSpokenStep = -1;
let exerciseMusicStep = 0;
let challengeIndex = 0;
let challengeAnswerShown = false;
let breakActivityPlaying = false;
let breakActivityTick = 0;
let stageMountedOnce = false;
let toastTimer = null;
let audioContext = null;
let userHasInteracted = false;
let musicPreviewTrackId = null;
let musicEngine = null;
let musicDuckTimer = null;
let musicDuckUntil = 0;
let musicStep = 0;
let breakWarningForEndAt = null;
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
let captureAbortController = null;
let journalRecognition = null;
let selectedJournalQuestionId = null;
let selectedTimetableDay = null;
let reviewDraft = null;
let rewardTaskId = null;
let wheelRotation = 0;
let wheelSpinning = false;
let heroTomatoIndex = 0;
let companionOverride = null;
let companionTimer = null;
let pickerAllowCancel = false;
let profileFormState = { mode: 'create', profileId: null, grade: 4, avatar: '🐱', color: 'green', fromPicker: false };
let pendingSwitchTargetId = null;
let deleteTargetProfileId = null;
let deleteConfirmStep = 1;
let timerPostCompleteSuggestion = null;
let activeTtsButton = null;

const HERO_TOMATO_LINES = [
  ['smile', 'Cố lên nào bạn ơi, mình làm từng chút một là xong hết!'],
  ['laugh', 'Chạm vào Cà Chua là nạp thêm 100% năng lượng vui vẻ đấy! 🍅'],
  ['focused', 'Chọn bài trên Bản đồ chặng bay để chuẩn bị đúng môn cần học nha!'],
  ['laugh', 'Làm xong bài nhớ kể chuyện với Phóng viên Cà Chua để nhận thưởng nhé! 🏆'],
  ['relaxed', 'Học xong một phiên mình ghé Góc giải lao tập thể dục 1.5 phút nhé! ☕']
];

const PRAISE_POOLS = {
  sources_complete: [
    'Tuyệt vời! Con đã kiểm tra cẩn thận từng nơi cô giao bài.',
    'Cà Chua khen con rất chu đáo khi rà soát đủ mọi nguồn bài!',
    'Con thật chăm chỉ và kỹ lưỡng, không bỏ sót nơi giao bài nào!',
    'Tốt lắm! Nhờ tập trung kiểm tra hết nguồn, giờ con đã chủ động rồi.'
  ],
  first_task: [
    'Hoan hô! Con đã hoàn thành bài đầu tiên bằng sự tập trung tuyệt vời!',
    'Cà Chua rất tự hào vì con đã kiên trì làm trọn vẹn bài đầu tiên!',
    'Khởi đầu thật vững vàng! Sự cố gắng của con ở bài đầu rất đáng khen.',
    'Tuyệt lắm! Con đã ngồi bàn học chăm chỉ và chinh phục xong bài đầu tiên!'
  ],
  focus_25m: [
    'Tuyệt đỉnh! Con đã giữ sự tập trung suốt hai lăm phút liền!',
    'Cà Chua nể phục sự kiên trì của con trong hai lăm phút vừa qua!',
    'Con học rất chăm chú và bền bỉ suốt trọn vẹn một phiên học!',
    'Thật đáng khen! Hai lăm phút tập trung sâu giúp kiến thức ở lại thật lâu.'
  ],
  return_on_time: [
    'Hoan hô! Con quay lại bàn học thật đúng giờ và rất có kỷ luật!',
    'Cà Chua khen con biết giữ lời hẹn, nghỉ xong là quay lại học ngay!',
    'Tuyệt vời! Tinh thần tự giác quay lại đúng lúc của con rất đáng tự hào!',
    'Đúng giờ lắm bạn nhỏ ơi! Con đã sẵn sàng tập trung cho phiên tiếp theo!'
  ],
  all_done_before_2130: [
    'Xuất sắc! Con đã kiên trì hoàn thành hết mọi bài trước 21 giờ 30!',
    'Cà Chua chúc mừng con! Nhờ tập trung đều đặn, con đã xong hết bài rồi!',
    'Thật tự hào! Con đã nỗ lực hết mình để hoàn tất toàn bộ bài hôm nay!',
    'Tuyệt vời quá! Con đã chăm chỉ chinh phục trọn vẹn kế hoạch tối nay!'
  ]
};

function normalizeTomatoExpression(mood) {
  if (mood === 'laugh' || mood === 'celebrate') return 'laugh';
  if (mood === 'surprised') return 'surprised';
  if (mood === 'focused' || mood === 'run' || mood === 'sprint' || mood === 'interview') return 'focused';
  if (mood === 'relaxed' || mood === 'rest') return 'relaxed';
  if (mood === 'calling') return 'calling';
  if (mood === 'worried') return 'worried';
  return 'smile';
}

function tomatoSvg(mood = 'smile', options = {}) {
  const validMoods = ['smile', 'laugh', 'surprised', 'focused', 'relaxed', 'wave', 'happy', 'run', 'sprint', 'rest', 'calling', 'worried', 'celebrate', 'interview'];
  const rawMood = validMoods.includes(mood) ? mood : 'smile';
  const expr = normalizeTomatoExpression(rawMood);
  const extraClass = options.extraClass ? ` ${options.extraClass}` : '';
  const prop = options.prop || (expr === 'relaxed' ? 'cup' : '');
  const showSweat = rawMood === 'sprint' || rawMood === 'worried';

  let eyes = `
    <circle cx="49" cy="69" r="8.2" fill="#fff"/>
    <circle cx="79" cy="69" r="8.2" fill="#fff"/>
    <g class="tomato-pupil">
      <circle cx="50" cy="69" r="4.6" fill="#3a1c19"/>
      <circle cx="80" cy="69" r="4.6" fill="#3a1c19"/>
      <circle cx="51.8" cy="67" r="1.7" fill="#fff"/>
      <circle cx="81.8" cy="67" r="1.7" fill="#fff"/>
    </g>`;
  let brows = `
    <path d="M41 58q8-4 15 0" fill="none" stroke="#6c231b" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M72 58q8-4 15 0" fill="none" stroke="#6c231b" stroke-width="2.6" stroke-linecap="round"/>`;
  let mouth = `<path d="M53 84c6 7 16 7 22 0" fill="none" stroke="#461e1a" stroke-width="3.8" stroke-linecap="round"/>`;

  if (expr === 'relaxed') {
    eyes = `
      <path d="M41 69q8 7 16 0" fill="none" stroke="#461e1a" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M71 69q8 7 16 0" fill="none" stroke="#461e1a" stroke-width="3.5" stroke-linecap="round"/>`;
    brows = `
      <path d="M42 58q7-3 14 0" fill="none" stroke="#6c231b" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>
      <path d="M72 58q7-3 14 0" fill="none" stroke="#6c231b" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>`;
    mouth = `<path d="M55 83c5 5 13 5 18 0" fill="none" stroke="#461e1a" stroke-width="3.5" stroke-linecap="round"/>`;
  } else if (expr === 'focused') {
    eyes = `
      <circle cx="49" cy="69" r="8" fill="#fff"/>
      <circle cx="79" cy="69" r="8" fill="#fff"/>
      <g class="tomato-pupil">
        <circle cx="51" cy="69" r="4.5" fill="#3a1c19"/>
        <circle cx="81" cy="69" r="4.5" fill="#3a1c19"/>
        <circle cx="52.5" cy="67.2" r="1.6" fill="#fff"/>
        <circle cx="82.5" cy="67.2" r="1.6" fill="#fff"/>
      </g>`;
    brows = `
      <path d="M40 56l16 5" fill="none" stroke="#5b1b14" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M88 56l-16 5" fill="none" stroke="#5b1b14" stroke-width="3.2" stroke-linecap="round"/>`;
    mouth = rawMood === 'sprint'
      ? `<path d="M53 84c7 8 15 8 22 0z" fill="#6d1e1c" stroke="#461e1a" stroke-width="2.4" stroke-linejoin="round"/>`
      : `<path d="M56 85h16" fill="none" stroke="#461e1a" stroke-width="3.4" stroke-linecap="round"/>`;
  } else if (expr === 'surprised') {
    eyes = `
      <circle cx="48" cy="69" r="9.6" fill="#fff" stroke="#6c231b" stroke-width="1.6"/>
      <circle cx="80" cy="69" r="9.6" fill="#fff" stroke="#6c231b" stroke-width="1.6"/>
      <g class="tomato-pupil">
        <circle cx="48" cy="69" r="3.4" fill="#3a1c19"/>
        <circle cx="80" cy="69" r="3.4" fill="#3a1c19"/>
        <circle cx="49.5" cy="67.5" r="1.3" fill="#fff"/>
        <circle cx="81.5" cy="67.5" r="1.3" fill="#fff"/>
      </g>`;
    brows = `
      <path d="M40 54q8-7 16-2" fill="none" stroke="#6c231b" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M72 52q8-5 16 2" fill="none" stroke="#6c231b" stroke-width="2.8" stroke-linecap="round"/>`;
    mouth = `<ellipse cx="64" cy="87" rx="7" ry="8.5" fill="#6d1e1c" stroke="#461e1a" stroke-width="2.6"/>`;
  } else if (expr === 'calling') {
    brows = `
      <path d="M41 56q8-5 15-1" fill="none" stroke="#6c231b" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M72 55q8-4 15 1" fill="none" stroke="#6c231b" stroke-width="2.8" stroke-linecap="round"/>`;
    mouth = `<ellipse cx="64" cy="86" rx="8.5" ry="7" fill="#701e1c" stroke="#461e1a" stroke-width="2.6"/>`;
  } else if (expr === 'worried') {
    brows = `
      <path d="M40 60l14-4" fill="none" stroke="#6c231b" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M88 60l-14-4" fill="none" stroke="#6c231b" stroke-width="2.8" stroke-linecap="round"/>`;
    mouth = `<path d="M53 87q5-5 11 0t11 0" fill="none" stroke="#461e1a" stroke-width="3.2" stroke-linecap="round"/>`;
  } else if (expr === 'laugh') {
    eyes = `
      <path d="M41 71q8-10 16 0" fill="none" stroke="#461e1a" stroke-width="4" stroke-linecap="round"/>
      <path d="M71 71q8-10 16 0" fill="none" stroke="#461e1a" stroke-width="4" stroke-linecap="round"/>`;
    brows = `
      <path d="M42 54q7-5 14 0" fill="none" stroke="#6c231b" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M72 54q7-5 14 0" fill="none" stroke="#6c231b" stroke-width="2.6" stroke-linecap="round"/>`;
    mouth = `<path d="M46 80c8 17 28 17 36 0z" fill="#741f1c" stroke="#461e1a" stroke-width="2.6" stroke-linejoin="round"/><path d="M54 90c6 4 14 4 20 0" fill="#ff948a"/>`;
  }

  let rightProp = '';
  let reporterHeadgear = '';
  if (prop === 'mic' || prop === 'interview_mic') {
    rightProp = prop === 'interview_mic'
      ? `
      <g transform="translate(101 53) rotate(-26)">
        <rect x="-2.5" y="10" width="5.5" height="20" rx="2.7" fill="#334155"/>
        <circle cx="0" cy="6" r="8" fill="#1e293b" stroke="#ffd452" stroke-width="2.4"/>
        <line x1="-6" y1="6" x2="6" y2="6" stroke="#94a3b8" stroke-width="1.3"/>
      </g>`
      : `
      <g transform="translate(103 60) rotate(-18)">
        <rect x="-2" y="8" width="5" height="16" rx="2.5" fill="#465750"/>
        <circle cx=".5" cy="5" r="6.5" fill="#2d443b" stroke="#f7d87d" stroke-width="2"/>
      </g>`;
    if (prop === 'interview_mic') {
      reporterHeadgear = `
      <g transform="translate(46 21) rotate(-7)">
        <rect x="0" y="6" width="38" height="14" rx="5" fill="#1f755d" stroke="#155442" stroke-width="2"/>
        <rect x="18" y="17" width="28" height="5" rx="2.5" fill="#155442"/>
        <rect x="5" y="9" width="16" height="7" rx="2" fill="#fffefa"/>
        <text x="13" y="14.5" font-size="5.2" font-weight="900" text-anchor="middle" fill="#b93e2e">PRESS</text>
      </g>`;
    }
  } else if (prop === 'cup') {
    rightProp = `
      <g transform="translate(99 72)">
        <rect x="0" y="4" width="15" height="13" rx="4" fill="#fffefa" stroke="#5d4234" stroke-width="2.2"/>
        <path d="M15 7c4 0 4 6 0 6" fill="none" stroke="#5d4234" stroke-width="2.2"/>
        <path d="M4 0q2-4 0-6M10 0q2-4 0-6" fill="none" stroke="#8fb39b" stroke-width="1.8" stroke-linecap="round"/>
      </g>`;
  } else if (prop === 'trophy') {
    rightProp = `
      <g transform="translate(101 52)">
        <polygon points="8,0 10.5,5.5 16.5,6.2 12,10.2 13.2,16 8,13 2.8,16 4,10.2 -0.5,6.2 5.5,5.5" fill="#ffd452" stroke="#c9801d" stroke-width="1.5"/>
      </g>`;
  }

  return `<svg class="tomato-svg tomato-mood-${rawMood} tomato-expr-${expr}${extraClass}" viewBox="0 0 128 128" aria-hidden="true">
    <g class="tomato-whole">
      <g class="tomato-arm-left">
        <path d="M29 73c-9-2-15 4-15 10" fill="none" stroke="#c74331" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="14" cy="83" r="4.8" fill="#ea604a" stroke="#b93e2e" stroke-width="2"/>
      </g>
      <g class="tomato-arm-right">
        <path d="M99 73c9-4 15-10 16-16" fill="none" stroke="#c74331" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="115" cy="56" r="4.8" fill="#ea604a" stroke="#b93e2e" stroke-width="2"/>
        ${rightProp}
      </g>
      <path d="M64 36c-14-7-33-4-41 13-10 19-2 45 14 56 9 7 20 8 27 5 8 4 21 2 29-5 16-11 23-37 12-56-9-16-27-19-41-13Z" fill="#ef5b43" stroke="#be3f2f" stroke-width="3.2"/>
      <path d="M62 40c-9-7-20-6-27 2-8 10-10 29-4 43" fill="none" stroke="#ff8e75" stroke-width="5" stroke-linecap="round" opacity=".75"/>
      <path d="M66 37c-4-11-1-19 8-25" fill="none" stroke="#24694c" stroke-width="7" stroke-linecap="round"/>
      <path d="M65 42C53 36 46 27 48 19c9 0 15 7 18 16 3-11 13-18 23-17 0 10-8 18-18 22 10-2 20 1 25 9-10 4-23 1-30-7-9 10-22 12-33 6 7-7 18-11 32-6Z" fill="#2f8e64" stroke="#226648" stroke-width="2.2" stroke-linejoin="round"/>
      ${reporterHeadgear}
      ${brows}
      ${eyes}
      <ellipse cx="38" cy="80" rx="5.8" ry="3.4" fill="#ff9f8e" opacity="${expr === 'laugh' ? '.95' : '.82'}"/>
      <ellipse cx="90" cy="80" rx="5.8" ry="3.4" fill="#ff9f8e" opacity="${expr === 'laugh' ? '.95' : '.82'}"/>
      ${mouth}
      ${showSweat ? '<path class="tomato-sweat" d="M97 46c3 5 4 8 4 10a4 4 0 1 1-8 0c0-2 1-5 4-10Z" fill="#7dd3fc" stroke="#2b7da3" stroke-width="1.5"/>' : ''}
      ${expr === 'surprised' ? '<text x="103" y="34" font-size="20" font-weight="900" fill="#d9532f">!</text>' : ''}
      ${expr === 'laugh' ? '<circle cx="24" cy="34" r="3" fill="#ffd452"/><circle cx="106" cy="32" r="3.4" fill="#ffd452"/><circle cx="112" cy="46" r="2.2" fill="#74c69d"/>' : ''}
    </g>
  </svg>`;
}
function mountTomato(el, mood = 'smile', options = {}) {
  if (!el) return;
  const key = `${mood}|${options.extraClass || ''}|${options.prop || ''}`;
  if (el.dataset.tomatoKey === key) return;
  el.dataset.tomatoKey = key;
  el.innerHTML = tomatoSvg(mood, options);
}
function stepCompanionDefault() {
  const t = state.timer || {};
  if (currentTab === 'summary') return { mood: 'smile', text: 'Mình đi tổng hợp BTVN nào!' };
  if (currentTab === 'priority') return { mood: 'focused', text: 'Xem Bản đồ chặng bay để chọn môn học ngay thôi!' };
  if (currentTab === 'timer') {
    if (t.phase === 'focus') return { mood: 'focused', text: 'Học hành hăng say cùng nhạc nhẹ nào!' };
    if (t.phase === 'break') return { mood: 'relaxed', text: 'Đang giờ nghỉ — sang Góc giải lao vận động nhé!' };
    if (t.phase === 'ready') return { mood: 'surprised', text: 'Hết giờ nghỉ rồi, quay lại bàn học thôi!' };
    return { mood: 'smile', text: 'Sẵn sàng bấm Bắt đầu học hành hăng say!' };
  }
  if (currentTab === 'break') return { mood: 'relaxed', text: 'Tập thể dục 1.5 phút hoặc chơi thử thách vui nhé!' };
  if (currentTab === 'journal') return { mood: 'interview', text: 'Phóng viên Cà Chua đưa mic cho con kể chuyện nè!' };
  if (currentTab === 'reward') return { mood: 'laugh', text: 'Hoan hô! Vào Góc khen thưởng nhận quà thôi!' };
  if (currentTab === 'agreement') return { mood: 'smile', text: 'Cả nhà cùng chọn quà vòng quay nhé!' };
  if (currentTab === 'library') return { mood: 'relaxed', text: 'Đọc truyện thư giãn cùng mình nhé!' };
  if (currentTab === 'wardrobe') return { mood: 'smile', text: 'Chọn đồ mới cho Cà Chua nha!' };
  if (currentTab === 'parent') return { mood: 'smile', text: 'Góc dành cho bố mẹ xem nhanh tiến độ của con!' };
  return { mood: 'smile', text: 'Cùng Cà Chua học thật vui!' };
}
function renderCompanion() {
  const wrap = $('#tomatoCompanion');
  const bubble = $('#tomatoCompanionBubble');
  const face = $('#tomatoCompanionFace');
  if (!wrap || !bubble || !face) return;
  const greetingOpen = !$('#greetingOverlay')?.classList.contains('hidden');
  const pickerOpen = !$('#profilePickerOverlay')?.classList.contains('hidden');
  wrap.classList.toggle('hidden', greetingOpen || pickerOpen);
  const active = companionOverride || stepCompanionDefault();
  bubble.textContent = active.text;
  const isAlert = active.kind === 'alert' || active.mood === 'surprised';
  const isPraise = active.kind === 'praise' || active.mood === 'laugh';
  bubble.classList.toggle('is-alert', isAlert);
  bubble.classList.toggle('is-praise', isPraise);
  wrap.classList.toggle('is-alert-box', isAlert);
  wrap.classList.toggle('is-praise-box', isPraise);
  mountTomato(face, active.mood, { prop: active.mood === 'relaxed' ? 'cup' : active.mood === 'interview' ? 'interview_mic' : '' });
}
function showCompanionMessage(text, mood = 'smile', kind = 'info', durationMs = 4200) {
  companionOverride = { text, mood, kind };
  clearTimeout(companionTimer);
  renderCompanion();
  companionTimer = setTimeout(() => {
    companionOverride = null;
    renderCompanion();
  }, durationMs);
}
function todayEarnedStars() {
  const today = todayISO();
  return state.tasks.filter((task) => task.done && completedDay(task) === today).length;
}
function renderTodayStars() {
  const el = $('#todayStarsCount');
  if (el) el.textContent = String(todayEarnedStars());
}
function launchConfetti() {
  const layer = $('#confettiLayer');
  if (!layer) return;
  const colors = ['#ef5b43', '#ffd452', '#2f8e64', '#56b4e9', '#f48fb1', '#a8d59b'];
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < 56; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    const size = 7 + Math.random() * 7;
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.width = `${size}px`;
    piece.style.height = `${size * (0.6 + Math.random() * 0.8)}px`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty('--dx', `${(Math.random() - 0.5) * 220}px`);
    piece.style.setProperty('--rot', `${(Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 540)}deg`);
    piece.style.animationDuration = `${1.7 + Math.random() * 1.1}s`;
    piece.style.animationDelay = `${Math.random() * 0.25}s`;
    fragment.appendChild(piece);
    setTimeout(() => piece.remove(), 3100);
  }
  layer.appendChild(fragment);
}
function flyStarToHeader(originEl = null) {
  const badge = $('#todayStarsBadge');
  if (!badge) return;
  const target = badge.getBoundingClientRect();
  const originRect = originEl?.getBoundingClientRect?.();
  const startX = originRect && originRect.width ? originRect.left + originRect.width / 2 : window.innerWidth / 2;
  const startY = originRect && originRect.height ? originRect.top + originRect.height / 2 : window.innerHeight * 0.52;
  const endX = target.left + target.width / 2;
  const endY = target.top + target.height / 2;
  const star = document.createElement('div');
  star.className = 'flying-star';
  star.textContent = '⭐';
  star.style.left = `${startX - 16}px`;
  star.style.top = `${startY - 16}px`;
  document.body.appendChild(star);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      star.style.transform = `translate3d(${endX - startX}px, ${endY - startY}px, 0) scale(.65) rotate(360deg)`;
      star.style.opacity = '.2';
    });
  });
  setTimeout(() => {
    star.remove();
    badge.classList.add('is-star-pop');
    setTimeout(() => badge.classList.remove('is-star-pop'), 450);
  }, 850);
}
function celebrateTaskCompletion(originEl = null) {
  unlockAudio();
  warningChime();
  setTimeout(bell, 160);
  launchConfetti();
  flyStarToHeader(originEl);
  showCompanionMessage('Hoan hô! Cà Chua cười thật to vì sự cố gắng của con!', 'laugh', 'praise', 4500);
  const avatar = $('#heroTomatoAvatar');
  const bubble = $('#heroTomatoBubble');
  if (avatar && bubble) {
    bubble.textContent = 'Hoan hô! Con vừa hoàn thành thêm một bài thật chăm chỉ! ⭐';
    mountTomato(avatar, 'laugh', { prop: 'trophy' });
  }
}
function triggerTomatoPraise(key, repeatable = false) {
  const pool = PRAISE_POOLS[key];
  if (!pool?.length) return false;
  state.daily.praisedMilestones ||= [];
  if (!repeatable && state.daily.praisedMilestones.includes(key)) return false;
  if (!repeatable) state.daily.praisedMilestones.push(key);
  state.praiseCounters ||= { sources_complete: 0, first_task: 0, focus_25m: 0, return_on_time: 0, all_done_before_2130: 0 };
  const idx = Number(state.praiseCounters[key]) || 0;
  const message = pool[idx % pool.length];
  state.praiseCounters[key] = (idx + 1) % pool.length;
  persist();
  showCompanionMessage(message, 'laugh', 'praise', 5800);
  const avatar = $('#heroTomatoAvatar');
  const bubble = $('#heroTomatoBubble');
  if (avatar && bubble) {
    bubble.textContent = message;
    mountTomato(avatar, 'laugh', { prop: 'trophy' });
  }
  return true;
}
function checkSourcesMilestone(wasResolved) {
  if (!wasResolved && sourcesResolved()) {
    triggerTomatoPraise('sources_complete', false);
  }
}
function renderHeroStepDots() {
  const wrap = $('#heroStepDots');
  if (!wrap) return;
  const steps = [
    ['summary', '1', '🗂️', 'Tổng hợp BTVN'],
    ['priority', '2', '🗺️', 'Sắp xếp BTVN'],
    ['timer', '3', '🍅', 'Học hành hăng say'],
    ['break', '4', '☕', 'Góc giải lao'],
    ['journal', '5', '🎤', 'Nhật ký kì diệu'],
    ['reward', '6', '🏆', 'Góc khen thưởng'],
    ['parent', '7', '💛', 'Dành cho bố mẹ']
  ];
  const activeIdx = Math.max(0, steps.findIndex(([id]) => id === currentTab));
  wrap.innerHTML = steps.map(([id, num, ico, label], idx) => {
    const done = idx < activeIdx || (id === 'summary' && sourcesResolved()) || (id === 'journal' && Boolean(state.daily.journal?.entry)) || (id === 'reward' && Boolean(state.daily.rewardOutcome));
    const active = id === currentTab;
    return `<span class="hero-step-dot ${active ? 'is-active' : done ? 'is-done' : ''}" title="${num}. ${esc(label)}"><i>${done && !active ? '✓' : ico}</i><span>${num}. ${esc(label)}</span></span>`;
  }).join('');
}
function renderHeroTomato() {
  const avatar = $('#heroTomatoAvatar');
  const bubble = $('#heroTomatoBubble');
  if (!avatar || !bubble) return;
  const [mood, line] = HERO_TOMATO_LINES[heroTomatoIndex % HERO_TOMATO_LINES.length];
  bubble.textContent = line;
  mountTomato(avatar, mood, { prop: mood === 'relaxed' ? 'cup' : mood === 'laugh' ? 'trophy' : '' });
  renderHeroStepDots();
}
function setCaptureReading(reading, label = '🧺 Cà Chua đang gom bài...', showSkip = reading) {
  captureImagePending = reading;
  $('#captureContinue').disabled = reading;
  $('#captureContinue').textContent = reading ? label : '✅ Xong! Cà Chua gom bài →';
  $('#captureSkipRead').classList.toggle('hidden', !showSkip);
}

function speakVietnamese(text, manual = false, buttonEl = null) {
  const synth = window.speechSynthesis;
  const Utterance = window.SpeechSynthesisUtterance;
  if (!synth || !Utterance) { if (manual) toast('Trình duyệt này chưa đọc được giọng nói.'); return; }
  const cleanText = String(text || '').replace(/\s+/g, ' ').trim();
  if (!cleanText) return;
  if (activeTtsButton && activeTtsButton === buttonEl && synth.speaking) {
    synth.cancel();
    activeTtsButton.classList.remove('is-speaking');
    activeTtsButton = null;
    return;
  }
  if (activeTtsButton) {
    activeTtsButton.classList.remove('is-speaking');
    activeTtsButton = null;
  }
  try {
    synth.cancel();
    const message = new Utterance(cleanText);
    message.lang = 'vi-VN';
    message.rate = 0.96;
    message.pitch = 1.12;
    const vietnameseVoice = (synth.getVoices?.() || []).find((voice) => voice.lang?.toLowerCase().startsWith('vi'));
    if (vietnameseVoice) message.voice = vietnameseVoice;
    if (buttonEl) {
      activeTtsButton = buttonEl;
      buttonEl.classList.add('is-speaking');
      const clearBtn = () => {
        if (activeTtsButton === buttonEl) {
          buttonEl.classList.remove('is-speaking');
          activeTtsButton = null;
        }
      };
      message.onend = clearBtn;
      message.onerror = clearBtn;
    }
    duckBackgroundMusic(2000);
    synth.speak(message);
  } catch {
    if (buttonEl) buttonEl.classList.remove('is-speaking');
    activeTtsButton = null;
    if (manual) toast('Không phát được tiếng nói. Con có thể đọc trên màn hình nhé.');
  }
}
function extractSpeakableText(el) {
  if (!el) return '';
  const clone = el.cloneNode(true);
  clone.querySelectorAll?.('.tts-speak-btn')?.forEach((btn) => btn.remove());
  return (clone.textContent || '').replace(/\s+/g, ' ').trim();
}
function setTextPreserveTts(el, nextText) {
  if (!el) return;
  const normalized = String(nextText ?? '');
  const trimmed = normalized.replace(/\s+/g, ' ').trim();
  const existingBtn = [...(el.children || [])].find((child) => child.classList?.contains('tts-speak-btn'));
  if (el.firstChild?.nodeType === 3 && el.firstChild.nodeValue === normalized && [...el.children].every((child) => child.classList?.contains('tts-speak-btn'))) {
    return;
  }
  if (extractSpeakableText(el) === trimmed && [...el.children].every((child) => child.classList?.contains('tts-speak-btn'))) {
    return;
  }
  el.textContent = normalized;
  if (existingBtn && isLittleKidMode() && trimmed) el.appendChild(existingBtn);
}
function syncLittleKidVoiceButtons() {
  const little = isLittleKidMode();
  if (!little) {
    $$('[data-tts-auto="1"]').forEach((btn) => btn.remove());
    return;
  }
  const selectors = [
    '.hero-copy h1',
    '.hero-sub',
    '#summaryPanel .summary-intro h2',
    '#summaryNotice',
    '#priorityPanel .priority-intro h2',
    '#priorityPanel .priority-intro > p:not(.eyebrow)',
    '#priorityAlert',
    '.flight-stage-head h3',
    '#taskPrepTitle',
    '#taskPrepTaskName',
    '#taskPrepAlert',
    '#timerTitle',
    '#sceneCaption',
    '#timerTask',
    '#timerPrepText',
    '#timerRecallTitle',
    '#timerRecallText',
    '#timerNextSuggestion > div',
    '#breakSoonBanner',
    '#breakPanel .break-intro h2',
    '#breakPanel .break-intro p:not(.eyebrow)',
    '#breakRecallHeading',
    '#breakRecallMessage',
    '#breakActivitiesTitle',
    '.activity-guide-card',
    '.challenge-box strong',
    '#journalPanel .journal-intro h2',
    '#journalPanel .journal-intro p:not(.eyebrow)',
    '#journalQuestionTitle',
    '#journalGateAlert',
    '#journalPanel .section-heading h3',
    '#journalTomatoReply',
    '#rewardPanel .reward-hero-intro h2',
    '#rewardPanel .reward-hero-intro p:not(.eyebrow)',
    '#rewardPanel .section-heading h3',
    '#rewardTomatoPraise h3',
    '#rewardTomatoPraise p.muted',
    '#agreementPanel .agreement-intro h2',
    '#agreementPanel .agreement-intro p:not(.eyebrow)',
    '#libraryPanel .library-intro h2',
    '#libraryPanel .library-intro > p:not(.eyebrow)',
    '#libraryBooks .book-card-body h3',
    '#libraryBooks .book-card-body > p:not(.eyebrow)',
    '#wardrobePanel h2',
    '#wardrobeHint',
    '#upcomingPanel h2',
    '#upcomingPanel p.muted',
    '#bookTrait',
    '#bookTitle',
    '#bookPage',
    '#bookReflection',
    '#sourceDetailTitle',
    '#sourceDetailDialog .book-reader > p.muted',
    '#sourceDetailHint',
    '#profilePickerTitle',
    '#profilePickerOverlay .profile-picker-head p.muted',
    '#timetableDialogTitle'
  ];
  selectors.forEach((selector) => {
    $$(selector).forEach((el) => {
      if (!el || el.classList?.contains('hidden')) return;
      const text = extractSpeakableText(el);
      if (!text) return;
      let btn = [...(el.children || [])].find((child) => child.classList?.contains('tts-speak-btn'));
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tts-speak-btn';
        btn.dataset.ttsAuto = '1';
        btn.setAttribute('aria-label', 'Nghe đọc tiếng Việt');
        btn.title = 'Nghe đọc tiếng Việt';
        btn.textContent = '🔊';
        el.appendChild(btn);
      }
    });
  });
}
function speakGreeting(manual = false) {
  const greetingText = $('#greetingText')?.textContent?.replace(/\s+/g, ' ').trim() || 'Chào bạn nhỏ! Cùng Cà Chua học thật vui nhé!';
  speakVietnamese(greetingText, manual);
}
function closeGreeting() {
  clearTimeout(greetingVoiceTimer);
  const overlay = $('#greetingOverlay');
  if (overlay.classList.contains('hidden') || overlay.classList.contains('is-leaving')) return;
  overlay.classList.add('is-leaving');
  setTimeout(() => {
    overlay.classList.add('hidden');
    document.body.classList.remove('greeting-active');
    renderCompanion();
    if (profiles.length === 0 || profiles.length > 1) {
      openProfilePicker({ allowCancel: false });
      return;
    }
    if (pendingMigrationRenameId) {
      const targetId = pendingMigrationRenameId;
      pendingMigrationRenameId = null;
      openProfileForm('migrate-rename', targetId);
      return;
    }
    $('#headerMenuBtn')?.focus();
  }, 300);
}
function showGreeting() {
  const overlay = $('#greetingOverlay');
  mountTomato($('#greetingTomatoSlot'), 'smile');
  overlay.classList.remove('hidden', 'is-leaving');
  document.body.classList.add('greeting-active');
  renderCompanion();
  $('#greetingEnter').focus();
  greetingVoiceTimer = setTimeout(() => speakGreeting(false), 1150);
}

function sourceOptionsHTML(includeExtraSource = null) {
  const activeGroups = activeSourceGroups();
  const usedIds = new Set();
  const items = [];
  activeGroups.forEach((g) => {
    if (!usedIds.has(g.addSource)) {
      usedIds.add(g.addSource);
      items.push([g.addSource, groupDisplayTitle(g)]);
    }
  });
  SOURCES.forEach(([id, label]) => {
    if (!usedIds.has(id) && (id === 'book' || id === 'other' || id === includeExtraSource)) {
      usedIds.add(id);
      items.push([id, sourceName(id)]);
    }
  });
  return items.map(([id, name]) => `<option value="${esc(id)}">${esc(name)}</option>`).join('');
}
function refreshSourceSelectOptions(includeExtraSource = null) {
  const taskSelect = $('#taskSource');
  const captureSelect = $('#captureSource');
  if (taskSelect) {
    const prev = taskSelect.value;
    taskSelect.innerHTML = sourceOptionsHTML(includeExtraSource || prev);
    if (prev && [...taskSelect.options].some((o) => o.value === prev)) taskSelect.value = prev;
  }
  if (captureSelect) {
    const prev = captureSelect.value;
    captureSelect.innerHTML = sourceOptionsHTML(includeExtraSource || prev);
    if (prev && [...captureSelect.options].some((o) => o.value === prev)) captureSelect.value = prev;
  }
}
function renderHeaderProfile() {
  const profile = activeProfile();
  const palette = profileColorMeta(profile?.color);
  const avatarEl = $('#headerProfileAvatar');
  const nameEl = $('#headerProfileName');
  const subEl = $('#headerProfileSub');
  if (avatarEl) {
    avatarEl.textContent = profile ? profile.avatar : '🍅';
    avatarEl.style.borderColor = palette.accent;
    avatarEl.style.background = palette.soft;
  }
  if (nameEl) nameEl.textContent = profile ? profile.name : 'Chọn bé';
  if (subEl) subEl.textContent = profile ? `Lớp ${profile.grade}${isLittleKidMode(profile) ? ' · Bé nhỏ' : ''} · Đổi bé ▾` : 'Chạm để thêm bé ▾';
  refreshSourceSelectOptions();
}
function renderProfilePicker(allowCancel = pickerAllowCancel) {
  const grid = $('#profilePickerGrid');
  if (!grid) return;
  mountTomato($('#profilePickerTomato'), 'smile');
  const tiles = profiles.map((p) => {
    const palette = profileColorMeta(p.color);
    const isActive = p.id === activeProfileId;
    return `<button class="profile-pick-tile ${isActive ? 'is-active' : ''}" type="button" data-pick-profile="${esc(p.id)}" style="--tile-accent:${palette.accent};--tile-bg:${palette.soft};--tile-border:${palette.border}">
      <span class="profile-pick-avatar" aria-hidden="true">${esc(p.avatar)}</span>
      <span class="profile-pick-name">${esc(p.name)}</span>
      <span class="profile-pick-grade">Lớp ${p.grade}${isActive ? ' · Đang học' : ''}</span>
    </button>`;
  }).join('');
  const addTile = `<button class="profile-pick-tile profile-pick-add" type="button" id="profilePickerAddBtn">
    <span class="profile-pick-add-ico" aria-hidden="true">＋</span>
    <span class="profile-pick-name">Thêm bé</span>
    <span class="profile-pick-grade">Tạo góc học riêng</span>
  </button>`;
  grid.innerHTML = tiles + addTile;
  const cancelBtn = $('#profilePickerCancel');
  if (cancelBtn) cancelBtn.classList.toggle('hidden', !allowCancel || profiles.length === 0);
  syncLittleKidVoiceButtons();
}
function openProfilePicker({ allowCancel = false } = {}) {
  pickerAllowCancel = Boolean(allowCancel);
  renderProfilePicker(pickerAllowCancel);
  $('#profilePickerOverlay').classList.remove('hidden');
  document.body.classList.add('greeting-active');
  renderCompanion();
  const firstTile = $('#profilePickerGrid button');
  firstTile?.focus();
}
function closeProfilePicker() {
  const overlay = $('#profilePickerOverlay');
  if (!overlay || overlay.classList.contains('hidden')) return;
  overlay.classList.add('hidden');
  document.body.classList.remove('greeting-active');
  renderCompanion();
}
function closeAllOpenDialogs() {
  ['taskDialog', 'bookDialog', 'sourceDetailDialog', 'captureDialog', 'reviewDialog', 'taskRewardDialog', 'evidenceDialog', 'profileFormDialog', 'switchConfirmDialog', 'deleteProfileDialog', 'taskPrepDialog', 'timetableDialog', 'breakActivityDialog'].forEach((id) => {
    const dlg = $(`#${id}`);
    if (dlg?.open) dlg.close();
  });
}
function stopFocusMusicImmediate() {
  musicPreviewTrackId = null;
  stopMusicEngine(0.15);
}
function resetTransientSessionState() {
  captureAbortController?.abort();
  captureAbortController = null;
  try { captureRecognition?.stop(); } catch { /* Bỏ qua lỗi dừng micro. */ }
  captureRecognition = null;
  try { journalRecognition?.stop(); } catch { /* Bỏ qua lỗi dừng micro nhật ký. */ }
  journalRecognition = null;
  setCaptureReading(false);
  clearTimeout(companionTimer);
  companionOverride = null;
  editingId = null;
  currentSourceGroupId = null;
  prepDialogTaskId = null;
  selectedJournalQuestionId = null;
  selectedTimetableDay = null;
  captureDraft = null;
  reviewDraft = null;
  rewardTaskId = null;
  currentBookId = null;
  currentBookPage = 0;
  currentPrepSubject = 'all';
  currentFilter = 'open';
  breakWarningForEndAt = null;
  wheelRotation = 0;
  wheelSpinning = false;
  stageMountedOnce = false;
  musicPreviewTrackId = null;
  stopMusicEngine(0.2);
  breakActivityPlaying = false;
  exerciseStepIndex = 0;
  exerciseRemainingSec = EXERCISE_TOTAL_SEC;
  exerciseLastSpokenStep = -1;
  exerciseMusicStep = 0;
  challengeAnswerShown = false;
  timerPostCompleteSuggestion = null;
  stopFocusMusicImmediate();
}
function pauseActiveTimerForCurrentChild() {
  const t = state.timer;
  if (!['focus', 'break'].includes(t.phase) || !t.endAt) return false;
  settleFocusTime();
  t.remainingMs = Math.max(0, t.endAt - Date.now());
  t.resumePhase = t.phase;
  t.phase = 'paused';
  t.endAt = null;
  stopFocusMusicImmediate();
  persist();
  return true;
}
function performProfileSwitch(targetId, { pauseTimer = false } = {}) {
  const target = profiles.find((p) => p.id === targetId);
  if (!target) return;
  const oldProfile = activeProfile();
  let pausedOld = false;
  if (pauseTimer && oldProfile && oldProfile.id !== targetId) {
    pausedOld = pauseActiveTimerForCurrentChild();
  } else if (oldProfile && oldProfile.id !== targetId) {
    persist();
  }
  closeAllOpenDialogs();
  resetTransientSessionState();
  activeProfileId = target.id;
  try { localStorage.setItem(ACTIVE_PROFILE_KEY, target.id); } catch { /* Bỏ qua lỗi ghi bộ nhớ tạm. */ }
  state = loadProfileState(target.id);
  applyProfileTheme(target);
  advanceTimer(false);
  ensureToday();
  closeProfilePicker();
  setTab('summary');
  render();
  if (pausedOld && oldProfile) {
    toast(`⏸ Đã tạm dừng đồng hồ của ${oldProfile.name} và chuyển sang ${target.name}!`);
  } else {
    toast(`👋 Xin chào ${target.name} (Lớp ${target.grade})! Cùng học vui nhé!`);
  }
}
function requestSwitchProfile(targetId, { speak = false } = {}) {
  const target = profiles.find((p) => p.id === targetId);
  if (!target) return;
  if (speak) speakVietnamese(`Chào ${target.name}!`);
  if (target.id === activeProfileId) {
    closeProfilePicker();
    render();
    return;
  }
  const t = state.timer || {};
  if (activeProfile() && ['focus', 'break'].includes(t.phase) && t.endAt) {
    pendingSwitchTargetId = target.id;
    const oldName = activeProfile().name;
    const phaseLabel = t.phase === 'break' ? 'giờ nghỉ' : 'học bài';
    const leftText = timeText(t.endAt - Date.now());
    $('#switchConfirmText').textContent = `Đồng hồ ${phaseLabel} của ${oldName} vẫn còn ${leftText}. Pomodoro sẽ tạm dừng và lưu lại thời gian của ${oldName} trước khi chuyển sang ${target.name} nhé?`;
    $('#switchConfirmDialog').showModal();
    $('#switchConfirmOk').focus();
    return;
  }
  performProfileSwitch(target.id, { pauseTimer: false });
}
function renderProfileFormChoices() {
  const gradesEl = $('#profileGradeChoices');
  const avatarsEl = $('#profileAvatarChoices');
  const colorsEl = $('#profileColorChoices');
  if (gradesEl) {
    gradesEl.innerHTML = [1, 2, 3, 4, 5].map((g) => `<button class="profile-grade-btn ${profileFormState.grade === g ? 'selected' : ''}" type="button" data-profile-grade="${g}" aria-pressed="${profileFormState.grade === g}">Lớp ${g}</button>`).join('');
  }
  if (avatarsEl) {
    avatarsEl.innerHTML = PROFILE_AVATARS.map(([emoji, label]) => `<button class="profile-avatar-btn ${profileFormState.avatar === emoji ? 'selected' : ''}" type="button" data-profile-avatar="${esc(emoji)}" aria-pressed="${profileFormState.avatar === emoji}"><span>${esc(emoji)}</span><small>${esc(label)}</small></button>`).join('');
  }
  if (colorsEl) {
    colorsEl.innerHTML = PROFILE_COLORS.map((c) => `<button class="profile-color-btn ${profileFormState.color === c.id ? 'selected' : ''}" type="button" data-profile-color="${c.id}" style="--swatch-color:${c.accent}" aria-pressed="${profileFormState.color === c.id}"><span class="profile-color-swatch" aria-hidden="true"></span><span>${esc(c.label)}</span></button>`).join('');
  }
}
function openProfileForm(mode = 'create', profileId = null, { fromPicker = false } = {}) {
  const existing = profileId ? profiles.find((p) => p.id === profileId) : null;
  const usedCount = profiles.length;
  profileFormState = {
    mode,
    profileId: existing?.id || null,
    grade: existing ? existing.grade : (usedCount === 0 ? 4 : 1),
    avatar: existing ? existing.avatar : PROFILE_AVATARS[usedCount % PROFILE_AVATARS.length][0],
    color: existing ? existing.color : PROFILE_COLORS[usedCount % PROFILE_COLORS.length].id,
    fromPicker
  };
  $('#profileFormError').textContent = '';
  if (mode === 'migrate-rename' && existing) {
    $('#profileFormEyebrow').textContent = 'CHÀO MỪNG QUAY LẠI';
    $('#profileFormTitle').textContent = '👋 Đặt tên cho hồ sơ của bé';
    $('#profileFormHint').textContent = 'Pomodoro đã giữ nguyên toàn bộ bài tập, sao, xu và nhật ký cũ vào hồ sơ “Bé 1”. Con tên là gì để đổi tên nhé? (Bản sao lưu cũ vẫn được giữ an toàn.)';
    $('#profileNameInput').value = existing.name === 'Bé 1' ? '' : existing.name;
    $('#profileFormCancel').textContent = 'Giữ tên “Bé 1”';
    $('#profileFormSubmit').textContent = '💾 Lưu tên bé';
  } else if (mode === 'edit' && existing) {
    $('#profileFormEyebrow').textContent = 'SỬA HỒ SƠ BÉ';
    $('#profileFormTitle').textContent = `✏️ Sửa hồ sơ ${existing.name}`;
    $('#profileFormHint').textContent = 'Đổi tên gọi, lớp học, con vật đại diện hoặc màu yêu thích của bé.';
    $('#profileNameInput').value = existing.name;
    $('#profileFormCancel').textContent = 'Để sau';
    $('#profileFormSubmit').textContent = '💾 Lưu thay đổi';
  } else {
    $('#profileFormEyebrow').textContent = 'HỒ SƠ BÉ MỚI';
    $('#profileFormTitle').textContent = '＋ Thêm bé mới';
    $('#profileFormHint').textContent = 'Mỗi bé có bài tập, sao, xu, tủ đồ và nhật ký riêng hoàn toàn.';
    $('#profileNameInput').value = '';
    $('#profileFormCancel').textContent = 'Để sau';
    $('#profileFormSubmit').textContent = '✨ Tạo hồ sơ bé';
  }
  renderProfileFormChoices();
  $('#profileFormDialog').showModal();
  $('#profileNameInput').focus();
}
function saveProfileForm(event) {
  event.preventDefault();
  const name = $('#profileNameInput').value.trim().slice(0, 40);
  if (!name) {
    $('#profileFormError').textContent = 'Con hoặc bố mẹ nhập tên bé trước nhé.';
    $('#profileNameInput').focus();
    return;
  }
  if (profileFormState.mode === 'edit' || profileFormState.mode === 'migrate-rename') {
    const idx = profiles.findIndex((p) => p.id === profileFormState.profileId);
    if (idx < 0) return;
    profiles[idx] = {
      ...profiles[idx],
      name,
      grade: profileFormState.grade,
      avatar: profileFormState.avatar,
      color: profileFormState.color
    };
    if (!saveProfilesList(profiles)) {
      $('#profileFormError').textContent = 'Chưa lưu được hồ sơ trên thiết bị này.';
      return;
    }
    if (profiles[idx].id === activeProfileId) {
      applyProfileTheme(profiles[idx]);
      if (!state.familyAgreement.childName) {
        state.familyAgreement.childName = name;
        persist();
      }
    }
    $('#profileFormDialog').close();
    render();
    toast(`✅ Đã cập nhật hồ sơ “${name}” (Lớp ${profiles[idx].grade})!`);
    return;
  }
  const newProfile = {
    id: `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    grade: profileFormState.grade,
    avatar: profileFormState.avatar,
    color: profileFormState.color,
    createdAt: new Date().toISOString()
  };
  const nextState = freshState();
  nextState.familyAgreement.childName = name;
  try {
    saveProfileState(newProfile.id, nextState);
    profiles.push(newProfile);
    saveProfilesList(profiles);
  } catch {
    profiles = profiles.filter((p) => p.id !== newProfile.id);
    $('#profileFormError').textContent = 'Chưa lưu được hồ sơ mới. Hãy kiểm tra bộ nhớ trình duyệt.';
    return;
  }
  $('#profileFormDialog').close();
  speakVietnamese(`Chào ${newProfile.name}!`);
  const shouldAutoSwitch = profileFormState.fromPicker || profiles.length === 1 || !activeProfileId;
  if (shouldAutoSwitch) {
    requestSwitchProfile(newProfile.id, { speak: false });
  } else {
    render();
    toast(`🎉 Đã thêm hồ sơ “${newProfile.name}” (Lớp ${newProfile.grade})!`);
  }
}
function openDeleteProfileDialog(profileId) {
  if (profiles.length <= 1) {
    toast('Cần giữ lại ít nhất 1 hồ sơ bé trên thiết bị nhé.', { mood: 'surprised' });
    return;
  }
  const target = profiles.find((p) => p.id === profileId);
  if (!target) return;
  deleteTargetProfileId = target.id;
  deleteConfirmStep = 1;
  renderDeleteProfileDialog(target);
  $('#deleteProfileDialog').showModal();
  $('#deleteProfileCancel').focus();
}
function renderDeleteProfileDialog(target) {
  if (deleteConfirmStep === 1) {
    $('#deleteProfileStepBadge').textContent = 'XÁC NHẬN LẦN 1/2';
    $('#deleteProfileTitle').textContent = '🗑️ Xóa hồ sơ bé?';
    $('#deleteProfileText').textContent = `Bạn muốn xóa hồ sơ “${target.name}” (Lớp ${target.grade})? Toàn bộ bài tập, sao, xu, tủ đồ và nhật ký riêng của bé này sẽ bị xóa.`;
    $('#deleteProfileConfirm').textContent = 'Tiếp tục xóa (1/2) →';
  } else {
    $('#deleteProfileStepBadge').textContent = 'XÁC NHẬN LẦN 2/2 · KHÔNG THỂ HOÀN TÁC';
    $('#deleteProfileTitle').textContent = '⚠️ Chắc chắn xóa vĩnh viễn?';
    $('#deleteProfileText').textContent = `Bấm nút đỏ lần thứ 2 để xóa hẳn hồ sơ “${target.name}” và dữ liệu của bé khỏi trình duyệt này nhé.`;
    $('#deleteProfileConfirm').textContent = '🗑️ Xóa vĩnh viễn (2/2)';
  }
}
function confirmDeleteProfileStep() {
  const target = profiles.find((p) => p.id === deleteTargetProfileId);
  if (!target) {
    $('#deleteProfileDialog').close();
    return;
  }
  if (deleteConfirmStep === 1) {
    deleteConfirmStep = 2;
    renderDeleteProfileDialog(target);
    return;
  }
  if (profiles.length <= 1) {
    $('#deleteProfileDialog').close();
    toast('Cần giữ lại ít nhất 1 hồ sơ bé trên thiết bị nhé.', { mood: 'surprised' });
    return;
  }
  const wasActive = target.id === activeProfileId;
  profiles = profiles.filter((p) => p.id !== target.id);
  saveProfilesList(profiles);
  try { localStorage.removeItem(profileStateKey(target.id)); } catch { /* Bỏ qua nếu không xóa được key. */ }
  $('#deleteProfileDialog').close();
  deleteTargetProfileId = null;
  deleteConfirmStep = 1;
  if (wasActive && profiles.length > 0) {
    resetTransientSessionState();
    activeProfileId = profiles[0].id;
    try { localStorage.setItem(ACTIVE_PROFILE_KEY, activeProfileId); } catch { /* Bỏ qua lỗi ghi bộ nhớ tạm. */ }
    state = loadProfileState(activeProfileId);
    applyProfileTheme(activeProfile());
    advanceTimer(false);
    ensureToday();
    setTab('parent');
  }
  render();
  toast(`🗑️ Đã xóa hồ sơ “${target.name}”.`);
}
function renderParentProfiles() {
  const container = $('#parentProfilesList');
  if (!container) return;
  if (!profiles.length) {
    container.innerHTML = '<p class="muted">Chưa có hồ sơ bé nào. Bấm “＋ Thêm bé” ở trên để tạo hồ sơ đầu tiên nhé!</p>';
    return;
  }
  const today = todayISO();
  container.innerHTML = profiles.map((p) => {
    const palette = profileColorMeta(p.color);
    const isActive = p.id === activeProfileId;
    const snap = readProfileSnapshot(p.id);
    const openCount = (snap.tasks || []).filter((t) => !t.done).length;
    const starsToday = (snap.tasks || []).filter((t) => t.done && completedDay(t) === today).length;
    const coins = snap.rewards?.coins || 0;
    return `<div class="parent-profile-row ${isActive ? 'is-active' : ''}" style="--row-accent:${palette.accent};--row-soft:${palette.soft}">
      <div class="parent-profile-info">
        <span class="parent-profile-emoji" aria-hidden="true">${esc(p.avatar)}</span>
        <div class="parent-profile-meta">
          <strong>${esc(p.name)} · Lớp ${p.grade}${isActive ? ' <span class="badge badge-done">Đang học</span>' : ''}</strong>
          <small>${openCount} bài chưa xong · ${starsToday} ⭐ hôm nay · ${coins} xu Tủ đồ</small>
        </div>
      </div>
      <div class="parent-profile-actions">
        ${isActive ? '' : `<button class="button button-quiet button-small" type="button" data-profile-action="switch" data-profile-id="${esc(p.id)}">Chuyển sang bé</button>`}
        <button class="button button-quiet button-small" type="button" data-profile-action="edit" data-profile-id="${esc(p.id)}">✏️ Sửa</button>
        <button class="button button-text button-small" type="button" data-profile-action="delete" data-profile-id="${esc(p.id)}" ${profiles.length <= 1 ? 'disabled title="Cần giữ ít nhất 1 hồ sơ bé"' : ''}>🗑️ Xóa</button>
      </div>
    </div>`;
  }).join('');
}

function persist() {
  if (!activeProfileId) return false;
  try { saveProfileState(activeProfileId, state); $('#storageWarning').classList.add('hidden'); return true; }
  catch { $('#storageWarning').textContent = 'Trình duyệt chưa lưu được dữ liệu. Hãy kiểm tra dung lượng hoặc chế độ duyệt riêng tư trước khi đóng trang.'; $('#storageWarning').classList.remove('hidden'); return false; }
}
function ensureToday() {
  if (state.daily.date !== todayISO()) { state.daily = { date: todayISO(), sources: [], sourceStatus: {}, materials: [], prepBasics: [], prepSubject: '', effort: '', parentAlerts: [], journal: { mood: '', entry: '', updatedAt: null }, tomorrowPrep: { checkedSubjects: [], teacherNote: '' }, rewardOutcome: null, praisedMilestones: [], studyStartedAt: null, finishedAt: null }; persist(); return true; }
  return false;
}
function toast(message, options = {}) {
  const text = String(message || '').trim();
  if (!text) return;
  let mood = options.mood;
  if (!mood) {
    if (/trước nhé|chưa |lỗi|bắt buộc|tích đủ|khóa|cần giữ|cần ít nhất|không hỗ trợ|chọn ảnh|hết hạn|nhập /i.test(text)) mood = 'surprised';
    else if (/hoan hô|tuyệt vời|chúc mừng|🎉|🏆|⭐|khen/i.test(text)) mood = 'laugh';
    else mood = 'smile';
  }
  const kind = options.kind || (mood === 'surprised' ? 'alert' : mood === 'laugh' ? 'praise' : 'info');
  showCompanionMessage(text, mood, kind, options.durationMs || 4200);
}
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
function diffDays(fromISO, toISO) {
  if (!validDate(fromISO) || !validDate(toISO)) return null;
  const [y1, m1, d1] = fromISO.split('-').map(Number);
  const [y2, m2, d2] = toISO.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}
function daysUntilDue(task) {
  return task?.due ? diffDays(todayISO(), task.due) : null;
}
function isTodayTask(task) {
  const today = todayISO();
  if (task.done) return completedDay(task) === today || task.plan === today || task.due === today;
  const days = daysUntilDue(task);
  if (days !== null) {
    if (days <= 1) return true;
    return task.plan === today;
  }
  return !task.plan || task.plan <= today;
}
function carryoverSince(task) {
  if (task.done) return null;
  const today = todayISO();
  const days = daysUntilDue(task);
  if (days !== null) {
    if (days < 0) return task.due;
    if (days >= 2) return null;
  }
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
function openRequiredTodayTasks() {
  return state.tasks.filter((task) => !task.done && task.required !== false && isTodayTask(task));
}
function isTaskLocked(task) {
  if (!task || task.done) return false;
  if (task.required !== false && isTodayTask(task)) return false;
  return openRequiredTodayTasks().length > 0;
}
function taskRank(task) {
  if (task.done) return 100;
  const today = todayISO();
  const tierOffset = task.required === false ? 20 : isTodayTask(task) ? 0 : 40;
  if (isOverdue(task)) return tierOffset;
  if (task.due === today) return tierOffset + 1;
  if (carryoverSince(task)) return tierOffset + 2;
  if (task.due === addDays(today, 1)) return tierOffset + 3;
  if (task.plan === today) return tierOffset + 4;
  if (!task.due) return tierOffset + 5;
  return tierOffset + 6;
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
  const elapsed = Math.max(0, Math.min(activeFocusMs(), end - start));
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
  if (previous) return `🍅 Con đã kiên trì tập trung ${minutes} phút cho bài ${subject} giống như hôm qua, rất đều đặn và chăm chỉ! ${check}`;
  return `🍅 Con đã tập trung ${minutes} phút${subject ? ` cho bài ${subject}` : ' cho bài này'}. Cà chua thấy con rất cố gắng! ${check}`;
}
function taskBadges(task) {
  if (task.done) {
    const doneTime = task.completedAt ? new Date(task.completedAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) : '';
    return `<span class="badge badge-done">✓ Đã xong${doneTime ? ` · ${doneTime}` : ''}</span>${task.rewardChoice === 'app' ? '<span class="badge">⭐ Đã nhận sao</span>' : task.rewardChoice === 'mom' ? `<span class="badge">${task.momRewardedAt ? '💚 Mẹ đã thưởng' : '💌 Chờ bố mẹ'}</span>` : ''}`;
  }
  const today = todayISO();
  const days = daysUntilDue(task);
  const badges = [];
  if (state.timer.taskId === task.id && ['focus', 'break', 'ready', 'paused'].includes(state.timer.phase)) {
    badges.push('<span class="badge badge-active">🍅 Đang học</span>');
  }
  if (isOverdue(task)) badges.push(`<span class="badge badge-urgent">⏰ ${days !== null && days < 0 ? `Quá hạn ${Math.abs(days)} ngày` : 'Quá hạn'}</span>`);
  else if (days === 0) badges.push('<span class="badge badge-urgent">🔥 Nộp hôm nay</span>');
  else if (days === 1) badges.push('<span class="badge badge-urgent">⚡ Còn 1 ngày · Làm hôm nay</span>');
  else if (days !== null && days >= 2) badges.push(`<span class="badge badge-soon">📅 Còn ${days} ngày</span>`);
  else if (!task.due) badges.push('<span class="badge badge-unknown">❓ Hỏi hạn nộp</span>');
  const carryover = carryoverSince(task);
  if (carryover && badges.length < 2) badges.push(`<span class="badge badge-urgent">↪ Làm bù</span>`);
  if (isTaskLocked(task)) badges.push('<span class="badge badge-locked">🔒 Mở sau khi xong bắt buộc</span>');
  else if (task.required === false && badges.length < 2) badges.push('<span class="badge">⭐ Khuyến khích</span>');
  else if (isTodayTask(task) && badges.length < 2) badges.push('<span class="badge badge-required">🔥 Bắt buộc</span>');
  return badges.slice(0, 2).join('');
}
function taskHTML(task) {
  const locked = isTaskLocked(task);
  const canStart = prepStatus().allGlobalReady;
  const subj = studySubject(task);
  const metaParts = [
    subj ? `${subjectIcon(subj)} ${subj}` : TYPE_LABELS[task.type] || 'Bài học',
    sourceName(task.source),
    task.due ? `Hạn ${dateLabel(task.due)}${task.dueTime ? ` (${esc(task.dueTime)})` : ''}` : null
  ].filter(Boolean);
  const href = validUrl(task.url) && task.url ? `<a class="task-link" href="${esc(task.url)}" target="_blank" rel="noopener noreferrer">↗ Mở link bài</a>` : '';
  return `<article class="task ${task.done ? 'is-done' : ''} ${locked ? 'is-locked' : ''}"><input class="task-checkbox" type="checkbox" data-action="toggle" data-id="${esc(task.id)}" aria-label="${task.done ? 'Chuyển về chưa xong' : locked ? 'Đang khóa — cần xong bài bắt buộc trước' : 'Đánh dấu đã xong'}: ${esc(task.title)}" ${task.done ? 'checked' : ''} ${locked ? 'disabled' : ''}><div class="task-main"><p class="task-title">${locked ? '🔒 ' : ''}${esc(task.title)}</p><div class="task-meta">${metaParts.map((x) => `<span>${esc(x)}</span>`).join('<span class="meta-dot" aria-hidden="true">·</span>')}</div><div class="task-badges">${taskBadges(task)}</div>${task.materials ? `<p class="task-note">🎒 Đồ cần: ${esc(task.materials)}</p>` : ''}${task.note ? `<p class="task-note">${esc(task.note)}</p>` : ''}${task.done && task.studyAdvice ? `<p class="task-advice task-advice-inline">${esc(task.studyAdvice)}</p>` : ''}${href}</div><div class="task-actions">${task.done ? (!task.rewardChoice && allTodayTasksDone() ? `<button class="button button-primary button-small" type="button" data-action="reward" data-id="${esc(task.id)}">🎁 Nhận sao</button>` : '') : `<button class="button ${canStart && !locked ? 'button-primary' : 'button-quiet'} button-small" type="button" data-action="focus" data-id="${esc(task.id)}" ${locked ? 'disabled title="Hoàn thành hết bài bắt buộc hôm nay để mở khóa"' : ''}>${locked ? '🔒 Chờ mở' : canStart ? '▶ Học ngay!' : '🎒 Chuẩn bị'}</button>`}<div class="task-sub-actions">${task.evidenceText || taskImage(task) ? `<button class="button button-text button-small" type="button" data-action="evidence" data-id="${esc(task.id)}" title="Xem đề gốc">👁 Xem</button>` : ''}<button class="button button-text button-small" type="button" data-action="edit" data-id="${esc(task.id)}" title="Sửa bài">✏️ Sửa</button><button class="button button-text button-small" type="button" data-action="delete" data-id="${esc(task.id)}" title="Xóa bài">🗑</button></div></div></article>`;
}
function materialKey(name) {
  const clean = String(name || '').trim().toLocaleLowerCase('vi').replace(/\s+/g, ' ').replace(/^(cây|chiếc|cục|quyển|cuốn|tờ) /, '');
  const book = clean.replace(/^(sgk|sách giáo khoa)( môn)? /, 'sách ').replace(/^sách môn /, 'sách ');
  if (book !== clean) return book;
  if (/^thước( kẻ)?$/.test(clean)) return 'thước';
  if (/^tẩy( chì)?$/.test(clean)) return 'tẩy';
  if (/^bút( viết| bi| mực)?$/.test(clean)) return 'bút';
  return clean;
}
function subjectDailyMaterials(subject) {
  const name = String(subject || '').trim();
  const found = SUBJECT_DAILY_MATERIALS.find((entry) => entry.match.test(name));
  const list = found ? found.items : DEFAULT_DAILY_MATERIALS;
  return list.map((item) => ({ key: materialKey(item), name: item }));
}
const BASIC_MATERIAL_MATCH = {
  draft: /^(tờ |tập )?giấy nháp$/i,
  pencilcase: /^((cây |chiếc )?bút( viết| chì| mực| bi| máy)?|(cây |chiếc )?thước( kẻ)?|(cục |chiếc )?tẩy( chì)?|hộp bút)$/i,
  drink: /^(bình|chai|cốc) nước( uống)?$/i
};
function coveredByPrepBasics(name, basics = activePrepBasics()) {
  const clean = String(name || '').trim();
  return basics.some(([id]) => BASIC_MATERIAL_MATCH[id]?.test(clean));
}
function subjectPrepMaterials(subject, tasks = []) {
  const unique = new Map();
  subjectDailyMaterials(subject).forEach(({ key, name }) => { if (!unique.has(key)) unique.set(key, name); });
  tasks.forEach((task) => {
    taskMaterialItems(task).forEach(({ key, name }) => { if (!unique.has(key)) unique.set(key, name); });
  });
  return [...unique].filter(([, name]) => !coveredByPrepBasics(name)).map(([key, name]) => ({ key, name }));
}
function taskMaterialItems(task) {
  return String(task.materials || '').split(/[,;\n]/).map((name) => name.trim()).filter(Boolean).map((name) => ({ key: materialKey(name), name }));
}
function materialItems() {
  const unique = new Map();
  state.tasks.filter(isTodayTask).forEach((task) => {
    const subject = studySubject(task) || 'Chưa ghi môn';
    subjectDailyMaterials(subject).forEach(({ key, name }) => { if (!unique.has(key)) unique.set(key, name); });
    taskMaterialItems(task).forEach(({ key, name }) => { if (!unique.has(key)) unique.set(key, name); });
  });
  return [...unique].filter(([, name]) => !coveredByPrepBasics(name)).map(([key, name]) => ({ key, name }));
}
function isAllowedMaterialKey(key) {
  if (materialItems().some((item) => item.key === key)) return true;
  const presets = [...SUBJECT_DAILY_MATERIALS.flatMap((entry) => entry.items), ...DEFAULT_DAILY_MATERIALS];
  return presets.some((item) => materialKey(item) === key);
}
function renderSources() {
  const checkSources = activeCheckSources();
  $('#sourceList').innerHTML = checkSources.map(([id, name]) => `<label class="check-row ${state.daily.sources.includes(id) ? 'checked' : ''}"><input type="checkbox" data-source="${id}" ${state.daily.sources.includes(id) ? 'checked' : ''}><span class="check-text">${esc(name)}</span><button class="source-row-add" type="button" data-capture-source="${id}">＋ Nhập bài</button></label>`).join('');
  const checked = checkSources.filter(([id]) => state.daily.sources.includes(id)).length;
  $('#sourceCount').textContent = `${checked}/${checkSources.length} đã xem`;
  const msg = $('#sourceMessage');
  msg.textContent = checked === checkSources.length ? 'Đã xem đủ các nơi giao bài. Có bài mới thì con ghi lại nhé!' : `Còn ${checkSources.length - checked} nơi chưa xem. Con xem tiếp để không sót bài nhé.`;
  msg.classList.toggle('good', checked === checkSources.length);
}
function updateSourceCheck(id, checked) {
  if (!CHECK_SOURCES.some(([sourceId]) => sourceId === id)) return;
  const wasResolved = sourcesResolved();
  if (checked) state.daily.sourceStatus[id] = 'seen'; else delete state.daily.sourceStatus[id];
  state.daily.sources = checked ? [...new Set([...state.daily.sources, id])] : state.daily.sources.filter((sourceId) => sourceId !== id);
  persist(); render();
  checkSourcesMilestone(wasResolved);
}
function sourceStatus(id) { return state.daily.sourceStatus?.[id] || (state.daily.sources.includes(id) ? 'seen' : 'unchecked'); }
function sourceHasTask(group) { return state.tasks.some((task) => group.sources.includes(task.source) && (!task.done || completedDay(task) === todayISO())); }
function sourceResolved(group) { const status = sourceStatus(group.id); return status === 'none' || status === 'off' || status === 'seen' || (status === 'has' && sourceHasTask(group)); }
function sourcesResolved() { return activeSourceGroups().every(sourceResolved); }
function setSourceStatus(id, status) {
  const group = SOURCE_GROUPS.find((item) => item.id === id);
  if (!group || !['has', 'none', 'off'].includes(status) || (status === 'off' && group.section !== 'extra')) return;
  state.daily.sourceStatus[id] = status;
  state.daily.sources = [...new Set([...state.daily.sources, id])];
  persist(); render();
}
function handleSourceStatusChoice(id, status) {
  const group = SOURCE_GROUPS.find((item) => item.id === id);
  if (!group || !['has', 'none', 'off'].includes(status) || (status === 'off' && group.section !== 'extra')) return;
  const wasResolved = sourcesResolved();
  const title = groupDisplayTitle(group);
  setSourceStatus(id, status);
  if ($('#sourceDetailDialog').open) $('#sourceDetailDialog').close();
  if (status === 'has' && !sourceHasTask(group)) {
    openCaptureDialog(group.addSource || id);
    return;
  }
  setTab('summary');
  if (status === 'none') toast(`Đã chọn “Không có bài” cho ${title}.`);
  else if (status === 'off') toast(`Đã chọn “Hôm nay nghỉ” cho ${title}.`);
  else toast(`Đã xác nhận “Có bài” ở ${title}.`);
  checkSourcesMilestone(wasResolved);
}
function renderMaterials() {
  const items = materialItems();
  const checked = items.filter(({ key }) => state.daily.materials.includes(key)).length;
  $('#materialCount').textContent = `${checked}/${items.length} sẵn sàng`;
  $('#materialList').innerHTML = items.length ? items.map(({ key, name }) => `<label class="check-row ${state.daily.materials.includes(key) ? 'checked' : ''}"><input type="checkbox" data-material="${esc(key)}" ${state.daily.materials.includes(key) ? 'checked' : ''}><span class="check-text">${esc(name)}</span></label>`).join('') : '<div class="empty"><strong>Chưa có đồ riêng cần chuẩn bị</strong>Thêm đồ vào từng việc nếu bài đó cần nhé.</div>';
}
function updateMaterialCheck(key, checked) {
  if (!isAllowedMaterialKey(key)) return;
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
  const checkSources = activeCheckSources();
  const sourceChecked = checkSources.filter(([id]) => state.daily.sources.includes(id)).length;
  const materials = materialItems();
  const materialChecked = materials.filter(({ key }) => state.daily.materials.includes(key)).length;
  $('#stats').innerHTML = `<a class="stat stat-link ${sourceChecked === checkSources.length ? 'stat-good' : 'stat-warn'}" href="#sourceTitle"><span class="stat-question">Đã đủ bài chưa?</span><span class="stat-value">${sourceChecked}/${checkSources.length}</span><span class="stat-label">nguồn đã kiểm tra</span></a><a class="stat stat-link ${open === 0 && todayTasks.length ? 'stat-good' : 'stat-warn'}" href="#todayTitle"><span class="stat-question">Bài nào xong rồi?</span><span class="stat-value">${done}/${todayTasks.length}</span><span class="stat-label">đã xong · còn ${open} việc</span></a><a class="stat stat-link ${materials.length && materialChecked === materials.length ? 'stat-good' : ''}" href="#materialsTitle"><span class="stat-question">Đồ đã sẵn chưa?</span><span class="stat-value">${materials.length ? `${materialChecked}/${materials.length}` : '—'}</span><span class="stat-label">${materials.length ? 'món đã chuẩn bị' : 'chưa ghi đồ riêng'}</span></a>`;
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
const SOURCE_STATUS_CHOICES = {
  has: { ico: '📝', label: 'Có bài' },
  none: { ico: '📄', label: 'Không có bài' },
  off: { ico: '🏠', label: 'Nghỉ học' }
};
function sourceChoiceKeys(group) { return group.section === 'extra' ? ['has', 'none', 'off'] : ['has', 'none']; }
function sourceQuestion(group) {
  return group.section === 'extra'
    ? `${groupDisplayTitle(group)} hôm nay có bài không? Hay hôm nay nghỉ học?`
    : `${groupDisplayTitle(group)} hôm nay có bài không?`;
}
function sourceTasksToday(group) { return state.tasks.filter((task) => group.sources.includes(task.source) && (!task.done || completedDay(task) === todayISO())); }
function renderSummary() {
  const groups = activeSourceGroups();
  const resolved = groups.filter(sourceResolved).length;
  const missing = groups.length - resolved;
  const unrecorded = groups.filter((group) => sourceStatus(group.id) === 'has' && !sourceHasTask(group));
  const current = unrecorded[0] || groups.find((group) => !sourceResolved(group)) || null;
  const progress = $('#summaryProgress');
  progress.innerHTML = `<span class="summary-progress-fruits">${groups.map((group) => `<i class="${sourceResolved(group) ? 'done' : ''}">🍅</i>`).join('')}</span><small>${resolved}/${groups.length}</small>`;
  progress.setAttribute('aria-label', `Đã xem ${resolved} trên ${groups.length} nơi giao bài`);
  const notice = $('#summaryNotice');
  const noticeText = unrecorded.length
    ? `📝 ${groupDisplayTitle(current)} có bài! Chạm nút “📝 Có bài” để ghi lại nhé.`
    : current
      ? `👇 ${sourceQuestion(current)}`
      : '🎉 Xong rồi! Bấm nút “Tiếp” ở dưới để sang bước 2 nhé!';
  setTextPreserveTts(notice, noticeText);
  notice.classList.toggle('summary-guide-good', !current);
  const row = (group) => {
    const status = sourceStatus(group.id);
    const done = sourceResolved(group);
    const tasks = sourceTasksToday(group);
    const shown = status === 'seen' ? 'none' : status;
    const title = esc(groupDisplayTitle(group));
    const stateText = status === 'has'
      ? (tasks.length ? `✅ Đã ghi ${tasks.length} bài` : '✏️ Chưa ghi bài')
      : status === 'none' ? '✅ Không có bài'
        : status === 'off' ? '✅ Nghỉ học'
          : status === 'seen' ? '✅ Đã xem'
            : '❓ Chưa xem';
    const choices = sourceChoiceKeys(group).map((key) => {
      const { ico, label } = SOURCE_STATUS_CHOICES[key];
      const selected = shown === key;
      return `<button class="source-choice source-choice-${key} ${selected ? 'is-selected' : ''}" type="button" data-source-choice="${key}" data-source-id="${group.id}" aria-pressed="${selected}"><span class="source-choice-ico" aria-hidden="true">${ico}</span><span class="source-choice-label">${label}</span></button>`;
    }).join('');
    const extra = status === 'has' && tasks.length
      ? `<div class="source-row-extra"><button class="source-row-link" type="button" data-open-source-group="${group.id}">👀 Xem bài đã ghi</button><button class="source-row-link" type="button" data-capture-source="${group.addSource}">＋ Ghi thêm bài</button></div>`
      : '';
    return `<div class="source-row ${done ? 'is-done' : ''} ${group === current ? 'is-current' : ''} ${status !== 'unchecked' ? `status-${shown}` : ''}">
      <button class="source-row-head" type="button" data-speak-source="${group.id}" aria-label="Nghe câu hỏi: ${esc(sourceQuestion(group))}">
        <span class="source-tile-icon ${group.iconClass}" aria-hidden="true">${group.icon}</span>
        <span class="source-row-text"><strong>${title}</strong><small>${stateText}</small></span>
        <span class="source-row-speak" aria-hidden="true">🔊</span>
      </button>
      <div class="source-row-choices" style="--choice-count:${sourceChoiceKeys(group).length}">${choices}</div>
      ${extra}
    </div>`;
  };
  const classGroups = groups.filter((group) => group.section === 'class');
  const extraGroups = groups.filter((group) => group.section === 'extra');
  const section = (heading, list) => list.length ? `<section class="source-section"><h3 class="source-section-heading">${heading}</h3><div class="source-section-grid">${list.map(row).join('')}</div></section>` : '';
  $('#summarySources').innerHTML = `${section('🏫 Ở trên lớp', classGroups)}${section('📚 Lớp học thêm', extraGroups)}`;
  const nextBtn = $('#summaryNext');
  nextBtn.disabled = false;
  nextBtn.classList.toggle('button-locked', missing > 0);
  nextBtn.classList.toggle('summary-next-ready', missing === 0);
  nextBtn.setAttribute('aria-disabled', String(missing > 0));
  nextBtn.textContent = missing > 0 ? `🔒 Còn ${missing} nơi chưa xem` : 'Tiếp: Sang 2. Sắp xếp BTVN 🗺️ →';
  updateTabLocks();
  if ($('#sourceDetailDialog').open) renderSourceDetail();
}
function chooseSourceStatus(id, status) {
  const group = SOURCE_GROUPS.find((item) => item.id === id);
  if (!group || !sourceChoiceKeys(group).includes(status)) return;
  const wasResolved = sourcesResolved();
  setSourceStatus(id, status);
  if (status === 'has' && !sourceHasTask(group)) {
    openCaptureDialog(group.addSource || id, { originTab: 'summary' });
    return;
  }
  checkSourcesMilestone(wasResolved);
}
function renderSourceDetail() {
  const group = SOURCE_GROUPS.find((item) => item.id === currentSourceGroupId);
  if (!group) return;
  setTextPreserveTts($('#sourceDetailTitle'), groupDisplayTitle(group));
  $('#sourceDetailIcon').textContent = group.icon;
  $('#sourceDetailIcon').className = `source-tile-icon ${group.iconClass}`;
  const status = sourceStatus(group.id);
  const options = sourceChoiceKeys(group).map((key) => [key, SOURCE_STATUS_CHOICES[key].ico, SOURCE_STATUS_CHOICES[key].label]);
  $('#sourceDetailChecks').innerHTML = options.map(([value, ico, label]) => `<label class="source-status-choice ${status === value ? 'selected' : ''}"><input type="radio" name="sourceStatus" value="${value}" data-status-source="${group.id}" data-was-checked="${status === value ? 'true' : 'false'}" ${status === value ? 'checked' : ''}><span class="choice-ico" aria-hidden="true">${ico}</span><strong>${label}</strong></label>`).join('');
  setTextPreserveTts($('#sourceDetailHint'), status === 'has' && !sourceHasTask(group) ? '📝 Có bài rồi! Bấm “+ Nhập bài” để ghi lại nhé.' : status === 'none' ? '📄 Đã ghi nhớ: hôm nay không có bài ở đây.' : status === 'off' ? '🏠 Hôm nay lớp này nghỉ!' : status === 'seen' ? '✅ Đã xem nơi này.' : '👉 Chạm 1 trong các ô ở trên nhé.');
  const tasks = sortTasks(sourceTasksToday(group));
  $('#sourceDetailTasks').innerHTML = tasks.length ? tasks.map(taskHTML).join('') : '<p class="muted">Chưa có bài nào được ghi ở đây.</p>';
  syncLittleKidVoiceButtons();
}
function openSourceDetail(id) {
  if (!SOURCE_GROUPS.some((group) => group.id === id)) return;
  currentSourceGroupId = id;
  renderSourceDetail();
  $('#sourceDetailDialog').showModal();
  $('#closeSourceDetail').focus();
}
function setCaptureMicState(recording) {
  const mic = $('#captureMicrophone');
  const label = $('#captureMicLabel');
  mic?.classList.toggle('is-recording', Boolean(recording));
  mic?.setAttribute('aria-pressed', String(Boolean(recording)));
  if (label) {
    label.classList.toggle('is-recording', Boolean(recording));
    label.textContent = recording ? '■ Đang nghe... bấm để dừng' : 'Chạm hình micro để nói';
  }
}
function renderCaptureImagesPreview() {
  const images = Array.isArray(captureDraft?.images) ? captureDraft.images : [];
  const gallery = $('#captureImageGallery');
  const preview = $('#captureImagePreview');
  const placeholder = $('#captureImagePlaceholder');
  const addMoreBtn = $('#captureAddMoreImages');
  if (gallery) {
    gallery.replaceChildren();
    images.forEach((src, index) => {
      const thumb = document.createElement('div');
      thumb.className = 'capture-image-thumb';
      const img = document.createElement('img');
      img.src = src;
      img.alt = `Ảnh bài tập ${index + 1}`;
      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'capture-thumb-remove';
      removeBtn.dataset.removeCaptureImage = String(index);
      removeBtn.setAttribute('aria-label', `Bỏ ảnh ${index + 1}`);
      removeBtn.textContent = '✕';
      thumb.append(img, removeBtn);
      gallery.appendChild(thumb);
    });
  }
  placeholder?.classList.toggle('hidden', images.length > 0);
  preview?.classList.toggle('hidden', images.length === 0);
  if (addMoreBtn) {
    addMoreBtn.classList.toggle('hidden', images.length >= MAX_CAPTURE_IMAGES);
    addMoreBtn.textContent = `＋ Thêm ảnh (${images.length}/${MAX_CAPTURE_IMAGES})`;
  }
  if (captureDraft) captureDraft.image = images[0] || null;
  renderCaptureLoaded();
}
function openCaptureDialog(source = null, options = {}) {
  const resolvedSource = SOURCES.some(([id]) => id === source)
    ? source
    : (SOURCE_GROUPS.find((item) => item.id === source)?.addSource || 'sheet');
  const group = SOURCE_GROUPS.find((item) => item.addSource === resolvedSource || item.id === source || item.sources.includes(resolvedSource));
  captureAbortController?.abort();
  captureAbortController = null;
  captureDraft = { source: resolvedSource, text: '', images: [], image: null, originTab: options.originTab || currentTab };
  captureImageToken++;
  setCaptureReading(false);
  setCaptureMicState(false);
  $('#captureTitle').textContent = source ? (group ? groupDisplayTitle(group) : sourceName(resolvedSource)) : 'Ghi bài mới';
  refreshSourceSelectOptions(resolvedSource);
  if ($('#captureSource')) $('#captureSource').value = resolvedSource;
  $('#captureText').value = '';
  $('#captureImageInput').value = '';
  renderCaptureImagesPreview();
  $('#captureSpeechStatus').textContent = window.SpeechRecognition || window.webkitSpeechRecognition ? '' : 'Trình duyệt chưa hỗ trợ micro — con có thể dùng micro của bàn phím.';
  $('#captureImageStatus').textContent = '';
  $('#captureError').textContent = '';
  $('#captureDialog').showModal();
  $('#captureText').focus();
}
function closeCaptureDialog() {
  captureImageToken++;
  captureAbortController?.abort();
  captureAbortController = null;
  setCaptureReading(false);
  setCaptureMicState(false);
  captureRecognition?.stop();
  captureRecognition = null;
  $('#captureDialog').close();
  captureDraft = null;
}
function isImageFile(file) {
  if (!file) return false;
  if (file.type && file.type.startsWith('image/')) return true;
  return /\.(png|jpe?g|webp|gif|bmp|heic|heif|avif|jfif)$/i.test(file.name || '');
}
function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    if (!isImageFile(file) || file.size > 15 * 1024 * 1024) { reject(new Error('Con hãy chọn ảnh dưới 15 MB.')); return; }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không mở được ảnh này.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Ảnh này chưa đọc được.'));
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const scale = Math.min(1, 1200 / Math.max(img.width, img.height));
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          let result = canvas.toDataURL('image/jpeg', 0.7);
          if (result.length > 520000) { const smaller = Math.min(1, 880 / Math.max(img.width, img.height)); canvas.width = Math.max(1, Math.round(img.width * smaller)); canvas.height = Math.max(1, Math.round(img.height * smaller)); canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height); result = canvas.toDataURL('image/jpeg', 0.56); }
          if (result.length > 550000) throw new Error('Ảnh vẫn quá lớn. Con hãy cắt bớt phần không phải bài tập rồi thử lại.');
          resolve(result);
        } catch (error) { reject(error); }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
async function setCaptureImages(fileList) {
  if (!captureDraft) return;
  const incoming = [...(fileList || [])].filter(Boolean);
  if (!incoming.length) return;
  if (!Array.isArray(captureDraft.images)) captureDraft.images = captureDraft.image ? [captureDraft.image] : [];
  const remainingSlots = MAX_CAPTURE_IMAGES - captureDraft.images.length;
  if (remainingSlots <= 0) {
    $('#captureImageStatus').textContent = `Đã đủ tối đa ${MAX_CAPTURE_IMAGES} ảnh. Con bấm ✕ trên từng ảnh nếu muốn đổi nhé.`;
    return;
  }
  const filesToProcess = incoming.slice(0, remainingSlots);
  const skippedLimit = incoming.length - filesToProcess.length;
  const token = ++captureImageToken;
  setCaptureReading(true, `📷 Đang chuẩn bị ${filesToProcess.length} ảnh...`, false);
  $('#captureError').textContent = '';
  $('#captureImageStatus').textContent = `Đang chuẩn bị ${filesToProcess.length} ảnh...`;
  let addedCount = 0;
  let lastError = '';
  try {
    for (const file of filesToProcess) {
      try {
        const image = await compressImageFile(file);
        if (!captureDraft || token !== captureImageToken) return;
        if (captureDraft.images.length < MAX_CAPTURE_IMAGES) {
          captureDraft.images.push(image);
          addedCount++;
        }
      } catch (error) {
        lastError = error?.message || 'Chưa thêm được ảnh.';
      }
    }
    if (!captureDraft || token !== captureImageToken) return;
    renderCaptureImagesPreview();
    if (addedCount > 0) {
      const total = captureDraft.images.length;
      const limitNote = skippedLimit > 0 ? ` (chỉ nhận tối đa ${MAX_CAPTURE_IMAGES} ảnh)` : '';
      const errNote = lastError ? ` · ${lastError}` : '';
      $('#captureImageStatus').textContent = `✓ Đã có ${total} ảnh${limitNote}${errNote}. Nạp đủ rồi thì bấm “✅ Xong! Cà Chua gom bài” nhé!`;
    } else {
      $('#captureImageStatus').textContent = lastError || 'Chưa thêm được ảnh.';
    }
  } finally {
    if (token === captureImageToken) setCaptureReading(false);
  }
}
async function handleCaptureDrop(dataTransfer) {
  if (!captureDraft || !dataTransfer) return;
  const files = [...(dataTransfer.files || [])].filter(isImageFile);
  if (!files.length && dataTransfer.items) {
    for (const item of [...dataTransfer.items]) {
      if (item.kind === 'file') {
        const candidate = item.getAsFile();
        if (candidate && (isImageFile(candidate) || item.type.startsWith('image/'))) files.push(candidate);
      }
    }
  }
  if (files.length) {
    await setCaptureImages(files);
    return;
  }
  const uriList = dataTransfer.getData('text/uri-list') || '';
  const html = dataTransfer.getData('text/html') || '';
  const htmlImgMatch = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  const urlCandidate = uriList.split(/\r?\n/).find((line) => line && !line.startsWith('#')) || htmlImgMatch?.[1] || '';
  if (urlCandidate) {
    try {
      const response = await fetch(urlCandidate);
      const blob = await response.blob();
      if (blob.type.startsWith('image/')) {
        const ext = (blob.type.split('/')[1] || 'png').replace(/[^a-z0-9]/gi, '') || 'png';
        await setCaptureImages([new File([blob], `dropped-image.${ext}`, { type: blob.type })]);
        return;
      }
    } catch {
      $('#captureImageStatus').textContent = 'Ảnh từ trang web khác bị chặn kéo trực tiếp. Con chuột phải vào ảnh → “Sao chép hình ảnh” rồi nhấn Ctrl+V vào đây nhé!';
      return;
    }
  }
  $('#captureImageStatus').textContent = 'Không nhận ra tệp ảnh. Con hãy kéo ảnh (.png, .jpg) từ máy hoặc bấm trực tiếp vào khung Hình Ảnh để chọn ảnh nhé.';
}
function startCaptureSpeech() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) { $('#captureSpeechStatus').textContent = 'Micro chưa hoạt động trên trình duyệt này. Con có thể dùng micro của bàn phím.'; return; }
  if (captureRecognition) { captureRecognition.stop(); return; }
  try {
    const recognition = new Recognition();
    captureRecognition = recognition;
    recognition.lang = 'vi-VN'; recognition.interimResults = false; recognition.maxAlternatives = 1;
    recognition.onresult = (event) => { const spoken = event.results?.[0]?.[0]?.transcript?.trim(); if (spoken) { $('#captureText').value = [$('#captureText').value.trim(), spoken].filter(Boolean).join('\n'); $('#captureSpeechStatus').textContent = 'Cà chua đã nghe và ghi lại. Con đọc xem có đúng không nhé.'; renderCaptureLoaded(); } };
    recognition.onerror = () => { $('#captureSpeechStatus').textContent = 'Micro chưa nghe được. Con có thể thử lại hoặc tự gõ.'; };
    recognition.onend = () => { captureRecognition = null; setCaptureMicState(false); };
    recognition.start();
    setCaptureMicState(true);
    $('#captureSpeechStatus').textContent = 'Micro đang nghe. Con nói bài tập, rồi bấm dừng.';
  } catch { captureRecognition = null; setCaptureMicState(false); $('#captureSpeechStatus').textContent = 'Chưa bật được micro. Con thử cho phép dùng micro trên máy nhé.'; }
}
async function continueCapturedTask(skipAi = false) {
  if (!captureDraft) return;
  if (captureImagePending && !skipAi) { $('#captureError').textContent = 'Cà Chua đang gom bài. Con đợi một chút nhé.'; return; }
  captureDraft.source = $('#captureSource')?.value || captureDraft.source || 'sheet';
  const text = $('#captureText').value.trim().slice(0, 8000);
  const images = Array.isArray(captureDraft.images) ? captureDraft.images : (captureDraft.image ? [captureDraft.image] : []);
  if (!text && !images.length) { $('#captureError').textContent = 'Con hãy dán bảng bài tập, nói hoặc thêm ảnh trước nhé.'; return; }
  captureRecognition?.stop(); captureRecognition = null;
  $('#captureError').textContent = '';

  if (skipAi) {
    captureAbortController?.abort();
    captureAbortController = null;
    setCaptureReading(false);
    const draft = { ...captureDraft, images, image: images[0] || null, text, aiTasks: null, aiError: null };
    $('#captureDialog').close();
    openReviewDialog(draft);
    return;
  }

  const token = ++captureImageToken;
  captureAbortController?.abort();
  const controller = new AbortController();
  captureAbortController = controller;
  setCaptureReading(true, '🧺 Cà Chua đang gom bài...', true);
  $('#captureSpeechStatus').textContent = '🧺 Cà Chua đang xem ảnh và chữ để gom từng bài theo môn, con đợi chút nhé...';

  try {
    const response = await fetch('/api/extract-tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text,
        imageDataUrls: images,
        imageDataUrl: images[0] || null,
        sourceTitle: sourceName(captureDraft.source),
        today: todayISO()
      }),
      signal: controller.signal
    });
    const rawText = await response.text().catch(() => '');
    let payload = {};
    try { payload = rawText ? JSON.parse(rawText) : {}; } catch { payload = {}; }
    if (token !== captureImageToken || !captureDraft) return;
    if (!response.ok) {
      const plainHint = !payload?.error && rawText ? rawText.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 140) : '';
      throw new Error(payload?.error || `Cà Chua chưa gom được bài (mã ${response.status}${plainHint ? `: ${plainHint}` : ''}).`);
    }
    const aiTasks = Array.isArray(payload?.tasks) ? payload.tasks : [];
    const draft = { ...captureDraft, text, aiTasks, aiModel: payload?.model || 'gemini-3.5-flash-lite' };
    captureAbortController = null;
    setCaptureReading(false);
    $('#captureDialog').close();
    openReviewDialog(draft);
  } catch (error) {
    if (error?.name === 'AbortError' || token !== captureImageToken) return;
    captureAbortController = null;
    setCaptureReading(false, undefined, true);
    const errText = `⚠️ ${error.message || 'Cà Chua chưa kết nối được.'} Con có thể thử lại hoặc bấm “✍️ Không đợi, con tự ghi bài”.`;
    $('#captureSpeechStatus').textContent = errText;
    $('#captureError').textContent = errText;
  }
}
function extractTaskCandidates(text) {
  const lines = String(text || '').split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
    .filter((line) => !/^(bài tập về nhà|hoạt động về nhà|hoạt động học tập ở nhà|nội dung bài tập|homework)\s*[:：]?$/i.test(line));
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
function addReviewRow(item = '', dueArg = todayISO(), subjectArg = '') {
  const data = typeof item === 'string'
    ? { title: item, due: dueArg, subject: subjectArg, required: true, type: 'homework', materials: '', note: '' }
    : (item || {});
  const title = String(data.title || '');
  const row = document.createElement('div');
  row.className = 'review-row';
  const suggestedSubject = String(data.subject || '') || studySubject({ title, source: reviewDraft?.source || '' });
  const rawDue = String(data.due || '').trim();
  const dueValue = validDate(rawDue) ? rawDue : todayISO();
  const isRequired = data.required !== false;
  const taskType = TYPE_LABELS[data.type] ? data.type : 'homework';
  const materialsValue = String(data.materials || '');
  const noteValue = String(data.note || '');
  row.innerHTML = `<div class="review-row-head"><strong>Bài ${$('#reviewList').children.length + 1}</strong><button class="button button-text button-small" type="button" data-review-remove>Bỏ dòng này</button></div><label class="field-label">Tên bài<input data-review-title type="text" maxlength="120" value="${esc(title.slice(0, 120))}" placeholder="Ví dụ: Làm bài Toán trang 15"></label><div class="review-row-grid"><label class="field-label">Môn học<input data-review-subject type="text" maxlength="50" value="${esc(suggestedSubject)}" placeholder="Ví dụ: Toán"></label><label class="field-label">Mức độ<select data-review-required><option value="yes" ${isRequired ? 'selected' : ''}>🔥 Bắt buộc</option><option value="no" ${!isRequired ? 'selected' : ''}>⭐ Khuyến khích</option></select></label><label class="field-label">Loại việc<select data-review-type><option value="homework" ${taskType === 'homework' ? 'selected' : ''}>Bài cần nộp</option><option value="review" ${taskType === 'review' ? 'selected' : ''}>Ôn tập / học thuộc</option><option value="prepare" ${taskType === 'prepare' ? 'selected' : ''}>Chuẩn bị đồ</option><option value="activity" ${taskType === 'activity' ? 'selected' : ''}>Hoạt động</option></select></label><label class="field-label">Cần xong ngày (nếu biết)<input class="review-due" data-review-due type="date" value="${esc(dueValue)}"></label></div><label class="field-label">Đồ dùng / phiếu cần lấy (nếu có)<input data-review-materials type="text" maxlength="240" value="${esc(materialsValue.slice(0, 240))}" placeholder="Ví dụ: Phiếu Toán, Vở Tự học"></label><input data-review-note type="hidden" value="${esc(noteValue.slice(0, 300))}">`;
  $('#reviewList').appendChild(row);
  return row;
}
function subjectCountText(items) {
  const counts = new Map();
  items.forEach((item) => {
    const subject = String(item?.subject || '').trim() || 'Môn khác';
    counts.set(subject, (counts.get(subject) || 0) + 1);
  });
  return [...counts].map(([subject, count]) => `${subject} ${count} bài`).join(', ');
}
function renderCaptureLoaded() {
  const loaded = $('#captureLoaded');
  if (!loaded) return;
  const images = Array.isArray(captureDraft?.images) ? captureDraft.images.length : 0;
  const hasText = Boolean($('#captureText')?.value.trim());
  const parts = [images ? `🖼️ ${images} ảnh` : '', hasText ? '✏️ có chữ' : ''].filter(Boolean);
  loaded.textContent = parts.length ? `📦 Đã nạp: ${parts.join(' · ')}` : '📦 Chưa nạp gì. Con gõ chữ, nói hoặc thêm ảnh nhé.';
  loaded.classList.toggle('is-ready', parts.length > 0);
  $('#captureContinue')?.classList.toggle('button-locked', !parts.length);
}
function renumberReviewRows() { $$('#reviewList .review-row-head strong').forEach((label, index) => { label.textContent = `Bài ${index + 1}`; }); }
function openReviewDialog(draft) {
  reviewDraft = draft;
  $('#reviewTitle').textContent = `Bài tập từ ${sourceName(draft.source)}`;
  const aiList = Array.isArray(draft.aiTasks) ? draft.aiTasks : null;
  const fallbackCandidates = aiList ? [] : extractTaskCandidates(draft.text);
  const items = aiList ? aiList : fallbackCandidates.map((title) => ({ title, due: todayISO() }));
  $('#reviewHint').textContent = aiList
    ? (aiList.length
      ? `🧺 Cà Chua gom được ${aiList.length} bài: ${subjectCountText(aiList)}. Con xem lại rồi bấm Lưu nhé!`
      : '🧺 Cà Chua chưa thấy bài nào. Con bấm “＋ Thêm bài” để tự ghi nhé.')
    : (fallbackCandidates.length
      ? 'Cà Chua chia mỗi dòng thành một bài. Con sửa chữ, chọn môn và bỏ dòng không phải bài nhé.'
      : 'Con xem ảnh hoặc thêm từng bài ở ô dưới nhé.');
  $('#reviewError').textContent = '';
  $('#reviewList').replaceChildren();
  (items.length ? items : [{ title: '', due: todayISO() }]).forEach((item) => addReviewRow(item));
  const images = Array.isArray(draft.images) ? draft.images : (draft.image ? [draft.image] : []);
  renderImageGrid($('#reviewImages'), images, 'Ảnh bài tập');
  $('#reviewDialog').showModal();
  $('#reviewList input')?.focus();
}
function backToCapture() {
  if (!reviewDraft) return;
  const draft = reviewDraft;
  const images = Array.isArray(draft.images) ? [...draft.images] : (draft.image ? [draft.image] : []);
  $('#reviewDialog').close();
  captureDraft = { source: draft.source || 'sheet', text: draft.text || '', images, image: images[0] || null, originTab: draft.originTab || currentTab };
  setCaptureReading(false);
  setCaptureMicState(false);
  const group = SOURCE_GROUPS.find((item) => item.addSource === captureDraft.source || item.sources.includes(captureDraft.source));
  $('#captureTitle').textContent = group ? groupDisplayTitle(group) : sourceName(captureDraft.source);
  if ($('#captureSource')) $('#captureSource').value = captureDraft.source;
  $('#captureText').value = draft.text || '';
  $('#captureImageInput').value = '';
  renderCaptureImagesPreview();
  $('#captureImageStatus').textContent = images.length ? `Đã có ${images.length} ảnh sẵn sàng.` : '';
  $('#captureDialog').showModal();
}
function saveReviewedTasks() {
  if (!reviewDraft) return;
  const rows = $$('#reviewList .review-row').map((row) => ({
    title: row.querySelector('[data-review-title]').value.trim(),
    subject: row.querySelector('[data-review-subject]').value.trim(),
    required: row.querySelector('[data-review-required]')?.value !== 'no',
    type: row.querySelector('[data-review-type]')?.value || 'homework',
    due: row.querySelector('[data-review-due]').value,
    materials: row.querySelector('[data-review-materials]')?.value.trim() || '',
    note: row.querySelector('[data-review-note]')?.value.trim() || ''
  }));
  const selected = rows.filter((row) => row.title);
  if (!selected.length) { $('#reviewError').textContent = 'Con giữ lại ít nhất một bài hoặc bấm “＋ Thêm bài” nhé.'; return; }
  if (selected.some((row) => row.due && !validDate(row.due))) { $('#reviewError').textContent = 'Có ngày cần xong chưa đúng. Con xem lại nhé.'; return; }
  const source = reviewDraft.source;
  const originTab = reviewDraft.originTab || 'summary';
  const matchedGroup = SOURCE_GROUPS.find((item) => item.sources.includes(source));
  const statusKey = matchedGroup?.id;
  const firstId = uid();
  const createdAt = new Date().toISOString();
  const draftImages = Array.isArray(reviewDraft.images)
    ? reviewDraft.images.filter(isValidStoredImage)
    : (isValidStoredImage(reviewDraft.image) ? [reviewDraft.image] : []);
  const tasks = selected.map(({ title, subject, required, type, due, materials, note }, index) => ({
    id: index ? uid() : firstId,
    title: title.slice(0, 120),
    source,
    type: TYPE_LABELS[type] ? type : 'homework',
    required,
    subject: subject.slice(0, 50),
    due: due || todayISO(),
    dueTime: '',
    plan: '',
    materials: materials.slice(0, 240),
    url: '',
    note: note.slice(0, 300),
    evidenceText: reviewDraft.text || '',
    evidenceImage: index ? null : (draftImages[0] || null),
    evidenceImages: index ? [] : draftImages,
    imageTaskId: index && draftImages.length ? firstId : null,
    done: false,
    completedAt: null,
    completedOn: null,
    createdAt
  }));
  const wasResolved = sourcesResolved();
  const previousStatus = statusKey ? state.daily.sourceStatus[statusKey] : undefined;
  const previousSources = [...state.daily.sources];
  state.tasks.push(...tasks);
  if (statusKey) {
    state.daily.sourceStatus[statusKey] = 'has';
    state.daily.sources = [...new Set([...state.daily.sources, statusKey])];
  }
  if (!persist()) {
    state.tasks.splice(-tasks.length);
    if (statusKey) {
      if (previousStatus === undefined) delete state.daily.sourceStatus[statusKey]; else state.daily.sourceStatus[statusKey] = previousStatus;
    }
    state.daily.sources = previousSources;
    $('#reviewError').textContent = 'Chưa lưu được ảnh và bài. Con thử dùng ảnh nhỏ hơn nhé.';
    return;
  }
  $('#reviewDialog').close();
  reviewDraft = null;
  captureDraft = null;
  render();
  if (originTab !== 'summary') {
    setTab(originTab);
  } else if (sourcesResolved()) {
    if ($('#sourceDetailDialog').open) $('#sourceDetailDialog').close();
    setTab('priority');
  } else if (currentTab !== 'summary') {
    setTab('summary');
  }
  toast(`Đã lưu ${tasks.length} bài vào ${sourceName(source)}!`);
  checkSourcesMilestone(wasResolved);
}
function priorityReason(task) {
  const today = todayISO();
  const days = daysUntilDue(task);
  if (isOverdue(task)) return days !== null && days < 0 ? `Đã quá hạn ${Math.abs(days)} ngày — cần xem ngay` : 'Đã quá hạn — cần xem ngay';
  if (days === 0) return 'Hạn nộp hôm nay';
  if (days === 1) return 'Còn 1 ngày trước hạn nộp (hạn ngày mai — cần làm hôm nay)';
  if (carryoverSince(task)) return `Làm bù từ ${dateLabel(carryoverSince(task))}`;
  if (days !== null && days >= 2) return `Còn ${days} ngày trước hạn nộp (hạn ${dateLabel(task.due)})`;
  if (task.plan === today) return 'Con định làm hôm nay';
  if (task.due) return `Hạn ${dateLabel(task.due)}`;
  return 'Chưa rõ hạn — hỏi lại cô hoặc bố mẹ';
}
function canShowFinishTodayBanner() {
  const todayTasks = state.tasks.filter(isTodayTask);
  return todayTasks.length > 0 && openRequiredTodayTasks().length === 0;
}
function taskPrepRequirements(task) {
  const basics = activePrepBasics();
  const subjectName = studySubject(task) || 'Học tập chung';
  const materials = subjectPrepMaterials(subjectName, task ? [task] : []);
  const basicDone = basics.filter(([id]) => state.daily.prepBasics.includes(id)).length;
  const matDone = materials.filter(({ key }) => state.daily.materials.includes(key)).length;
  const total = basics.length + materials.length;
  const done = basicDone + matDone;
  return {
    basics,
    subjectName,
    materials,
    basicDone,
    matDone,
    total,
    done,
    remaining: total - done,
    ready: done === total
  };
}
function prepGridColumns(count) { return count <= 3 ? Math.max(count, 1) : count === 4 ? 2 : 3; }
function renderTaskPrepDialog() {
  const dlg = $('#taskPrepDialog');
  if (!dlg) return;
  const task = state.tasks.find((t) => t.id === prepDialogTaskId);
  if (!task || task.done) {
    if (dlg.open) dlg.close();
    prepDialogTaskId = null;
    return;
  }
  const req = taskPrepRequirements(task);
  const subj = studySubject(task);
  setTextPreserveTts($('#taskPrepTitle'), subj ? `🎒 Chuẩn bị cho môn ${subj}` : '🎒 Chuẩn bị trước khi học');
  setTextPreserveTts($('#taskPrepTaskName'), `${subj ? `${subjectIcon(subj)} ` : '📖 '}${task.title}`);
  const alertEl = $('#taskPrepAlert');
  alertEl.classList.toggle('prep-summary-ready', req.ready);
  setTextPreserveTts(alertEl, req.ready
    ? '🎉 Con đã sẵn sàng 100%! Bấm nút “🚀 Xuất phát học ngay!” bên dưới để đếm giờ học nhé.'
    : `⏳ Còn ${req.remaining} thẻ hình chưa tích. Chạm vào từng việc/đồ dùng đúng môn này để mở nút Xuất phát nhé!`);
  $('#taskPrepBasicCount').textContent = `${req.basicDone}/${req.basics.length}`;
  $('#taskPrepBasicList').style.setProperty('--cols', prepGridColumns(req.basics.length));
  $('#taskPrepMatList').style.setProperty('--cols', prepGridColumns(req.materials.length));
  $('#taskPrepBasicList').innerHTML = req.basics.map(([id, ico, label, hint, parts]) => {
    const checked = state.daily.prepBasics.includes(id);
    return `<label class="prep-visual-card ${checked ? 'checked' : ''}"><input type="checkbox" data-prep-basic="${id}" ${checked ? 'checked' : ''}><span class="prep-visual-ico" aria-hidden="true">${ico}</span><strong class="prep-visual-title">${esc(label)}</strong>${hint ? `<small class="prep-visual-hint">${esc(hint)}</small>` : ''}${parts ? `<span class="prep-visual-parts">${parts.map(([partIco, partName]) => `<span class="prep-visual-part"><i aria-hidden="true">${partIco}</i>${esc(partName)}</span>`).join('')}</span>` : ''}<span class="prep-visual-tick" aria-hidden="true">${checked ? '✓' : ''}</span></label>`;
  }).join('');
  $('#taskPrepMatTitle').textContent = `${subjectIcon(req.subjectName)} Đồ dùng môn ${req.subjectName}`;
  $('#taskPrepMatCount').textContent = `${req.matDone}/${req.materials.length}`;
  $('#taskPrepMatList').innerHTML = req.materials.map(({ key, name }) => {
    const checked = state.daily.materials.includes(key);
    return `<label class="prep-visual-card ${checked ? 'checked' : ''}"><input type="checkbox" data-material="${esc(key)}" ${checked ? 'checked' : ''}><span class="prep-visual-ico" aria-hidden="true">${materialIcon(name)}</span><strong class="prep-visual-title">${esc(name)}</strong><span class="prep-visual-tick" aria-hidden="true">${checked ? '✓' : ''}</span></label>`;
  }).join('');
  const startBtn = $('#taskPrepStartBtn');
  startBtn.disabled = !req.ready;
  startBtn.textContent = req.ready
    ? '🚀 Xuất phát học ngay!'
    : `⏳ Tích đủ (${req.remaining} thẻ nữa) để Xuất phát`;
  syncLittleKidVoiceButtons();
}
const PREP_SESSION_BASIC_IDS = ['draft', 'toilet', 'drink'];
function resetPrepForNewSubject(task) {
  const subject = studySubject(task) || 'Học tập chung';
  const previous = state.daily.prepSubject || '';
  if (previous === subject) return;
  state.daily.prepSubject = subject;
  if (!previous) { persist(); return; }
  const hadTicks = state.daily.materials.length > 0 || state.daily.prepBasics.some((id) => PREP_SESSION_BASIC_IDS.includes(id));
  state.daily.materials = [];
  state.daily.prepBasics = state.daily.prepBasics.filter((id) => !PREP_SESSION_BASIC_IDS.includes(id));
  persist();
  if (hadTicks) toast(`📚 Sang môn ${subject} rồi! Con cất đồ môn cũ, lấy đồ môn mới và tích lại nhé.`);
}
function openTaskPrepDialog(taskId) {
  const task = state.tasks.find((t) => t.id === taskId);
  if (!task || task.done) return;
  if (!sourcesResolved()) { setTab('summary'); toast(`Con xem đủ ${activeSourceGroups().length} nơi giao bài ở bước 1 trước nhé.`, { mood: 'surprised' }); return; }
  if (isTaskLocked(task)) { toast('Con làm xong hết bài bắt buộc hôm nay trước để mở khóa bài này nhé! 🔒', { mood: 'surprised' }); return; }
  prepDialogTaskId = task.id;
  resetPrepForNewSubject(task);
  renderTaskPrepDialog();
  const dlg = $('#taskPrepDialog');
  if (dlg && !dlg.open) dlg.showModal();
  const req = taskPrepRequirements(task);
  if (req.ready) $('#taskPrepStartBtn')?.focus();
  else $('#closeTaskPrep')?.focus();
}
function launchFocusForTask(id) {
  const task = state.tasks.find((t) => t.id === id);
  if (!task || task.done) return;
  unlockAudio();
  startStudyClock();
  timerPostCompleteSuggestion = null;
  state.daily.prepSubject = studySubject(task) || 'Học tập chung';
  const t = state.timer;
  if (t.phase === 'focus' && t.endAt && t.endAt > Date.now()) {
    settleFocusTime();
    t.taskId = id;
    t.focusStartedAt = Date.now();
  } else if (t.phase === 'paused' && t.resumePhase === 'focus' && t.remainingMs > 0) {
    t.phase = 'focus';
    t.endAt = Date.now() + t.remainingMs;
    t.remainingMs = 0;
    t.resumePhase = null;
    t.taskId = id;
    t.breakEndedAt = null;
    t.focusStartedAt = Date.now();
  } else {
    state.timer = {
      phase: 'focus',
      endAt: Date.now() + activeFocusMs(),
      breakEndedAt: null,
      taskId: id,
      remainingMs: 0,
      resumePhase: null,
      focusStartedAt: Date.now(),
      recallCount: 0,
      lastRecallAt: null,
      parentNotifiedAt: null
    };
  }
  persist();
  setTab('timer');
  render();
  toast(`🍅 Bắt đầu học: ${task.title}`, { mood: 'focused' });
}
function startTaskPrepTimer() {
  const id = prepDialogTaskId;
  const task = state.tasks.find((t) => t.id === id);
  if (!task) return;
  const req = taskPrepRequirements(task);
  if (!req.ready) {
    toast(`Còn ${req.remaining} thẻ chuẩn bị chưa tích. Con tích hết để Xuất phát nhé!`, { mood: 'surprised' });
    return;
  }
  if ($('#taskPrepDialog')?.open) $('#taskPrepDialog').close();
  prepDialogTaskId = null;
  launchFocusForTask(task.id);
}
function renderPriority() {
  const open = state.tasks.filter((task) => !task.done);
  const requiredTonight = sortTasks(open.filter((task) => task.required !== false && isTodayTask(task)));
  const optional = sortTasks(open.filter((task) => task.required === false));
  const requiredLater = sortTasks(open.filter((task) => task.required !== false && !isTodayTask(task)));
  const todayPlanTasks = sortTasks(state.tasks.filter(isTodayTask));
  const totalCount = todayPlanTasks.length;
  const doneCount = todayPlanTasks.filter((task) => task.done).length;
  const remainingCount = totalCount - doneCount;
  const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;
  const isFinished = totalCount > 0 && remainingCount === 0;
  const isAlmostDone = totalCount > 0 && remainingCount > 0 && (remainingCount === 1 || pct >= 80);
  const paceLabel = !totalCount
    ? 'Chưa có bài trong chặng bay'
    : isFinished
      ? '🏆 ĐÃ VỀ ĐÍCH! (100%)'
      : isAlmostDone
        ? `⚡ SẮP XONG RỒI! Còn ${remainingCount} bài`
        : pct >= 50
          ? `🔥 Qua nửa chặng · Còn ${remainingCount} bài`
          : doneCount > 0
            ? `🏃 Đang tăng tốc · Còn ${remainingCount} bài`
            : '🛫 Xuất phát chặng bay';
  const paceDetail = !totalCount
    ? 'Con kiểm tra các ô nguồn bài ở Màn 1 để nạp bài vào Bản đồ chặng bay hôm nay nhé.'
    : isFinished
      ? `Tuyệt vời! Con đã hoàn thành toàn bộ ${doneCount}/${totalCount} bài hôm nay.`
      : isAlmostDone
        ? `Chỉ còn ${remainingCount} bài nữa là về đích 100%! Cố lên nhé!`
        : `Con đã hoàn thành ${doneCount}/${totalCount} bài (${pct}%), còn ${remainingCount} bài nữa.`;
  const subjectStats = new Map();
  todayPlanTasks.forEach((task) => {
    const subj = studySubject(task) || 'Môn khác';
    if (!subjectStats.has(subj)) subjectStats.set(subj, { total: 0, done: 0, active: false });
    const entry = subjectStats.get(subj);
    entry.total += 1;
    if (task.done) entry.done += 1;
    if (state.timer.taskId === task.id && !task.done) entry.active = true;
  });
  const checkpointsHTML = todayPlanTasks.length
    ? `<div class="race-checkpoints" aria-hidden="true">${todayPlanTasks.map((task) => `<span class="race-dot ${task.done ? 'done' : state.timer.taskId === task.id ? 'active' : ''}" title="${esc(task.title)}"></span>`).join('')}</div>`
    : '';
  const subjectsHTML = subjectStats.size
    ? `<div class="race-subjects">${[...subjectStats.entries()].map(([subj, stat]) => `<span class="race-subject-chip ${stat.done === stat.total ? 'done' : stat.active ? 'current' : ''}">${stat.done === stat.total ? '✓' : subjectIcon(subj)} ${esc(subj)}: ${stat.done}/${stat.total}${stat.done === stat.total ? ' · Xong!' : ''}</span>`).join('')}</div>`
    : '';
  const raceEl = $('#priorityRace');
  raceEl.className = `race-card ${isFinished ? 'is-finished' : isAlmostDone ? 'is-almost-done' : ''}`;
  raceEl.innerHTML = `
    <div class="race-header">
      <div>
        <h3>🛫 Bản đồ đường bay về đích</h3>
        <p class="muted">${esc(paceDetail)}</p>
      </div>
      <span class="race-status-pill">${esc(paceLabel)}</span>
    </div>
    <div class="race-track-wrap">
      <div class="race-track-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
        <div class="race-track-fill" style="width:${pct}%"></div>
        <span class="race-tomato-marker" style="left:${Math.max(4, Math.min(96, pct))}%" aria-hidden="true">🍅</span>
        <span class="race-finish-flag" aria-hidden="true">🏁</span>
      </div>
      ${checkpointsHTML}
    </div>
    <div class="race-metrics">
      <div class="race-metric"><strong>${doneCount}/${totalCount} bài</strong><span>Đã xong (${pct}%)</span></div>
      <div class="race-metric"><strong>${remainingCount} bài</strong><span>${requiredTonight.length ? `${requiredTonight.length} bài bắt buộc` : totalCount ? 'Xong hết bắt buộc!' : 'Chưa có bài'}</span></div>
      <div class="race-metric"><strong>${isFinished ? '🏆 Về đích!' : isAlmostDone ? '⚡ Sắp xong!' : totalCount ? '✈️ Đang bay' : '—'}</strong><span>Trạng thái</span></div>
    </div>
    ${subjectsHTML}
    ${isFinished ? '<div class="race-actions"><button id="openJournalFromRace" class="button button-primary button-small" type="button">🎤 Xong hết bài rồi! Vào 5. Nhật ký kì diệu →</button></div>' : ''}`;

  $('#finishTodayPriorityWrap')?.classList.toggle('hidden', !canShowFinishTodayBanner());

  const locked = requiredTonight.length > 0;
  const recommendation = requiredTonight[0] || optional[0] || requiredLater[0];
  $('#priorityAlert').innerHTML = recommendation
    ? (locked
      ? `<strong>🍅 Chặng tiếp theo: ${esc(recommendation.title)}</strong><span>${esc(priorityReason(recommendation))} · Chạm “▶ Học ngay thôi!” để chuẩn bị đồ rồi xuất phát!</span>`
      : `<strong>🔓 Tuyệt quá! Làm tiếp: ${esc(recommendation.title)}</strong><span>${esc(priorityReason(recommendation))}</span>`)
    : '<strong>🏆 Tất cả chặng bay hôm nay đã hoàn thành!</strong><span>Con có thể bấm “🌙 Kết thúc buổi học hôm nay” để soạn sách cho ngày mai nhé.</span>';

  const today = todayISO();
  const mainRouteTasks = sortTasks(state.tasks.filter((task) => task.required !== false && isTodayTask(task)));
  const mainIds = new Set(mainRouteTasks.map((t) => t.id));
  const bonusRouteTasks = sortTasks(state.tasks.filter((task) => !mainIds.has(task.id) && (!task.done || completedDay(task) === today)));
  let stageNum = 0;

  const stopHTML = (task, stopLocked = false) => {
    stageNum += 1;
    const isDone = Boolean(task.done);
    const isNextActive = !isDone && !stopLocked && recommendation?.id === task.id;
    const subj = studySubject(task);
    const markerText = isDone ? '✓' : stopLocked ? '🔒' : String(stageNum);
    const statusClass = isDone ? 'is-done' : stopLocked ? 'is-locked' : isNextActive ? 'is-active' : '';
    const kickerText = isDone
      ? `Chặng ${stageNum} · ✈️✓ Đã xong`
      : stopLocked
        ? `Chặng ${stageNum} · 🔒 Chờ xong bài bắt buộc`
        : isNextActive
          ? `Chặng ${stageNum} · 🚀 Ưu tiên tiếp theo`
          : `Chặng ${stageNum} · ${esc(priorityReason(task))}`;
    const metaParts = [
      subj ? `${subjectIcon(subj)} ${subj}` : TYPE_LABELS[task.type] || 'Bài học',
      sourceName(task.source),
      task.due ? `Hạn ${dateLabel(task.due)}${task.dueTime ? ` (${esc(task.dueTime)})` : ''}` : null
    ].filter(Boolean);
    const href = validUrl(task.url) && task.url ? `<a class="task-link" href="${esc(task.url)}" target="_blank" rel="noopener noreferrer">↗ Mở link bài</a>` : '';
    const actionBtns = isDone
      ? `${!task.rewardChoice && allTodayTasksDone() ? `<button class="button button-primary button-small" type="button" data-action="reward" data-id="${esc(task.id)}">🎁 Nhận sao</button>` : ''}<button class="button button-quiet button-small" type="button" data-action="toggle" data-id="${esc(task.id)}">↺ Làm lại</button>`
      : stopLocked
        ? '<button class="button button-quiet button-small" type="button" disabled>🔒 Chờ mở</button>'
        : `<button class="button button-quiet button-small" type="button" data-action="toggle" data-id="${esc(task.id)}">✓ Đã làm</button><button class="button button-primary button-small" type="button" data-action="focus" data-id="${esc(task.id)}">▶ Học ngay thôi!</button>`;
    const tools = `<div class="flight-sub-tools">${task.evidenceText || taskImage(task) ? `<button class="button button-text button-small" type="button" data-action="evidence" data-id="${esc(task.id)}" title="Xem đề gốc">👁</button>` : ''}<button class="button button-text button-small" type="button" data-action="edit" data-id="${esc(task.id)}" title="Sửa bài">✏️</button><button class="button button-text button-small" type="button" data-action="delete" data-id="${esc(task.id)}" title="Xóa bài">🗑</button></div>`;
    return `<div class="flight-stop ${statusClass}">
      <div class="flight-stop-track" aria-hidden="true"><span class="flight-marker">${markerText}</span></div>
      <article class="flight-card">
        <div class="flight-card-main">
          <div class="flight-card-kicker">${kickerText}</div>
          <p class="flight-card-title">${esc(task.title)}</p>
          <div class="flight-card-meta">${metaParts.map((x) => `<span>${esc(x)}</span>`).join('<span class="meta-dot" aria-hidden="true">·</span>')}</div>
          ${task.materials ? `<p class="task-note">🎒 Đồ cần: ${esc(task.materials)}</p>` : ''}
          ${isDone && task.studyAdvice ? `<p class="task-advice task-advice-inline">${esc(task.studyAdvice)}</p>` : ''}
          ${href}
        </div>
        <div class="flight-card-actions">${actionBtns}${tools}</div>
      </article>
    </div>`;
  };

  const mainDoneCount = mainRouteTasks.filter((t) => t.done).length;
  const bonusDoneCount = bonusRouteTasks.filter((t) => t.done).length;
  const blocks = [];
  blocks.push(`<section class="flight-stage-block">
    <div class="flight-stage-head">
      <div><h3>🔥 Chặng chính: Bài bắt buộc hôm nay</h3><span class="flight-stage-sub">Bài xong sẽ đánh dấu ✓ ngay tại chặng để con nhìn thấy tiến độ</span></div>
      <span class="count-pill">${mainDoneCount}/${mainRouteTasks.length} chặng xong</span>
    </div>
    ${mainRouteTasks.length
      ? `<div class="flight-route">${mainRouteTasks.map((task) => stopHTML(task, false)).join('')}</div>`
      : '<div class="empty"><strong>Chưa có bài bắt buộc hôm nay</strong>Con xem các ô nguồn bài ở Màn 1 để thêm bài hoặc bấm “＋ Ghi bài mới” trong Menu nhé.</div>'}
  </section>`);

  if (bonusRouteTasks.length) {
    blocks.push(`<section class="flight-stage-block">
      <div class="flight-stage-head">
        <div><h3>⭐ Chặng mở rộng: Khuyến khích &amp; Sắp đến hạn</h3><span class="flight-stage-sub">${locked ? '🔒 Tự động mở khóa khi hoàn thành hết chặng bắt buộc' : '🔓 Đã mở khóa! Con có thể học thêm bất cứ bài nào'}</span></div>
        <span class="count-pill ${locked ? 'lock-pill' : 'unlock-pill'}">${bonusDoneCount}/${bonusRouteTasks.length} xong</span>
      </div>
      <div class="flight-route">${bonusRouteTasks.map((task) => stopHTML(task, !task.done && locked)).join('')}</div>
    </section>`);
  }

  $('#priorityList').innerHTML = blocks.join('');
}
function nextRaceTask(excludeId = null) {
  const todayOpen = sortTasks(state.tasks.filter((task) => !task.done && task.id !== excludeId && !isTaskLocked(task) && isTodayTask(task)));
  if (todayOpen.length) return todayOpen[0];
  return sortTasks(state.tasks.filter((task) => !task.done && task.id !== excludeId && !isTaskLocked(task)))[0] || null;
}
function prepStatus() {
  const little = isLittleKidMode();
  const basics = activePrepBasics();
  const open = sortTasks(state.tasks.filter((task) => !task.done && isTodayTask(task)));
  const groups = new Map();
  open.forEach((task) => { const subject = studySubject(task) || 'Chưa ghi môn'; if (!groups.has(subject)) groups.set(subject, []); groups.get(subject).push(task); });
  const timerTask = state.timer?.taskId ? open.find((task) => task.id === state.timer.taskId && !isTaskLocked(task)) : null;
  const upcomingTask = timerTask || open.find((task) => !isTaskLocked(task)) || open[0] || null;
  const upcomingSubject = upcomingTask ? (studySubject(upcomingTask) || 'Chưa ghi môn') : null;
  const requiredSubjectEntries = little
    ? (upcomingSubject ? [[upcomingSubject, groups.get(upcomingSubject) || [upcomingTask]]] : [])
    : [...groups.entries()];
  const special = new Map();
  requiredSubjectEntries.forEach(([subject, tasks]) => {
    subjectPrepMaterials(subject, tasks).forEach(({ key, name }) => { if (!special.has(key)) special.set(key, name); });
  });
  const basicReady = basics.filter(([id]) => state.daily.prepBasics.includes(id)).length;
  const specialReady = [...special.keys()].filter((key) => state.daily.materials.includes(key)).length;
  const globalRemaining = basics.length + special.size - basicReady - specialReady;
  const extraRemaining = !little && currentPrepSubject !== 'all' && !groups.has(currentPrepSubject)
    ? subjectPrepMaterials(currentPrepSubject).filter(({ key }) => !state.daily.materials.includes(key)).length
    : 0;
  const remaining = globalRemaining + extraRemaining;
  return { open, groups, special, basics, upcomingTask, upcomingSubject, requiredSubjectEntries, basicReady, specialReady, globalRemaining, remaining, allGlobalReady: globalRemaining === 0, allReady: remaining === 0 };
}
function renderPrep() {
  if ($('#taskPrepDialog')?.open) renderTaskPrepDialog();
}
function renderParentChildSettings() {
  const profile = activeProfile();
  const titleEl = $('#parentChildSettingsTitle');
  const pillEl = $('#parentChildSettingsModePill');
  const focusInput = $('#parentFocusMinutes');
  const breakInput = $('#parentBreakMinutes');
  const sourcesEl = $('#parentSourcesConfigList');
  if (!titleEl || !sourcesEl) return;
  const little = isLittleKidMode(profile);
  titleEl.textContent = `⚙️ Cài đặt học tập riêng cho ${profile ? profile.name : 'bé'}`;
  if (pillEl) pillEl.textContent = little ? '🧸 Chế độ Bé nhỏ (Lớp 1–2)' : '🎒 Chế độ Bé lớn (Lớp 3–5)';
  if (focusInput && document.activeElement !== focusInput) focusInput.value = String(activeFocusMinutes(profile, state));
  if (breakInput && document.activeElement !== breakInput) breakInput.value = String(activeBreakMinutes(state));
  const enabledIds = new Set(activeSourceGroups(profile, state).map((g) => g.id));
  sourcesEl.innerHTML = SOURCE_GROUPS.map((group) => {
    const checked = enabledIds.has(group.id);
    const label = groupDisplayTitle(group, profile, state);
    return `<div class="parent-source-row">
      <label class="parent-source-toggle"><input type="checkbox" data-source-enabled-id="${group.id}" ${checked ? 'checked' : ''}><span>${esc(group.icon)} Hiện ô</span></label>
      <input type="text" maxlength="60" value="${esc(label)}" data-source-label-id="${group.id}" placeholder="${esc(defaultSourceTitle(group, profile))}" aria-label="Tên hiển thị của nguồn ${esc(group.title)}">
    </div>`;
  }).join('');
}
function saveParentChildSettings() {
  const focusRaw = Number($('#parentFocusMinutes')?.value);
  const breakRaw = Number($('#parentBreakMinutes')?.value);
  if (!Number.isFinite(focusRaw) || focusRaw < 10 || focusRaw > 30) {
    toast('Số phút học mỗi phiên cần nằm trong khoảng 10 đến 30 phút.', { mood: 'surprised' });
    $('#parentFocusMinutes')?.focus();
    return;
  }
  if (!Number.isFinite(breakRaw) || breakRaw < 3 || breakRaw > 10) {
    toast('Số phút nghỉ cần nằm trong khoảng 3 đến 10 phút.', { mood: 'surprised' });
    $('#parentBreakMinutes')?.focus();
    return;
  }
  const enabledSources = [];
  const sourceLabels = {};
  const profile = activeProfile();
  SOURCE_GROUPS.forEach((group) => {
    const chk = $(`[data-source-enabled-id="${group.id}"]`);
    const inp = $(`[data-source-label-id="${group.id}"]`);
    if (chk?.checked) enabledSources.push(group.id);
    const typed = inp?.value.trim().slice(0, 60) || '';
    if (typed && typed !== defaultSourceTitle(group, profile)) {
      sourceLabels[group.id] = typed;
    }
  });
  if (!enabledSources.length) {
    toast('Cần bật ít nhất 1 ô nguồn bài cho bé nhé.', { mood: 'surprised' });
    return;
  }
  state.studySettings = {
    focusMinutes: Math.round(focusRaw),
    breakMinutes: Math.round(breakRaw),
    sourceLabels,
    enabledSources
  };
  if (!persist()) { toast('Chưa lưu được cài đặt của bé.'); return; }
  render();
  toast(`✅ Đã lưu cài đặt cho ${profile?.name || 'bé'}: Học ${Math.round(focusRaw)}p / Nghỉ ${Math.round(breakRaw)}p!`);
}
function resetParentChildSettings() {
  state.studySettings = { focusMinutes: null, breakMinutes: null, sourceLabels: {}, enabledSources: null };
  if (!persist()) return;
  render();
  toast(`↺ Đã đưa cài đặt của ${activeProfile()?.name || 'bé'} về mặc định theo lớp!`);
}
function renderParent() {
  const open = sortTasks(state.tasks.filter((t) => !t.done && isTodayTask(t)));
  const checkSources = activeCheckSources();
  const unviewed = checkSources.filter(([id]) => !state.daily.sources.includes(id));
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
  const wheelOutcome = state.daily.rewardOutcome?.type === 'wheel' ? state.daily.rewardOutcome : null;
  const wheelHTML = wheelOutcome
    ? `<div class="parent-reward-item"><div><strong>🎡 Quà may mắn hôm nay: ${esc(wheelOutcome.label)}</strong><span class="muted">${wheelOutcome.confirmedAt ? 'Bố mẹ đã xác nhận trao quà cho con.' : 'Con vừa quay trúng trên vòng quay gia đình đã thống nhất!'}</span></div>${wheelOutcome.confirmedAt ? '<span class="badge badge-done">✓ Bố mẹ đã trao quà</span>' : '<button class="button button-primary button-small" type="button" data-confirm-wheel-prize>Bố mẹ đã trao quà ✓</button>'}</div>`
    : '';
  const rewardRequests = state.tasks.filter((task) => task.done && task.rewardChoice === 'mom' && !task.momRewardedAt);
  const taskRewardsHTML = rewardRequests.map((task) => `<div class="parent-reward-item"><div><strong>💌 ${esc(task.title)}</strong><span class="muted">Con đã xong bài và muốn mẹ xem.</span></div><button class="button button-quiet button-small" type="button" data-mom-reward="${esc(task.id)}">Mẹ đã thưởng ✓</button></div>`).join('');
  $('#parentRewardRequests').innerHTML = (wheelHTML || taskRewardsHTML) ? `${wheelHTML}${taskRewardsHTML}` : '<p class="muted">Chưa có lời nhắn xin thưởng hoặc quà quay may mắn nào hôm nay.</p>';
  const completedToday = completed.filter((t) => completedDay(t) === todayISO()).length;
  const facts = [];
  const sourceDoneCount = checkSources.filter(([id]) => state.daily.sources.includes(id)).length;
  if (sourceDoneCount) facts.push(`Con đã tự xem ${sourceDoneCount} nguồn giao việc.`);
  if (completedToday) facts.push(`Con đã đánh dấu xong ${completedToday} việc hôm nay.`);
  const readyMaterials = materialItems().filter(({ key }) => state.daily.materials.includes(key)).length;
  if (readyMaterials) facts.push(`Con đã chuẩn bị ${readyMaterials} món đồ cần dùng.`);
  $('#effortFacts').innerHTML = facts.length ? facts.map((f) => `<div class="fact">✦ ${esc(f)}</div>`).join('') : '<p class="muted">Những bước con tự làm sẽ hiện ở đây. Bố mẹ cũng có thể khen điều con đã cố gắng mà ứng dụng chưa nhìn thấy.</p>';
  if (document.activeElement !== $('#effortInput')) $('#effortInput').value = state.daily.effort || '';
  if (document.activeElement !== $('#rewardRules')) $('#rewardRules').value = state.rewardRules || '';
  renderParentProfiles();
  renderParentChildSettings();
  renderParentNotifySection();
}
function renderParentNotifySection() {
  const cfg = state.parentNotify || {};
  if (document.activeElement !== $('#parentTelegramToken')) $('#parentTelegramToken').value = cfg.telegramToken || '';
  if (document.activeElement !== $('#parentTelegramChatId')) $('#parentTelegramChatId').value = cfg.telegramChatId || '';
  if (document.activeElement !== $('#parentWebhookUrl')) $('#parentWebhookUrl').value = cfg.webhookUrl || '';
  const perm = 'Notification' in window ? Notification.permission : 'unsupported';
  $('#browserNotifyStatus').textContent = perm === 'granted'
    ? '✓ Trình duyệt đã bật quyền thông báo cho bố mẹ.'
    : perm === 'denied'
      ? 'Trình duyệt đang chặn thông báo. Bố mẹ vẫn nhận cảnh báo bằng chuông, giọng nói hoặc Telegram/Webhook.'
      : perm === 'unsupported'
        ? 'Trình duyệt này không hỗ trợ thông báo đẩy; dùng chuông trên máy hoặc Telegram/Webhook.'
        : 'Chưa bật thông báo trình duyệt.';
  const alerts = state.daily.parentAlerts || [];
  $('#parentAlertLog').innerHTML = alerts.length
    ? alerts.slice().reverse().map((item) => `<div class="parent-alert-item"><strong>📣 ${esc(item.timeLabel)}</strong> — ${esc(item.message)} <span class="muted">(${esc(item.channelStatus)})</span></div>`).join('')
    : '<p class="muted">Hôm nay chưa có lần nào con nghỉ quá giờ sau 3 lần gọi.</p>';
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
  else $('#finishMessage').textContent = 'Khi bắt đầu đồng hồ học, Pomodoro sẽ tính 90 phút.';
  $('#wardrobeHint').textContent = unlocked ? 'Con đã mở khóa tủ đồ! Chọn một món để cà chua mặc khi chạy.' : 'Đạt mục tiêu 90 phút một ngày để mở khóa tủ đồ.';
  const selected = OUTFITS[r.outfit] ? r.outfit : 'plain';
  $('#wardrobePreview').innerHTML = `<div class="dressed-tomato">${tomatoSvg('happy')}<span aria-hidden="true">${OUTFITS[selected][1]}</span></div><strong>${esc(OUTFITS[selected][0])}</strong>`;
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
  if (!sourcesResolved()) { toast(`Con xem đủ ${activeSourceGroups().length} nơi giao bài trước nhé.`); return; }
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
  const configured = Boolean((window.POMODORO_CONFIG || window.PORODOMO_CONFIG)?.googleClientId);
  $('#gmailStatus').textContent = message || (parentEmail ? `Đã kết nối: ${parentEmail}. Chỉ gửi thư khi chọn phần thưởng qua email.` : configured ? 'Chưa kết nối Gmail.' : 'Cần bố mẹ hoặc giáo viên cài mã Google Client ID theo hướng dẫn trong README.');
  $('#gmailConnect').disabled = !configured;
  $('#gmailConnect').textContent = parentEmail ? 'Đổi tài khoản Gmail' : 'Kết nối Gmail của bố mẹ';
  $('#gmailDisconnect').classList.toggle('hidden', !parentEmail);
}
function connectGmail() {
  const clientId = (window.POMODORO_CONFIG || window.PORODOMO_CONFIG)?.googleClientId;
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
  const body = `Pomodoro báo tin vui!\r\n\r\nCon đã có ${milestone * 5} ngày hoàn thành bài học trong 90 phút. Con chọn để bố mẹ tự quyết định một phần thưởng ngoài đời.\r\n\r\nBố mẹ hãy cùng con kiểm tra lại các bài đã làm và thỏa thuận phần thưởng phù hợp nhé.\r\n`;
  const mime = `To: ${parentEmail}\r\nSubject: Pomodoro - 5 ngay hoc trong 90 phut\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n${body}`;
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
  $('#libraryBooks').innerHTML = BOOKS.map((book) => `<article class="book-card book-${book.color}"><div class="book-cover" aria-hidden="true"><span>${book.icon}</span><small>POMODORO • TRUYỆN NGẮN</small></div><div class="book-card-body"><p class="eyebrow">${esc(book.trait)}</p><h3>${esc(book.title)}</h3><p>${esc(book.description)}</p><div class="book-card-footer"><span class="book-read-status">${state.libraryRead.includes(book.id) ? '✓ Đã đọc' : '3 trang'}</span><button class="button button-quiet button-small" type="button" data-book="${book.id}">${state.libraryRead.includes(book.id) ? 'Đọc lại' : 'Mở sách'}</button></div></div></article>`).join('');
}
function renderBookPage() {
  const book = BOOKS.find((item) => item.id === currentBookId);
  if (!book) return;
  setTextPreserveTts($('#bookTrait'), book.trait);
  setTextPreserveTts($('#bookTitle'), book.title);
  setTextPreserveTts($('#bookPage'), book.pages[currentBookPage]);
  $('#bookPageCount').textContent = `Trang ${currentBookPage + 1}/${book.pages.length}`;
  const last = currentBookPage === book.pages.length - 1;
  setTextPreserveTts($('#bookReflection'), last ? `Cùng nghĩ và kể: ${book.question}` : '');
  $('#bookReflection').classList.toggle('hidden', !last);
  $('#bookPrev').disabled = currentBookPage === 0;
  $('#bookNext').classList.toggle('hidden', last);
  $('#bookDone').classList.toggle('hidden', !last);
  syncLittleKidVoiceButtons();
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
function renderJournal() {
  const todayTasks = state.tasks.filter(isTodayTask);
  const doneCount = todayTasks.filter((t) => t.done).length;
  const totalCount = todayTasks.length;
  const remaining = totalCount - doneCount;
  const allDone = totalCount > 0 && remaining === 0;
  const gate = $('#journalGateAlert');
  if (!gate) return;
  mountTomato($('#journalHeroTomato'), allDone ? 'celebrate' : 'interview', { prop: 'interview_mic' });
  gate.classList.toggle('is-ready', allDone);
  gate.textContent = allDone
    ? `🎉 Con đã xong hết ${doneCount}/${totalCount} bài hôm nay! Kể cho Cà Chua nghe nhé.`
    : totalCount > 0
      ? `Đã xong ${doneCount}/${totalCount} bài hôm nay — con có thể trả lời 3 câu hỏi bên dưới.`
      : 'Kể cho Cà Chua nghe về ngày hôm nay nhé!';
  const currentJournal = state.daily.journal || { mood: '', entry: '', updatedAt: null };
  $('#journalMoodList').innerHTML = JOURNAL_MOODS.map(([id, label]) => {
    const [emoji, ...rest] = label.split(' ');
    return `<button class="journal-mood-chip ${currentJournal.mood === id ? 'active' : ''}" type="button" data-journal-mood="${id}" aria-pressed="${currentJournal.mood === id}"><span class="mood-emoji" aria-hidden="true">${esc(emoji)}</span><span class="mood-text">${esc(rest.join(' '))}</span></button>`;
  }).join('');
  const questionsGrid = $('#journalQuestionsGrid');
  if (questionsGrid) {
    questionsGrid.innerHTML = JOURNAL_QUESTIONS.map((item) => {
      const picked = selectedJournalQuestionId === item.id;
      return `<button class="journal-question-card ${picked ? 'is-picked' : ''}" type="button" data-journal-question="${esc(item.id)}" aria-pressed="${picked}">
        <span class="journal-question-num">${esc(item.label)}</span>
        <span class="journal-question-text">${esc(item.question)}</span>
      </button>`;
    }).join('');
  }
  const input = $('#journalInput');
  if (document.activeElement !== input) input.value = currentJournal.entry || '';
  $('#journalCharCount').textContent = `${input.value.length}/1000 chữ`;
  const replyBox = $('#journalTomatoReply');
  if (currentJournal.entry) {
    const moodLabel = JOURNAL_MOODS.find(([id]) => id === currentJournal.mood)?.[1] || '🍅 Cà Chua lắng nghe';
    replyBox.classList.remove('hidden');
    replyBox.innerHTML = `🍅 Cà Chua đã ghi nhận (${esc(moodLabel)}): “Cảm ơn con đã chia sẻ thật lòng!${allDone ? ' Chúc mừng con đã hoàn thành hết bài hôm nay!' : ''}”`;
  } else {
    replyBox.classList.add('hidden');
  }
  $('#journalNextRewardWrap').classList.toggle('hidden', !currentJournal.entry);
  const history = [...(state.journals || [])].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  $('#journalHistoryCount').textContent = `${history.length} trang`;
  $('#journalHistoryList').innerHTML = history.length
    ? history.map((item) => {
      const moodLabel = JOURNAL_MOODS.find(([id]) => id === item.mood)?.[1] || '📝 Nhật ký';
      return `<article class="journal-history-item"><div class="journal-history-head"><strong>${esc(dateLabel(item.date))} · ${esc(moodLabel)}</strong><span class="count-pill">${item.completedCount || 0}/${item.totalCount || 0} bài</span></div><p>${esc(item.entry)}</p></article>`;
    }).join('')
    : '<p class="muted">Chưa có trang nhật ký nào.</p>';
}
function setJournalMicState(recording) {
  const btn = $('#journalMicBtn');
  if (!btn) return;
  btn.classList.toggle('is-recording', Boolean(recording));
  btn.setAttribute('aria-pressed', String(Boolean(recording)));
  btn.textContent = recording ? '■ Dừng' : '🎤 Nói kể';
}
function toggleJournalSpeech() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const statusEl = $('#journalMicStatus');
  if (!Recognition) {
    if (statusEl) statusEl.textContent = 'Trình duyệt chưa hỗ trợ micro giọng nói — con dùng micro bàn phím hoặc gõ trực tiếp nhé!';
    toast('Trình duyệt chưa hỗ trợ micro giọng nói.');
    return;
  }
  if (journalRecognition) {
    try { journalRecognition.stop(); } catch { /* ignore */ }
    journalRecognition = null;
    setJournalMicState(false);
    return;
  }
  try {
    const recognition = new Recognition();
    journalRecognition = recognition;
    recognition.lang = 'vi-VN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const spoken = event.results?.[0]?.[0]?.transcript?.trim();
      if (spoken) {
        const input = $('#journalInput');
        const nextVal = [input.value.trim(), spoken].filter(Boolean).join(' ').slice(0, 1000);
        input.value = nextVal;
        $('#journalCharCount').textContent = `${nextVal.length}/1000 chữ`;
        state.daily.journal ||= { mood: '', entry: '', updatedAt: null };
        state.daily.journal.entry = nextVal;
        persist();
        if (statusEl) statusEl.textContent = '🎙️ Phóng viên Cà Chua đã ghi lại lời con kể!';
      }
    };
    recognition.onerror = () => {
      if (statusEl) statusEl.textContent = 'Micro chưa nghe rõ. Con thử bấm nói lại hoặc gõ nhé!';
    };
    recognition.onend = () => {
      journalRecognition = null;
      setJournalMicState(false);
    };
    recognition.start();
    setJournalMicState(true);
    if (statusEl) statusEl.textContent = '🎙️ Cà Chua đang giơ mic nghe con kể... Nói xong bấm Dừng nhé!';
  } catch {
    journalRecognition = null;
    setJournalMicState(false);
    if (statusEl) statusEl.textContent = 'Chưa bật được micro trên thiết bị này.';
  }
}
function saveJournal() {
  try { journalRecognition?.stop(); } catch { /* ignore */ }
  journalRecognition = null;
  setJournalMicState(false);
  const entry = $('#journalInput').value.trim().slice(0, 1000);
  if (!entry) {
    toast('Con chạm micro để nói kể hoặc gõ vài dòng cho Phóng viên Cà Chua trước nhé!');
    $('#journalInput').focus();
    return;
  }
  const today = todayISO();
  const todayTasks = state.tasks.filter(isTodayTask);
  const completedCount = todayTasks.filter((t) => t.done).length;
  const totalCount = todayTasks.length;
  const mood = state.daily.journal?.mood || '';
  const updatedAt = new Date().toISOString();
  state.daily.journal = { mood, entry, updatedAt };
  state.journals ||= [];
  const existingIdx = state.journals.findIndex((item) => item.date === today);
  const record = { date: today, mood, entry, completedCount, totalCount, updatedAt };
  if (existingIdx >= 0) state.journals[existingIdx] = record;
  else state.journals.push(record);
  if (!persist()) { toast('Chưa lưu được nhật ký. Con thử lại nhé.'); return; }
  render();
  setTab('reward');
  toast('🏆 Cà Chua đã lưu nhật ký và mời con đến 6. Góc khen thưởng!');
}
function activeFamilyPrizes() {
  const prizes = Array.isArray(state.familyAgreement?.prizes) ? state.familyAgreement.prizes.map((p) => String(p || '').trim()).filter(Boolean) : [];
  return prizes.length >= 2 ? prizes : [...DEFAULT_FAMILY_PRIZES];
}
function buildTomatoPraise() {
  const todayTasks = state.tasks.filter(isTodayTask);
  const totalCount = todayTasks.length;
  const doneCount = todayTasks.filter((t) => t.done).length;
  const allDone = totalCount > 0 && doneCount === totalCount;
  const journal = state.daily.journal || { mood: '', entry: '' };
  const hasJournal = Boolean(journal.entry);
  const moodEntry = JOURNAL_MOODS.find(([id]) => id === journal.mood);
  const moodLabel = moodEntry ? moodEntry[1] : '';

  let headline = '🍅 Cà Chua khen ngợi tinh thần học tập của con hôm nay!';
  let body = 'Mỗi bước con tự xem bài, chuẩn bị đồ dùng và tập trung ngồi bàn học đều đáng tự hào lắm!';
  if (allDone && hasJournal) {
    headline = `🌟 Tuyệt vời! Con đã hoàn thành ${doneCount}/${totalCount} bài và viết nhật ký rất chân thật!`;
    if (journal.mood === 'tired') body = 'Dù hôm nay có lúc hơi mệt nhưng con vẫn kiên trì hoàn thành hết mọi bài tập — Cà Chua cực kỳ khâm phục nghị lực của con!';
    else if (journal.mood === 'tricky') body = 'Gặp bài khó mà con không bỏ cuộc, còn tự nhìn lại cảm xúc trong nhật ký để tiến bộ hơn. Quá bản lĩnh!';
    else if (journal.mood === 'proud' || journal.mood === 'excited') body = 'Năng lượng tự hào và hào hứng của con hôm nay thật rực rỡ! Con xứng đáng được tự thưởng và nhận lời khen từ cả nhà!';
    else if (journal.mood === 'calm') body = 'Con giữ nhịp học bình tĩnh, đều đặn và rất tập trung. Đó chính là bí quyết của học sinh siêu giỏi đấy!';
    else body = 'Con đã đi trọn vẹn hành trình từ tổng hợp bài, chuẩn bị đồ, học Pomodoro đến phỏng vấn nhật ký. Quá xuất sắc!';
  } else if (hasJournal) {
    headline = `📔 Cảm ơn con đã chia sẻ nhật ký (${doneCount}/${totalCount} bài đã xong)!`;
    body = 'Việc nói thật cảm xúc của mình giúp con hiểu bản thân hơn mỗi ngày. Con chọn một phần thưởng khích lệ bản thân bên dưới nhé!';
  } else if (doneCount > 0) {
    headline = `💪 Cà Chua khen con đã hoàn thành ${doneCount}/${totalCount} bài hôm nay!`;
    body = 'Con có thể sang mục “6. Nhật ký” kể thêm cảm xúc cho Cà Chua nghe hoặc chọn phần thưởng hôm nay bên dưới nhé!';
  }
  const childName = state.familyAgreement?.childName?.trim() || activeProfile()?.name || '';
  if (childName) headline = `${childName} ơi: ${headline}`;
  return { headline, body, doneCount, totalCount, allDone, hasJournal, moodLabel };
}
function renderRewardScreen() {
  const praiseEl = $('#rewardTomatoPraise');
  if (!praiseEl) return;
  const praise = buildTomatoPraise();
  $('#tomatoPointsTotal').textContent = `${state.tomatoPoints || 0} điểm`;
  praiseEl.innerHTML = `<div class="reward-praise-head"><div class="reward-praise-avatar" aria-hidden="true">${tomatoSvg(praise.allDone ? 'celebrate' : 'happy', { prop: 'trophy' })}</div><div><p class="eyebrow">LỜI KHEN &amp; ĐỘNG VIÊN TỪ CÀ CHUA</p><h3>${esc(praise.headline)}</h3><p class="muted">${esc(praise.body)}</p></div></div><div class="reward-praise-badges"><span class="badge badge-done">✓ ${praise.doneCount}/${praise.totalCount} bài hôm nay</span>${praise.moodLabel ? `<span class="badge">${esc(praise.moodLabel)}</span>` : ''}<span class="badge ${praise.hasJournal ? 'badge-done' : 'badge-soon'}">${praise.hasJournal ? '📔 Đã phỏng vấn nhật ký' : '📝 Chưa viết nhật ký'}</span><span class="badge">🪙 ${state.rewards.coins} xu Tủ đồ</span></div>`;

  const prizes = activeFamilyPrizes();
  const sliceDeg = 360 / prizes.length;
  const stops = prizes.map((_, i) => `${WHEEL_COLORS[i % WHEEL_COLORS.length]} ${(i * sliceDeg).toFixed(2)}deg ${((i + 1) * sliceDeg).toFixed(2)}deg`).join(', ');
  const wheelDisc = $('#luckyWheelDisc');
  wheelDisc.style.background = `conic-gradient(from 0deg, ${stops})`;
  wheelDisc.style.transform = `rotate(${wheelRotation}deg)`;

  const outcome = state.daily.rewardOutcome;
  $('#luckyWheelPrizeList').innerHTML = prizes.map((prize, i) => {
    const won = outcome?.type === 'wheel' && outcome.label === prize;
    return `<li class="${won ? 'reward-prize-won' : ''}"><span class="lucky-prize-swatch" style="background:${WHEEL_COLORS[i % WHEEL_COLORS.length]}" aria-hidden="true"></span><span>${won ? '🎉 ' : ''}${esc(prize)}</span></li>`;
  }).join('');

  $('#rewardOptionPoints').classList.toggle('selected', outcome?.type === 'points');
  $('#rewardOptionWheel').classList.toggle('selected', outcome?.type === 'wheel');
  const chooseBtn = $('#chooseTomatoPointsBtn');
  const spinBtn = $('#spinParentWheelBtn');
  if (wheelSpinning) {
    chooseBtn.disabled = true;
    spinBtn.disabled = true;
    spinBtn.textContent = '🎡 Đang quay vòng quay...';
  } else if (outcome) {
    chooseBtn.disabled = true;
    spinBtn.disabled = true;
    chooseBtn.textContent = outcome.type === 'points' ? '✓ Đã nhận điểm hôm nay' : 'Đã chọn quà từ bố mẹ';
    spinBtn.textContent = outcome.type === 'wheel' ? '✓ Đã quay xong hôm nay' : 'Đã nhận điểm Cà Chua';
  } else if (!allTodayTasksDone()) {
    chooseBtn.disabled = true;
    spinBtn.disabled = true;
    chooseBtn.textContent = '🔒 Xong hết bài hôm nay để nhận điểm';
    spinBtn.textContent = '🔒 Xong hết bài hôm nay để quay quà';
  } else {
    chooseBtn.disabled = false;
    spinBtn.disabled = false;
    chooseBtn.textContent = praise.allDone && praise.hasJournal ? '🍅 Nhận +15 Điểm thưởng Cà Chua' : '🍅 Nhận +10 Điểm thưởng Cà Chua';
    spinBtn.textContent = '🎡 Quay quà may mắn từ bố mẹ';
  }

  const outcomeBox = $('#rewardOutcomeBox');
  if (outcome) {
    outcomeBox.classList.remove('hidden');
    if (outcome.type === 'points') {
      outcomeBox.innerHTML = `🍅⭐ <strong>Chúc mừng con!</strong> Con vừa nhận <strong>+${outcome.pointsEarned} Điểm Cà Chua</strong> (tổng <strong>${state.tomatoPoints} điểm</strong>) và <strong>+1 xu</strong> trong Tủ đồ Cà Chua!`;
    } else {
      const delivery = state.familyAgreement?.deliveryNote?.trim();
      outcomeBox.innerHTML = `🎡🎁 <strong>Con quay trúng: “${esc(outcome.label)}”</strong><br><span>${outcome.confirmedAt ? '✓ Bố mẹ đã xác nhận trao quà cho con!' : '💌 Quà đã gửi sang mục “Mẹ xem nhanh” để bố mẹ trao cho con.'}${delivery ? ` · Thời điểm trao quà: ${esc(delivery)}` : ''}</span>`;
    }
  } else {
    outcomeBox.classList.add('hidden');
  }
}
function chooseTomatoPoints() {
  if (wheelSpinning || state.daily.rewardOutcome) return;
  if (!allTodayTasksDone()) { toast('🔒 Con làm xong hết bài hôm nay rồi mới nhận thưởng nhé!', { mood: 'surprised' }); return; }
  const praise = buildTomatoPraise();
  const pointsEarned = praise.allDone && praise.hasJournal ? 15 : 10;
  state.tomatoPoints = (state.tomatoPoints || 0) + pointsEarned;
  state.rewards.coins = (state.rewards.coins || 0) + 1;
  state.daily.rewardOutcome = {
    type: 'points',
    label: `+${pointsEarned} Điểm Cà Chua & +1 xu`,
    pointsEarned,
    createdAt: new Date().toISOString(),
    confirmedAt: new Date().toISOString()
  };
  if (!persist()) { toast('Chưa lưu được điểm thưởng. Con thử lại nhé.'); return; }
  unlockAudio();
  warningChime();
  render();
  toast(`🍅⭐ Tuyệt vời! Con nhận được +${pointsEarned} Điểm Cà Chua và +1 xu!`);
}
function spinParentWheel() {
  if (wheelSpinning || state.daily.rewardOutcome) return;
  if (!allTodayTasksDone()) { toast('🔒 Con làm xong hết bài hôm nay rồi mới nhận thưởng nhé!', { mood: 'surprised' }); return; }
  const prizes = activeFamilyPrizes();
  if (prizes.length < 2) { toast('Cần ít nhất 2 món quà trong Thỏa thuận gia đình để quay!'); return; }
  const winIdx = Math.floor(Math.random() * prizes.length);
  const sliceDeg = 360 / prizes.length;
  const jitter = (Math.random() - 0.5) * sliceDeg * 0.5;
  const centerAngle = (winIdx + 0.5) * sliceDeg + jitter;
  const targetMod = ((360 - (centerAngle % 360)) + 360) % 360;
  const currentMod = ((wheelRotation % 360) + 360) % 360;
  const delta = (targetMod - currentMod + 360) % 360 + 5 * 360;
  wheelRotation += delta;
  wheelSpinning = true;
  unlockAudio();
  bell();
  renderRewardScreen();
  setTimeout(() => {
    wheelSpinning = false;
    const prizeLabel = prizes[winIdx];
    state.daily.rewardOutcome = {
      type: 'wheel',
      label: prizeLabel,
      prizeIndex: winIdx,
      createdAt: new Date().toISOString(),
      confirmedAt: null
    };
    persist();
    render();
    warningChime();
    toast(`🎡🎉 Chúc mừng con quay trúng: ${prizeLabel}!`);
  }, 3300);
}
function confirmWheelPrize() {
  const outcome = state.daily.rewardOutcome;
  if (!outcome || outcome.type !== 'wheel' || outcome.confirmedAt) return;
  outcome.confirmedAt = new Date().toISOString();
  if (!persist()) { outcome.confirmedAt = null; toast('Chưa lưu được xác nhận. Bố mẹ thử lại nhé.'); return; }
  render();
  toast('💚 Cà Chua đã ghi nhận bố mẹ trao quà cho con rồi!');
}
function readAgreementPrizeInputs() {
  const inputs = $$('#agreementPrizeList [data-agreement-prize-input]');
  if (!inputs.length) return activeFamilyPrizes();
  return inputs.map((el) => el.value.trim());
}
function renderAgreementScreen() {
  const banner = $('#agreementStatusBanner');
  if (!banner) return;
  const ag = state.familyAgreement || defaultFamilyAgreement();
  const prizes = activeFamilyPrizes();
  banner.classList.toggle('prep-summary-ready', Boolean(ag.agreedAt));
  if (ag.agreedAt) {
    const agreedTime = new Date(ag.agreedAt).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
    banner.innerHTML = `<strong>✅ Cả gia đình đã bàn bạc và thống nhất lúc ${esc(agreedTime)}.</strong><span>${ag.parentName || ag.childName ? `Bố/mẹ: ${esc(ag.parentName || 'Đã đồng ý')} · Con: ${esc(ag.childName || 'Đã đồng ý')}` : 'Con và bố mẹ có thể cập nhật thêm món quà mới bất cứ lúc nào.'}</span>`;
  } else {
    banner.innerHTML = '<strong>🤝 Gia đình chưa bấm lưu bản thống nhất chính thức.</strong><span>Bố mẹ và con hãy cùng bàn bạc điều kiện, thời điểm trao quà và danh sách quà quay may mắn rồi bấm “Cả nhà thống nhất &amp; Lưu thỏa thuận” nhé!</span>';
  }
  if (document.activeElement !== $('#agreementRulesInput')) $('#agreementRulesInput').value = ag.rules || '';
  if (document.activeElement !== $('#agreementDeliveryInput')) $('#agreementDeliveryInput').value = ag.deliveryNote || '';
  if (document.activeElement !== $('#agreementParentName')) $('#agreementParentName').value = ag.parentName || '';
  if (document.activeElement !== $('#agreementChildName')) $('#agreementChildName').value = ag.childName || '';
  $('#agreementPrizeCount').textContent = `${prizes.length} món`;
  $('#agreementPrizeList').innerHTML = prizes.map((prize, i) => `<div class="agreement-prize-row"><span class="lucky-prize-swatch" style="background:${WHEEL_COLORS[i % WHEEL_COLORS.length]}" aria-hidden="true"></span><input type="text" maxlength="80" value="${esc(prize)}" data-agreement-prize-input="${i}" aria-label="Món quà số ${i + 1}"><button class="button button-text button-small" type="button" data-remove-prize="${i}">Xóa</button></div>`).join('');
}
function addAgreementPrize() {
  const input = $('#newAgreementPrizeInput');
  const nextPrize = input.value.trim().slice(0, 80);
  if (!nextPrize) { toast('Hãy nhập tên món quà trước khi thêm nhé!'); input.focus(); return; }
  const current = readAgreementPrizeInputs().filter(Boolean);
  if (current.length >= 10) { toast('Vòng quay nên giữ tối đa 10 món quà để con dễ nhìn nhé!'); return; }
  state.familyAgreement.prizes = [...current, nextPrize];
  input.value = '';
  persist();
  renderAgreementScreen();
  renderRewardScreen();
  toast('🎁 Đã thêm món quà vào vòng quay gia đình!');
}
function removeAgreementPrize(index) {
  const current = readAgreementPrizeInputs().filter(Boolean);
  if (current.length <= 2) { toast('Cần giữ ít nhất 2 món quà trên vòng quay may mắn nhé!'); return; }
  current.splice(index, 1);
  state.familyAgreement.prizes = current;
  persist();
  renderAgreementScreen();
  renderRewardScreen();
}
function saveFamilyAgreement() {
  const rules = $('#agreementRulesInput').value.trim().slice(0, 500);
  const deliveryNote = $('#agreementDeliveryInput').value.trim().slice(0, 200);
  const parentName = $('#agreementParentName').value.trim().slice(0, 60);
  const childName = $('#agreementChildName').value.trim().slice(0, 60);
  const prizes = readAgreementPrizeInputs().filter(Boolean).slice(0, 10);
  if (prizes.length < 2) { toast('Cả nhà hãy giữ ít nhất 2 món quà để quay vòng quay may mắn nhé!'); return; }
  state.familyAgreement = {
    rules: rules || defaultFamilyAgreement().rules,
    deliveryNote: deliveryNote || defaultFamilyAgreement().deliveryNote,
    parentName,
    childName,
    agreedAt: new Date().toISOString(),
    prizes
  };
  state.rewardRules = state.familyAgreement.rules;
  if (!persist()) { toast('Chưa lưu được thỏa thuận. Bố mẹ thử lại nhé.'); return; }
  render();
  toast('🤝 Cả nhà đã thống nhất & lưu thỏa thuận khen thưởng!');
}
function render() { ensureToday(); if (currentTab === 'break' && !isBreakUnlocked()) currentTab = 'summary'; renderHeaderProfile(); renderTodayStars(); renderHeroTomato(); renderStats(); renderSources(); renderMaterials(); renderTasks(); renderSummary(); renderPriority(); renderPrep(); renderParent(); renderRewards(); renderLibrary(); renderGmailStatus(); renderTimer(); renderBreakScreen(); renderJournal(); renderRewardScreen(); renderAgreementScreen(); if ($('#timetableDialog')?.open) renderTimetableDialog(); updateTabLocks(); renderCompanion(); syncLittleKidVoiceButtons(); if (!$('#profilePickerOverlay')?.classList.contains('hidden')) renderProfilePicker(); }

function openTaskDialog(task = null, suggestedSource = 'sheet', draft = null) {
  captureDraft = draft;
  editingId = task?.id || null;
  $('#taskForm').reset();
  refreshSourceSelectOptions(task?.source || suggestedSource);
  $('#formError').textContent = '';
  $('#dialogTitle').textContent = task ? 'Sửa bài đã ghi' : 'Ghi bài mới';
  const reviewImagesList = Array.isArray(draft?.images) && draft.images.length
    ? draft.images.filter(isValidStoredImage)
    : (isValidStoredImage(draft?.image) ? [draft.image] : (task ? taskImages(task) : []));
  $('#taskDialogHint').textContent = reviewImagesList.length ? 'Cà chua đã giữ ảnh. Con xem lại chữ, ghi tên bài và ngày cần xong rồi bấm “Lưu bài” nhé. Nếu ảnh có nhiều bài, con ghi từng bài.' : 'Ghi tên bài và nơi cô giao trước. Các ô khác con có thể điền sau.';
  $('#taskImageReview').classList.toggle('hidden', !reviewImagesList.length);
  renderImageGrid($('#taskReviewImages'), reviewImagesList, 'Ảnh con đã thêm');
  const fields = $('#taskForm').elements;
  if (task) {
    for (const key of ['title', 'source', 'type', 'subject', 'due', 'dueTime', 'plan', 'materials', 'url', 'note']) fields.namedItem(key).value = task[key] || '';
    fields.namedItem('required').value = task.required === false ? 'no' : 'yes';
  } else { fields.namedItem('source').value = suggestedSource; fields.namedItem('required').value = 'yes'; fields.namedItem('due').value = todayISO(); if (draft?.text) { fields.namedItem('title').value = draft.text.split(/\r?\n/).find((line) => line.trim())?.trim().slice(0, 120) || ''; fields.namedItem('note').value = draft.text.slice(0, 300); } }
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
  const currentOwnedImages = current && !current.imageTaskId
    ? (Array.isArray(current.evidenceImages) && current.evidenceImages.length
      ? current.evidenceImages.filter(isValidStoredImage)
      : (isValidStoredImage(current.evidenceImage) ? [current.evidenceImage] : []))
    : [];
  const draftImages = Array.isArray(captureDraft?.images) && captureDraft.images.length
    ? captureDraft.images.filter(isValidStoredImage)
    : (isValidStoredImage(captureDraft?.image) ? [captureDraft.image] : []);
  const ownedImages = currentOwnedImages.length ? currentOwnedImages : (current?.imageTaskId ? [] : draftImages);
  const task = { id: current?.id || uid(), title: title.slice(0, 120), source, type: TYPE_LABELS[data.type] ? data.type : 'homework', required: data.required !== 'no', subject: String(data.subject || '').trim().slice(0, 50), due, dueTime: due ? String(data.dueTime || '') : '', plan, materials: String(data.materials || '').trim().slice(0, 240), url, note: String(data.note || '').trim().slice(0, 300), evidenceText: current?.evidenceText || captureDraft?.text || '', evidenceImage: ownedImages[0] || null, evidenceImages: ownedImages, imageTaskId: current?.imageTaskId || null, studyMsByDay: current?.studyMsByDay || {}, studyAdvice: current?.studyAdvice || '', rewardChoice: current?.rewardChoice || null, momRewardedAt: current?.momRewardedAt || null, done: current?.done || false, completedAt: current?.completedAt || null, completedOn: current?.completedOn || null, createdAt: current?.createdAt || new Date().toISOString() };
  const wasResolved = sourcesResolved();
  const oldIndex = current ? state.tasks.indexOf(current) : -1;
  const previousSources = [...state.daily.sources];
  const previousStatus = { ...state.daily.sourceStatus };
  if (current) state.tasks[oldIndex] = task; else state.tasks.push(task);
  if (!current || current.source !== source) { const group = SOURCE_GROUPS.find((item) => item.id === source); if (group) { state.daily.sourceStatus[source] = 'has'; state.daily.sources = [...new Set([...state.daily.sources, source])]; } }
  if (!persist()) { if (current) state.tasks[oldIndex] = current; else state.tasks.pop(); state.daily.sources = previousSources; state.daily.sourceStatus = previousStatus; return error('Chưa lưu được bài hoặc ảnh quá lớn. Con thử dùng ảnh nhỏ hơn nhé.'); }
  $('#taskDialog').close();
  if ($('#sourceDetailDialog').open) $('#sourceDetailDialog').close();
  captureDraft = null;
  render();
  setTab('summary');
  toast(current ? 'Cà chua đã lưu bài rồi!' : 'Đã ghi bài mới rồi!');
  checkSourcesMilestone(wasResolved);
  return true;
}
function allTodayTasksDone() {
  const todayTasks = state.tasks.filter(isTodayTask);
  return sourcesResolved() && todayTasks.every((task) => task.done);
}
function pendingRewardTasks() { return state.tasks.filter((task) => isTodayTask(task) && task.done && !task.rewardChoice); }
function openDayReward() {
  const pending = pendingRewardTasks();
  if (!allTodayTasksDone() || !pending.length) return;
  if ($('#sourceDetailDialog').open) $('#sourceDetailDialog').close();
  rewardTaskId = 'day';
  const total = state.tasks.filter(isTodayTask).length;
  $('#taskRewardName').textContent = `Con đã làm xong cả ${total} bài hôm nay! Con muốn nhận thưởng thế nào?`;
  $('#taskAdvice').textContent = `✓ ${subjectCountText(state.tasks.filter(isTodayTask).map((task) => ({ subject: task.subject || studySubject(task) })))}`;
  $('#chooseAppReward').textContent = `⭐ Nhận ${pending.length} ngôi sao`;
  $('#taskRewardDialog').showModal();
  $('#chooseAppReward').focus();
}
function chooseTaskReward(choice) {
  const pending = pendingRewardTasks();
  if (rewardTaskId !== 'day' || !allTodayTasksDone() || !pending.length || !['app', 'mom'].includes(choice)) return;
  pending.forEach((task) => { task.rewardChoice = choice; task.momRewardedAt = null; });
  if (!persist()) { pending.forEach((task) => { task.rewardChoice = null; }); toast('Chưa lưu được phần thưởng. Con thử lại nhé.'); return; }
  $('#taskRewardDialog').close();
  rewardTaskId = null;
  render();
  setTab('journal');
  toast(choice === 'app'
    ? `🎉 Cà Chua tặng con ${pending.length} ngôi sao! Giờ mình trả lời phỏng vấn Nhật ký nhé!`
    : '💌 Đã nhắn bố mẹ thưởng cho con! Giờ mình trả lời phỏng vấn Nhật ký nhé!', { mood: 'laugh', kind: 'praise' });
}
function confirmMomReward(id) {
  const task = state.tasks.find((item) => item.id === id);
  if (!task?.done || task.rewardChoice !== 'mom' || task.momRewardedAt) return;
  task.momRewardedAt = new Date().toISOString();
  if (!persist()) { task.momRewardedAt = null; toast('Chưa lưu được. Mẹ thử lại nhé.'); return; }
  render();
  toast('Cà chua đã ghi lại lời khen của mẹ! 💚', { mood: 'laugh', kind: 'praise' });
}
function actOnTask(action, id, originEl = null) {
  const task = state.tasks.find((t) => t.id === id);
  if (!task) return;
  if (action === 'toggle') {
    if (!task.done && isTaskLocked(task)) {
      render();
      toast('Con làm xong hết bài bắt buộc hôm nay trước để mở khóa bài này nhé! 🔒', { mood: 'surprised' });
      return;
    }
    const previous = { done: task.done, completedAt: task.completedAt, completedOn: task.completedOn, rewardChoice: task.rewardChoice, momRewardedAt: task.momRewardedAt, studyAdvice: task.studyAdvice, studyMsByDay: { ...task.studyMsByDay }, timer: { ...state.timer } };
    if (!task.done && state.timer.taskId === id) settleFocusTime();
    task.done = !task.done;
    task.completedAt = task.done ? new Date().toISOString() : null;
    task.completedOn = task.done ? todayISO() : null;
    if (!task.done) { task.rewardChoice = null; task.momRewardedAt = null; task.studyAdvice = ''; }
    else task.studyAdvice = makeStudyAdvice(task);
    let prepNextTaskId = null;
    const finishedInSession = task.done && state.timer.taskId === id && state.timer.phase === 'focus';
    if (task.done && state.timer.taskId === id) {
      const nextTask = nextRaceTask(id);
      const keepRunningFocus = state.timer.phase === 'focus' && state.timer.endAt && (state.timer.endAt - Date.now()) > 5000;
      const switchesSubject = Boolean(nextTask) && (studySubject(nextTask) || '') !== (studySubject(task) || '');
      if (keepRunningFocus && switchesSubject) {
        /* Sang môn khác: tạm dừng đồng hồ để con chuẩn bị đồ môn mới rồi mới học tiếp. */
        Object.assign(state.timer, { phase: 'paused', resumePhase: 'focus', remainingMs: Math.max(0, state.timer.endAt - Date.now()), endAt: null, taskId: nextTask.id, focusStartedAt: null });
        timerPostCompleteSuggestion = { finishedTitle: task.title, nextTaskId: nextTask.id, nextTitle: nextTask.title, needsPrep: true };
        prepNextTaskId = nextTask.id;
      } else if (keepRunningFocus) {
        state.timer.taskId = nextTask ? nextTask.id : null;
        state.timer.focusStartedAt = nextTask ? Date.now() : null;
        timerPostCompleteSuggestion = {
          finishedTitle: task.title,
          nextTaskId: nextTask?.id || null,
          nextTitle: nextTask?.title || '',
          continuedInSession: true
        };
      } else if (!['break', 'ready'].includes(state.timer.phase)) {
        state.timer = { phase: 'idle', endAt: null, breakEndedAt: null, taskId: nextTask ? nextTask.id : null, remainingMs: 0, resumePhase: null, focusStartedAt: null, recallCount: 0, lastRecallAt: null, parentNotifiedAt: null };
        timerPostCompleteSuggestion = {
          finishedTitle: task.title,
          nextTaskId: nextTask?.id || null,
          nextTitle: nextTask?.title || ''
        };
      } else {
        state.timer.taskId = nextTask ? nextTask.id : null;
      }
    }
    if (!persist()) {
      Object.assign(task, { done: previous.done, completedAt: previous.completedAt, completedOn: previous.completedOn, rewardChoice: previous.rewardChoice, momRewardedAt: previous.momRewardedAt, studyAdvice: previous.studyAdvice, studyMsByDay: previous.studyMsByDay });
      state.timer = previous.timer;
      timerPostCompleteSuggestion = null;
      render(); toast('Chưa lưu được bài. Con thử lại nhé.', { mood: 'surprised' }); return;
    }
    render();
    if (task.done) {
      celebrateTaskCompletion(originEl);
      const todayTasks = state.tasks.filter(isTodayTask);
      const now = new Date();
      const before2130 = now.getHours() < 21 || (now.getHours() === 21 && now.getMinutes() < 30);
      if (todayTasks.length > 0 && todayTasks.every((t) => t.done) && before2130) {
        triggerTomatoPraise('all_done_before_2130', false);
      } else if (todayEarnedStars() === 1) {
        triggerTomatoPraise('first_task', false);
      }
      setTimeout(() => {
        if (!task.done) return;
        if (allTodayTasksDone()) {
          if (!$('#taskRewardDialog').open) openDayReward();
          return;
        }
        if (prepNextTaskId) {
          const prepTask = state.tasks.find((item) => item.id === prepNextTaskId);
          speakReminder(`Hoan hô! Xong rồi! Giờ mình chuẩn bị đồ môn ${studySubject(prepTask) || 'mới'} nha!`);
          openTaskPrepDialog(prepNextTaskId);
          return;
        }
        if (finishedInSession) {
          const nextInSession = state.tasks.find((item) => item.id === state.timer.taskId && !item.done);
          speakReminder(nextInSession ? 'Hoan hô! Xong rồi! Mình làm tiếp bài sau nha!' : 'Hoan hô! Xong rồi!');
          return;
        }
        const next = nextRaceTask(task.id);
        const left = state.tasks.filter((item) => isTodayTask(item) && !item.done).length;
        toast(next
          ? `✅ Xong “${task.title}”! Còn ${left} bài — mình làm tiếp “${next.title}” nhé!`
          : `✅ Xong “${task.title}”! Còn ${left} bài nữa, cố lên con!`, { mood: 'laugh', kind: 'praise' });
      }, 1150);
    } else {
      toast('Đã chuyển bài về “Chưa xong”.');
    }
  }
  if (action === 'reward') openDayReward();
  if (action === 'edit') openTaskDialog(task);
  if (action === 'evidence') {
    $('#evidenceTitle').textContent = `Nội dung cô giao: ${task.title}`;
    $('#evidenceText').textContent = task.evidenceText || '';
    renderImageGrid($('#evidenceImages'), taskImages(task), `Ảnh đề bài: ${task.title}`);
    $('#evidenceDialog').showModal();
    $('#closeEvidence').focus();
  }
  if (action === 'delete' && confirm(`Xóa việc “${task.title}”?`)) {
    const linked = state.tasks.filter((item) => item.imageTaskId === id);
    const ownedImages = Array.isArray(task.evidenceImages) && task.evidenceImages.length
      ? task.evidenceImages.filter(isValidStoredImage)
      : (isValidStoredImage(task.evidenceImage) ? [task.evidenceImage] : []);
    if (ownedImages.length && linked.length) {
      const nextOwner = linked[0];
      nextOwner.evidenceImage = ownedImages[0] || null;
      nextOwner.evidenceImages = ownedImages;
      nextOwner.imageTaskId = null;
      linked.slice(1).forEach((item) => { item.imageTaskId = nextOwner.id; });
    }
    state.tasks = state.tasks.filter((t) => t.id !== id);
    if (state.timer.taskId === id) state.timer.taskId = null;
    persist(); render(); toast('Đã xóa việc.');
  }
  if (action === 'focus') {
    openTaskPrepDialog(id);
  }
}

function closeMoreMenu() {
  const menu = $('#moreMenu');
  if (!menu) return;
  menu.classList.add('hidden');
  $('#moreButton')?.setAttribute('aria-expanded', 'false');
  $('#headerMenuBtn')?.setAttribute('aria-expanded', 'false');
}
function toggleMoreMenu() {
  const menu = $('#moreMenu');
  if (!menu) return;
  const closed = menu.classList.toggle('hidden');
  $('#moreButton')?.setAttribute('aria-expanded', String(!closed));
  $('#headerMenuBtn')?.setAttribute('aria-expanded', String(!closed));
}
function isBreakUnlocked() {
  const t = state.timer || {};
  if (['focus', 'break', 'ready', 'paused'].includes(t.phase)) return true;
  const today = todayISO();
  if (state.daily?.date === today && state.daily?.studyStartedAt) return true;
  return state.tasks.some((task) => (Number(task.studyMsByDay?.[today]) || 0) > 0 || (task.done && completedDay(task) === today));
}
const STEP_TABS = ['summary', 'priority', 'timer', 'break', 'journal', 'reward', 'parent'];
function hasStudiedToday() {
  const today = todayISO();
  if (['break', 'ready'].includes(state.timer?.phase)) return true;
  return state.tasks.some((task) => (Number(task.studyMsByDay?.[today]) || 0) > 0 || (task.done && completedDay(task) === today));
}
function reachedStepIndex() {
  let reach = 0;
  if (sourcesResolved()) reach = 1;
  if (reach >= 1 && isBreakUnlocked()) reach = 2;
  if (reach >= 2 && hasStudiedToday()) reach = 3;
  if (sourcesResolved() && openRequiredTodayTasks().length === 0) reach = Math.max(reach, 4);
  if (reach >= 4 && state.daily.journal?.entry) reach = 5;
  if (reach >= 5 && state.daily.rewardOutcome) reach = 6;
  return Math.max(reach, STEP_TABS.indexOf(currentTab));
}
let lastReachedStep = null;
function updateTabProgress() {
  const reach = reachedStepIndex();
  $$('.tabs .tab[data-tab]').forEach((button) => {
    const idx = STEP_TABS.indexOf(button.dataset.tab);
    if (idx < 0) return;
    const hidden = idx > reach;
    button.classList.toggle('tab-step-hidden', hidden);
    button.classList.toggle('tab-step-new', !hidden && lastReachedStep !== null && idx > lastReachedStep);
  });
  lastReachedStep = reach;
}
function updateTabLocks() {
  const missingSources = activeSourceGroups().filter((group) => !sourceResolved(group)).length;
  const timerLocked = missingSources > 0 && state.timer.phase === 'idle';
  const breakLocked = !isBreakUnlocked();
  const setLocked = (tab, locked) => {
    $$(`.tab[data-tab="${tab}"]`).forEach((button) => {
      button.disabled = false;
      button.classList.toggle('tab-locked', locked);
      button.setAttribute('aria-disabled', String(locked));
    });
  };
  setLocked('priority', missingSources > 0);
  setLocked('timer', timerLocked);
  setLocked('break', breakLocked);
  updateTabProgress();
}
function setTab(tab) {
  if (tab === 'prep') {
    tab = 'priority';
  }
  if (['priority', 'timer'].includes(tab) && !sourcesResolved() && !(tab === 'timer' && state.timer.phase !== 'idle')) { toast(`Ồ! Mình xem đủ ${activeSourceGroups().length} nơi giao bài ở Màn 1 trước nhé!`, { mood: 'surprised' }); return; }
  if (tab === 'break' && !isBreakUnlocked()) {
    toast(
      sourcesResolved()
        ? '🍅 Con chưa bắt đầu học bài nào hôm nay! Hãy chọn bài và bấm Bắt đầu học ở Màn 2 hoặc Màn 3 trước khi giải lao nhé!'
        : '🍅 Con chưa học bài hôm nay! Xem đủ nơi giao bài ở Màn 1 rồi bắt đầu học trước khi giải lao nhé!',
      { mood: 'surprised' }
    );
    return;
  }
  currentTab = tab;
  $$('.tab[data-tab]').forEach((button) => { const active = button.dataset.tab === tab; button.classList.toggle('active', active); if (active) button.setAttribute('aria-current', 'page'); else button.removeAttribute('aria-current'); });
  $('#todayPanel').classList.add('hidden');
  $('#summaryPanel').classList.toggle('hidden', tab !== 'summary');
  $('#priorityPanel').classList.toggle('hidden', tab !== 'priority');
  $('#prepPanel')?.classList.add('hidden');
  $('#timerPanel').classList.toggle('hidden', tab !== 'timer');
  $('#breakPanel').classList.toggle('hidden', tab !== 'break');
  $('#journalPanel').classList.toggle('hidden', tab !== 'journal');
  $('#rewardPanel').classList.toggle('hidden', tab !== 'reward');
  $('#agreementPanel').classList.toggle('hidden', tab !== 'agreement');
  $('#upcomingPanel').classList.toggle('hidden', tab !== 'upcoming');
  $('#libraryPanel').classList.toggle('hidden', tab !== 'library');
  $('#wardrobePanel').classList.toggle('hidden', tab !== 'wardrobe');
  $('#parentPanel').classList.toggle('hidden', tab !== 'parent');
  closeMoreMenu();
  updateTabProgress();
  const inMore = ['agreement', 'upcoming', 'library', 'wardrobe'].includes(tab);
  $('#moreButton')?.classList.toggle('active', inMore);
  $('#headerMenuBtn')?.classList.toggle('active', inMore);
  renderCompanion();
  renderHeroStepDots();
  if (window.scrollTo) window.scrollTo({ top: 0, behavior: 'auto' });
}

function ensureAudioContext({ fromGesture = false } = {}) {
  try {
    if (!audioContext) {
      if (!fromGesture && !userHasInteracted) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      audioContext = new AudioCtx();
    }
    if (fromGesture && audioContext.state === 'suspended') {
      audioContext.resume?.().then(() => { syncFocusMusic(); }).catch(() => {});
    }
    if (fromGesture && !audioContext._iosUnlocked) {
      audioContext._iosUnlocked = true;
      const silentBuf = audioContext.createBuffer(1, 1, 22050);
      const src = audioContext.createBufferSource();
      src.buffer = silentBuf;
      src.connect(audioContext.destination);
      src.start(0);
    }
    return audioContext;
  } catch {
    return null;
  }
}
function unlockAudio() {
  userHasInteracted = true;
  return ensureAudioContext({ fromGesture: true });
}
function musicVolumeScalar() {
  return (Math.max(0, Math.min(100, Number(state.musicVolume) || 0)) / 100) * 0.32;
}
function createReverbImpulse(ctx, seconds = 1.45, decay = 2.8) {
  const rate = ctx.sampleRate || 44100;
  const length = Math.max(1, Math.floor(rate * seconds));
  const impulse = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, decay);
      const white = (Math.random() * 2 - 1) * env;
      lp = lp * 0.68 + white * 0.32;
      data[i] = lp;
    }
  }
  return impulse;
}
function ensureMusicBus(ctx) {
  if (!ctx) return null;
  if (musicEngine && musicEngine.ctx === ctx) {
    musicEngine.masterGain.gain.setTargetAtTime(musicVolumeScalar(), ctx.currentTime, 0.04);
    return musicEngine;
  }
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(musicVolumeScalar(), ctx.currentTime);
  masterGain.connect(ctx.destination);

  const duckGain = ctx.createGain();
  duckGain.gain.setValueAtTime(1.0, ctx.currentTime);
  duckGain.connect(masterGain);

  const toneBus = ctx.createGain();
  toneBus.gain.setValueAtTime(1.0, ctx.currentTime);

  const dryGain = ctx.createGain();
  dryGain.gain.setValueAtTime(0.76, ctx.currentTime);
  toneBus.connect(dryGain);
  dryGain.connect(duckGain);

  let wetGain = null;
  let convolver = null;
  try {
    convolver = ctx.createConvolver();
    convolver.buffer = createReverbImpulse(ctx, 1.45, 2.8);
    wetGain = ctx.createGain();
    wetGain.gain.setValueAtTime(0.28, ctx.currentTime);
    toneBus.connect(wetGain);
    wetGain.connect(convolver);
    convolver.connect(duckGain);
  } catch { /* Dùng đường âm thanh trực tiếp nếu thiếu ConvolverNode. */ }

  musicEngine = {
    ctx,
    masterGain,
    duckGain,
    toneBus,
    dryGain,
    wetGain,
    convolver,
    activeSession: null
  };
  return musicEngine;
}
function duckBackgroundMusic(durationMs = 2000) {
  const ctx = audioContext;
  if (!ctx || !musicEngine?.duckGain) return;
  try {
    const now = ctx.currentTime;
    const duckParam = musicEngine.duckGain.gain;
    duckParam.cancelScheduledValues(now);
    duckParam.setValueAtTime(duckParam.value, now);
    duckParam.linearRampToValueAtTime(0.3, now + 0.08);
    musicDuckUntil = Math.max(musicDuckUntil, Date.now() + durationMs);
    clearTimeout(musicDuckTimer);
    musicDuckTimer = setTimeout(() => {
      if (!audioContext || !musicEngine?.duckGain) return;
      const restoreAt = audioContext.currentTime;
      const g = musicEngine.duckGain.gain;
      g.cancelScheduledValues(restoreAt);
      g.setValueAtTime(g.value, restoreAt);
      g.linearRampToValueAtTime(1.0, restoreAt + 0.45);
    }, Math.max(120, musicDuckUntil - Date.now()));
  } catch { /* Bỏ qua nếu thiết bị chưa sẵn sàng. */ }
}
function scheduleMusicBoxNote(ctx, targetNode, freq, startTime, durationSec, isFocus, wave, sessionNodes) {
  if (!freq || freq <= 0) return;
  try {
    const attack = isFocus ? 0.032 : 0.016;
    const peak = isFocus ? 0.30 : 0.34;
    const release = isFocus
      ? Math.min(1.65, Math.max(0.75, durationSec * 1.4))
      : Math.min(0.85, Math.max(0.42, durationSec * 1.2));

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isFocus ? 2350 : 3200, startTime);

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(peak, startTime + attack);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + release);

    const osc1 = ctx.createOscillator();
    osc1.type = wave || 'sine';
    osc1.frequency.setValueAtTime(freq, startTime);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(isFocus ? 0.14 : 0.18, startTime);
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    osc1.connect(filter);
    osc2.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(targetNode);

    const record = { osc1, osc2, noteGain, startTime };
    sessionNodes?.add(record);
    osc1.onended = () => {
      sessionNodes?.delete(record);
      try { osc1.disconnect(); osc2.disconnect(); overtoneGain.disconnect(); filter.disconnect(); noteGain.disconnect(); } catch { /* ignore */ }
    };
    const stopAt = startTime + release + 0.03;
    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
  } catch { /* ignore */ }
}
function scheduleChordPad(ctx, targetNode, chordFreqs, startTime, durationSec, isFocus, sessionNodes) {
  if (!Array.isArray(chordFreqs) || !chordFreqs.length) return;
  try {
    const attack = isFocus ? 0.22 : 0.08;
    const peak = isFocus ? 0.052 : 0.068;
    const stopAt = startTime + Math.max(0.55, durationSec * 0.96);
    chordFreqs.forEach((freq) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peak, startTime + attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, stopAt);
      osc.connect(gain);
      gain.connect(targetNode);
      const record = { osc1: osc, noteGain: gain, startTime };
      sessionNodes?.add(record);
      osc.onended = () => {
        sessionNodes?.delete(record);
        try { osc.disconnect(); gain.disconnect(); } catch { /* ignore */ }
      };
      osc.start(startTime);
      osc.stop(stopAt + 0.02);
    });
  } catch { /* ignore */ }
}
function cancelFutureSessionNodes(session, cutoffTime) {
  if (!session?.nodes) return;
  session.nodes.forEach((rec) => {
    if (rec.startTime > cutoffTime) {
      try {
        rec.osc1?.stop?.(cutoffTime);
        rec.osc2?.stop?.(cutoffTime);
        rec.noteGain?.gain?.setValueAtTime(0.0001, cutoffTime);
      } catch { /* ignore */ }
      session.nodes.delete(rec);
    }
  });
}
function runSessionSchedulerTick(session) {
  const ctx = audioContext;
  if (!ctx || !session || session.stopped || musicEngine?.activeSession !== session) return;
  if (ctx.state !== 'running') return;
  const track = MUSIC_TRACKS[session.trackId];
  if (!track || !track.melody) return;
  const now = ctx.currentTime;
  const beatSec = 60 / track.bpm;
  const isFocus = track.mode === 'focus';
  const lookAhead = 0.28;

  if (session.nextMelodyTime < now - 0.14) {
    session.nextMelodyTime = now + 0.04;
    session.nextChordTime = now + 0.04;
  }
  while (session.nextMelodyTime < now + lookAhead) {
    const [freq, beats] = track.melody[session.melodyIdx % track.melody.length];
    const durSec = Math.max(0.12, beats * beatSec);
    scheduleMusicBoxNote(ctx, session.gainNode, freq, session.nextMelodyTime, durSec, isFocus, track.wave, session.nodes);
    session.nextMelodyTime += durSec;
    session.melodyIdx = (session.melodyIdx + 1) % track.melody.length;
  }
  const chordList = track.chords || [];
  if (chordList.length) {
    const chordDurSec = (track.chordBeats || 4) * beatSec;
    while (session.nextChordTime < now + lookAhead) {
      const chord = chordList[session.chordIdx % chordList.length];
      scheduleChordPad(ctx, session.gainNode, chord, session.nextChordTime, chordDurSec, isFocus, session.nodes);
      session.nextChordTime += chordDurSec;
      session.chordIdx = (session.chordIdx + 1) % chordList.length;
    }
  }
}
function stopMusicEngine(fadeOutSec = 2.0) {
  const session = musicEngine?.activeSession;
  if (!session) return;
  if (session.schedulerTimer) {
    clearInterval(session.schedulerTimer);
    session.schedulerTimer = null;
  }
  if (session.stopped) return;
  session.stopped = true;
  const ctx = audioContext;
  if (!ctx || !session.gainNode) {
    if (session.audioEl) { try { session.audioEl.pause(); } catch { /* ignore */ } }
    if (musicEngine?.activeSession === session) musicEngine.activeSession = null;
    return;
  }
  const now = ctx.currentTime;
  cancelFutureSessionNodes(session, now + 0.03);
  try {
    const g = session.gainNode.gain;
    g.cancelScheduledValues(now);
    g.setValueAtTime(Math.max(0.0001, g.value), now);
    g.linearRampToValueAtTime(0.0001, now + Math.max(0.05, fadeOutSec));
  } catch { /* ignore */ }
  clearTimeout(session.cleanupTimer);
  session.cleanupTimer = setTimeout(() => {
    if (session.stopped) {
      if (session.audioEl) { saveFileTrackPosition(session); try { session.audioEl.pause(); } catch { /* ignore */ } }
      try { session.gainNode.disconnect(); } catch { /* ignore */ }
      if (musicEngine?.activeSession === session) musicEngine.activeSession = null;
    }
  }, Math.round((fadeOutSec + 0.15) * 1000));
}
function startMusicSession(trackId, fadeInSec = 2.0) {
  const track = MUSIC_TRACKS[trackId];
  if (!track || !userHasInteracted) return;
  const ctx = ensureAudioContext({ fromGesture: false });
  const bus = ensureMusicBus(ctx);
  if (!ctx || !bus) return;
  if (ctx.state === 'suspended') {
    ctx.resume?.().catch(() => {});
  }
  const now = ctx.currentTime;
  const existing = bus.activeSession;
  if (track.src) {
    startFileMusicSession(track, ctx, bus, fadeInSec);
    return;
  }
  if (existing && existing.trackId === track.id) {
    if (!existing.stopped) {
      runSessionSchedulerTick(existing);
      return;
    }
    clearTimeout(existing.cleanupTimer);
    existing.stopped = false;
    existing.nextMelodyTime = Math.max(existing.nextMelodyTime, now + 0.04);
    existing.nextChordTime = Math.max(existing.nextChordTime, now + 0.04);
    try {
      const g = existing.gainNode.gain;
      g.cancelScheduledValues(now);
      g.setValueAtTime(Math.max(0.0001, g.value), now);
      g.linearRampToValueAtTime(1.0, now + fadeInSec);
    } catch { /* ignore */ }
    existing.schedulerTimer = setInterval(() => runSessionSchedulerTick(existing), 75);
    runSessionSchedulerTick(existing);
    return;
  }
  if (existing) {
    stopMusicEngine(0.35);
  }
  const sessionGain = ctx.createGain();
  sessionGain.gain.setValueAtTime(0.0001, now);
  sessionGain.gain.linearRampToValueAtTime(1.0, now + fadeInSec);
  sessionGain.connect(bus.toneBus);

  const beatSec = 60 / track.bpm;
  const offsetBeats = track.chordOffsetBeats || 0;
  const session = {
    trackId: track.id,
    gainNode: sessionGain,
    nodes: new Set(),
    melodyIdx: 0,
    chordIdx: 0,
    nextMelodyTime: now + 0.05,
    nextChordTime: now + 0.05 + offsetBeats * beatSec,
    stopped: false,
    schedulerTimer: null,
    cleanupTimer: null
  };
  bus.activeSession = session;
  session.schedulerTimer = setInterval(() => runSessionSchedulerTick(session), 75);
  runSessionSchedulerTick(session);
}
/* Phát bài nhạc thu âm (file) qua cùng đường âm lượng/giảm-tiếng với nhạc tự tạo. */
const fileAudioElements = {};
function fileTrackPositionKey(trackId) { return `pomodoro-music-pos-${trackId}`; }
function saveFileTrackPosition(session) {
  try {
    if (session?.audioEl && Number.isFinite(session.audioEl.currentTime)) {
      localStorage.setItem(fileTrackPositionKey(session.trackId), String(Math.floor(session.audioEl.currentTime)));
    }
  } catch { /* ignore */ }
}
function getFileAudio(track, ctx) {
  let entry = fileAudioElements[track.id];
  if (entry && entry.ctx === ctx) return entry;
  const el = new Audio();
  el.src = track.src;
  el.loop = true;
  el.preload = 'auto';
  el.crossOrigin = 'anonymous';
  try {
    const saved = Number(localStorage.getItem(fileTrackPositionKey(track.id)));
    if (saved > 0) el.addEventListener('loadedmetadata', () => {
      if (saved < (el.duration || 0) - 5) el.currentTime = saved;
    }, { once: true });
  } catch { /* ignore */ }
  let sourceNode = null;
  try { sourceNode = ctx.createMediaElementSource(el); } catch { /* ignore */ }
  entry = { ctx, el, sourceNode };
  fileAudioElements[track.id] = entry;
  return entry;
}
function startFileMusicSession(track, ctx, bus, fadeInSec = 2.0) {
  const now = ctx.currentTime;
  const existing = bus.activeSession;
  const entry = getFileAudio(track, ctx);
  if (existing && existing.trackId === track.id && existing.audioEl === entry.el) {
    clearTimeout(existing.cleanupTimer);
    existing.stopped = false;
    try {
      const g = existing.gainNode.gain;
      g.cancelScheduledValues(now);
      g.setValueAtTime(Math.max(0.0001, g.value), now);
      g.linearRampToValueAtTime(1.0, now + fadeInSec);
    } catch { /* ignore */ }
    if (entry.el.paused) entry.el.play().catch(() => {});
    return;
  }
  if (existing) stopMusicEngine(0.35);
  const sessionGain = ctx.createGain();
  sessionGain.gain.setValueAtTime(0.0001, now);
  sessionGain.gain.linearRampToValueAtTime(1.0, now + fadeInSec);
  /* Bản thu âm đã có độ vang sẵn nên bỏ qua reverb, đi thẳng vào bus giảm-tiếng. Tăng nhẹ để cân với nhạc tự tạo. */
  const boost = ctx.createGain();
  boost.gain.setValueAtTime(2.4, now);
  sessionGain.connect(boost);
  boost.connect(bus.duckGain);
  if (entry.sourceNode) {
    try { entry.sourceNode.disconnect(); } catch { /* ignore */ }
    entry.sourceNode.connect(sessionGain);
  }
  const session = {
    trackId: track.id,
    gainNode: sessionGain,
    audioEl: entry.el,
    stopped: false,
    schedulerTimer: null,
    cleanupTimer: null
  };
  bus.activeSession = session;
  entry.el.play().catch(() => {});
}
window.addEventListener('pagehide', () => saveFileTrackPosition(musicEngine?.activeSession));
function playFocusNote() {
  const picked = MUSIC_TRACKS[state.musicTrack];
  const track = picked?.melody ? picked : MUSIC_TRACKS.twinkle;
  const ctx = audioContext;
  const bus = ensureMusicBus(ctx);
  if (!ctx || !bus || state.musicVolume <= 0) return;
  const [freq, beats] = track.melody[musicStep++ % track.melody.length];
  scheduleMusicBoxNote(ctx, bus.toneBus, freq || 523.25, ctx.currentTime + 0.01, (beats || 1) * (60 / track.bpm), true, track.wave);
}
function playBreakNote() {
  const track = MUSIC_TRACKS[state.breakMusicTrack] || MUSIC_TRACKS.tomato_dance;
  const ctx = audioContext;
  const bus = ensureMusicBus(ctx);
  if (!ctx || !bus || state.musicVolume <= 0) return;
  const [freq, beats] = track.melody[musicStep++ % track.melody.length];
  scheduleMusicBoxNote(ctx, bus.toneBus, freq || 659.25, ctx.currentTime + 0.01, (beats || 1) * (60 / track.bpm), false, track.wave);
}
function playExerciseBeat() {
  if (musicEngine?.activeSession && !musicEngine.activeSession.stopped) return;
  if (state.musicEnabled && state.musicVolume > 0 && userHasInteracted) syncFocusMusic();
}
function warningChime() {
  try {
    if (!audioContext) return;
    duckBackgroundMusic(2000);
    [587.33, 880.00].forEach((freq, index) => {
      const start = audioContext.currentTime + index * 0.16;
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.2, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.29);
    });
  } catch { /* Vẫn có tín hiệu hình ảnh trên màn hình. */ }
}
/* Nhạc riêng cho từng hoạt động giải lao, hợp với nội dung Cà Chua đang hướng dẫn. */
const BREAK_ACTIVITY_MUSIC = { exercise: 'tomato_dance', eye: 'twinkle', challenge: 'ode_to_joy' };
function desiredMusicTrackId() {
  if (state.musicVolume <= 0) return null;
  if (currentTab === 'break' && breakActivityPlaying && state.musicEnabled && $('#breakActivityDialog')?.open) {
    return BREAK_ACTIVITY_MUSIC[currentBreakActivity] || resolveMusicTrackId(state.breakMusicTrack, 'break');
  }
  if (['focus', 'break'].includes(state.timer.phase)) {
    if (!state.musicEnabled) return null;
    return state.timer.phase === 'break'
      ? resolveMusicTrackId(state.breakMusicTrack, 'break')
      : resolveMusicTrackId(state.musicTrack, 'focus');
  }
  if (musicPreviewTrackId && MUSIC_TRACKS[musicPreviewTrackId]) {
    return musicPreviewTrackId;
  }
  if (currentTab === 'break' && breakActivityPlaying && state.musicEnabled) {
    return resolveMusicTrackId(state.breakMusicTrack, 'break');
  }
  return null;
}
function syncFocusMusic() {
  const targetTrackId = desiredMusicTrackId();
  if (audioContext && musicEngine?.masterGain) {
    musicEngine.masterGain.gain.setTargetAtTime(musicVolumeScalar(), audioContext.currentTime, 0.04);
  }
  if (!targetTrackId || !userHasInteracted) {
    stopMusicEngine(2.0);
    return;
  }
  startMusicSession(targetTrackId, 2.0);
}
function isMusicPlayingForMode(mode) {
  const active = musicEngine?.activeSession;
  if (!active || active.stopped) return false;
  return MUSIC_TRACKS[active.trackId]?.mode === mode;
}
function renderMusicControls() {
  const studyTracks = musicTracksForMode('focus');
  const breakTracks = musicTracksForMode('break');
  const studyId = resolveMusicTrackId(state.musicTrack, 'focus');
  const breakId = resolveMusicTrackId(state.breakMusicTrack, 'break');
  state.musicTrack = studyId;
  state.breakMusicTrack = breakId;

  const studySelect = $('#musicTrackSelect');
  if (studySelect) {
    const sig = studyTracks.map((t) => t.id).join('|');
    if (studySelect.dataset.sig !== sig) {
      studySelect.dataset.sig = sig;
      studySelect.innerHTML = studyTracks.map((t) => `<option value="${esc(t.id)}">${esc(t.label)}${t.bpm ? ` (${t.bpm} BPM)` : ''}</option>`).join('');
    }
    if (studySelect.value !== studyId) studySelect.value = studyId;
  }
  const studyTrack = MUSIC_TRACKS[studyId];
  const studyOrigin = $('#musicOriginBadge');
  if (studyOrigin && studyTrack) {
    studyOrigin.textContent = `${MUSIC_ORIGIN_LABELS[studyTrack.origin]} · ${studyTrack.originDetail}`;
  }

  const breakSelect = $('#breakMusicTrackSelect');
  if (breakSelect) {
    const sig = breakTracks.map((t) => t.id).join('|');
    if (breakSelect.dataset.sig !== sig) {
      breakSelect.dataset.sig = sig;
      breakSelect.innerHTML = breakTracks.map((t) => `<option value="${esc(t.id)}">${esc(t.label)} (${t.bpm} BPM)</option>`).join('');
    }
    if (breakSelect.value !== breakId) breakSelect.value = breakId;
  }
  const breakTrack = MUSIC_TRACKS[breakId];
  const breakOrigin = $('#breakMusicOriginBadge');
  if (breakOrigin && breakTrack) {
    breakOrigin.textContent = `${MUSIC_ORIGIN_LABELS[breakTrack.origin]} · ${breakTrack.originDetail}`;
  }

  const studyPlaying = isMusicPlayingForMode('focus') || (musicPreviewTrackId === studyId && state.musicVolume > 0);
  const breakPlaying = isMusicPlayingForMode('break') || (musicPreviewTrackId === breakId && state.musicVolume > 0);

  const studyPlayBtn = $('#musicPlayPauseBtn');
  if (studyPlayBtn) {
    studyPlayBtn.textContent = studyPlaying ? '⏸' : '▶';
    studyPlayBtn.classList.toggle('is-playing', studyPlaying);
    studyPlayBtn.setAttribute('aria-pressed', String(studyPlaying));
    studyPlayBtn.setAttribute('aria-label', studyPlaying ? 'Tạm dừng nhạc học' : 'Phát nhạc học');
  }
  const breakPlayBtn = $('#breakMusicPlayPauseBtn');
  if (breakPlayBtn) {
    breakPlayBtn.textContent = breakPlaying ? '⏸' : '▶';
    breakPlayBtn.classList.toggle('is-playing', breakPlaying);
    breakPlayBtn.setAttribute('aria-pressed', String(breakPlaying));
    breakPlayBtn.setAttribute('aria-label', breakPlaying ? 'Tạm dừng nhạc nghỉ' : 'Phát nhạc nghỉ');
  }

  const musicButton = $('#musicToggle');
  if (musicButton) {
    musicButton.textContent = state.musicEnabled ? '♫ Nhạc học: Bật' : '♫ Nhạc học: Tắt';
    musicButton.setAttribute('aria-pressed', String(state.musicEnabled));
  }
  const breakMusicButton = $('#breakMusicToggle');
  if (breakMusicButton) {
    breakMusicButton.textContent = state.musicEnabled ? '♫ Nhạc nghỉ: Bật' : '♫ Nhạc nghỉ: Tắt';
    breakMusicButton.setAttribute('aria-pressed', String(state.musicEnabled));
  }

  if ($('#musicVolume')) $('#musicVolume').value = String(state.musicVolume);
  if ($('#musicVolumeValue')) $('#musicVolumeValue').textContent = `${state.musicVolume}%`;
  if ($('#breakMusicVolume')) $('#breakMusicVolume').value = String(state.musicVolume);
  if ($('#breakMusicVolumeValue')) $('#breakMusicVolumeValue').textContent = `${state.musicVolume}%`;
}
function toggleMusic() {
  state.musicEnabled = !state.musicEnabled;
  if (state.musicEnabled) unlockAudio();
  else musicPreviewTrackId = null;
  persist();
  syncFocusMusic();
  renderTimer();
  renderBreakScreen();
  toast(state.musicEnabled ? '🎵 Đã bật nhạc nền Pomodoro.' : '🔇 Đã tắt nhạc nền Pomodoro (giảm dần êm ái).');
}
function togglePlayPauseMusic(mode = 'focus') {
  unlockAudio();
  if (!audioContext) { toast('Thiết bị này chưa phát được nhạc.'); return; }
  const trackId = mode === 'break'
    ? resolveMusicTrackId(state.breakMusicTrack, 'break')
    : resolveMusicTrackId(state.musicTrack, 'focus');
  if (state.musicVolume <= 0) {
    state.musicVolume = 60;
    persist();
  }
  const inActiveAutoPhase = (mode === 'focus' && state.timer.phase === 'focus')
    || (mode === 'break' && (state.timer.phase === 'break' || (currentTab === 'break' && breakActivityPlaying)));
  if (inActiveAutoPhase) {
    state.musicEnabled = !state.musicEnabled;
    if (!state.musicEnabled) musicPreviewTrackId = null;
    persist();
    syncFocusMusic();
    renderMusicControls();
    return;
  }
  if (musicPreviewTrackId === trackId && isMusicPlayingForMode(mode)) {
    musicPreviewTrackId = null;
  } else {
    musicPreviewTrackId = trackId;
  }
  syncFocusMusic();
  renderMusicControls();
}
function pickRandomMusicTrack(mode = 'focus') {
  unlockAudio();
  const list = musicTracksForMode(mode);
  const currentId = mode === 'break' ? state.breakMusicTrack : state.musicTrack;
  const pool = list.filter((t) => t.id !== currentId);
  const picked = (pool.length ? pool : list)[Math.floor(Math.random() * (pool.length ? pool.length : list.length))];
  if (!picked) return;
  if (mode === 'break') { state.breakMusicTrack = picked.id; state.breakMusicChosen = true; }
  else state.musicTrack = picked.id;
  if (musicPreviewTrackId && MUSIC_TRACKS[musicPreviewTrackId]?.mode === mode) {
    musicPreviewTrackId = picked.id;
  }
  persist();
  syncFocusMusic();
  renderTimer();
  renderBreakScreen();
  toast(`🎲 ${picked.label} · ${MUSIC_ORIGIN_LABELS[picked.origin]}`);
}
function previewMusic() {
  togglePlayPauseMusic(state.timer.phase === 'break' ? 'break' : 'focus');
}
/* Chuông báo giờ: mỗi thời điểm một kiểu tiếng để bé nhận ra ngay. */
function playChimeNotes(notes, { type = 'triangle', gain = 0.26, step = 0.15, length = 0.32 } = {}) {
  try {
    if (!audioContext) return;
    duckBackgroundMusic(3200);
    notes.forEach((freq, index) => {
      const start = audioContext.currentTime + index * step;
      const oscillator = audioContext.createOscillator();
      const volume = audioContext.createGain();
      oscillator.type = type;
      oscillator.frequency.value = freq;
      volume.gain.setValueAtTime(0.0001, start);
      volume.gain.exponentialRampToValueAtTime(gain, start + 0.02);
      volume.gain.exponentialRampToValueAtTime(0.0001, start + length);
      oscillator.connect(volume).connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + length + 0.02);
    });
  } catch { /* Vẫn có tín hiệu trên màn hình. */ }
}
function breakSoonChime() { playChimeNotes([783.99, 1046.5], { gain: 0.22, step: 0.18, length: 0.4 }); }
function breakStartJingle() { playChimeNotes([523.25, 659.25, 783.99, 1046.5], { gain: 0.28, step: 0.13, length: 0.35 }); }
function returnDingDong(times = 1) {
  const notes = [];
  for (let i = 0; i < times; i++) notes.push(659.25, 523.25);
  playChimeNotes(notes, { type: 'sine', gain: 0.34, step: 0.55, length: 0.75 });
}
const BREAK_SOON_WARN_MS = 60 * 1000;
function bell() {
  try {
    if (!audioContext) return;
    duckBackgroundMusic(2000);
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = 'sine'; oscillator.frequency.value = 660;
    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.16, audioContext.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.55);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(); oscillator.stop(audioContext.currentTime + 0.56);
  } catch { /* Vẫn có tín hiệu trên màn hình. */ }
}
function speakReminder(text) {
  const synth = window.speechSynthesis;
  const Utterance = window.SpeechSynthesisUtterance;
  if (!synth || !Utterance) return;
  try {
    synth.cancel();
    const message = new Utterance(text);
    message.lang = 'vi-VN';
    message.rate = 1;
    message.pitch = 1.08;
    const vietnameseVoice = (synth.getVoices?.() || []).find((voice) => voice.lang?.toLowerCase().startsWith('vi'));
    if (vietnameseVoice) message.voice = vietnameseVoice;
    duckBackgroundMusic(2000);
    synth.speak(message);
  } catch { /* Trình duyệt không hỗ trợ đọc tiếng nói. */ }
}
function parentAlertChime() {
  try {
    if (!audioContext) return;
    duckBackgroundMusic(2000);
    [784, 659, 784, 988].forEach((freq, index) => {
      const start = audioContext.currentTime + index * 0.17;
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'triangle';
      oscillator.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.24, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.29);
    });
  } catch { /* Vẫn hiển thị cảnh báo trên màn hình. */ }
}
function buildParentAlertMessage(timeLabel = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })) {
  const task = state.tasks.find((x) => x.id === state.timer.taskId);
  const childLabel = activeProfile()?.name || 'con';
  return `🍅 Pomodoro báo bố mẹ: Lúc ${timeLabel}, Cà Chua đã gọi 3 lần sau giờ nghỉ ${activeBreakMinutes()} phút nhưng ${childLabel} chưa bấm quay lại bàn học${task ? ` (bài: ${task.title})` : ''}. Bố mẹ nhắc ${childLabel} quay lại bàn học nhé!`;
}
async function sendParentExternalAlert(message) {
  const cfg = state.parentNotify || {};
  const channels = ['Ghi vào Mẹ xem nhanh'];
  if ('Notification' in window && Notification.permission === 'granted') {
    try { new Notification('Pomodoro — Báo bố mẹ', { body: message }); channels.push('Thông báo trình duyệt'); } catch { /* Không gửi được thông báo đẩy. */ }
  }
  if (cfg.telegramToken && cfg.telegramChatId) {
    try {
      const res = await fetch(`https://api.telegram.org/bot${encodeURIComponent(cfg.telegramToken)}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: cfg.telegramChatId, text: message })
      });
      channels.push(res.ok ? 'Đã gửi Telegram' : 'Telegram lỗi kết nối');
    } catch { channels.push('Telegram lỗi mạng'); }
  }
  if (validUrl(cfg.webhookUrl) && cfg.webhookUrl) {
    try {
      const res = await fetch(cfg.webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: message, content: message, app: 'Pomodoro', time: new Date().toISOString() })
      });
      channels.push(res.ok ? 'Đã gửi Webhook' : 'Webhook lỗi phản hồi');
    } catch { channels.push('Webhook lỗi mạng'); }
  }
  return channels.join(' · ');
}
async function notifyParentsMissedReturn(sound = true) {
  const now = Date.now();
  const timeLabel = new Date(now).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  const message = buildParentAlertMessage(timeLabel);
  state.timer.parentNotifiedAt = now;
  state.daily.parentAlerts ||= [];
  const entry = { at: now, timeLabel, message, channelStatus: 'Đang gửi thông báo...' };
  state.daily.parentAlerts.push(entry);
  if (sound) {
    parentAlertChime();
    speakReminder('Bố mẹ ơi, con chưa quay lại bàn học sau ba lần Cà Chua gọi.');
    toast('📣 Đã gọi 3 lần chưa thấy con quay lại! Đã báo cho bố mẹ.');
  }
  persist();
  renderParentNotifySection();
  entry.channelStatus = await sendParentExternalAlert(message);
  persist();
  renderParentNotifySection();
  renderBreakScreen();
  renderTimer();
}
let closingActivityForReturn = false;
function closeBreakActivityForReturn() {
  const dialog = $('#breakActivityDialog');
  if (dialog?.open) { closingActivityForReturn = true; dialog.close(); }
  breakActivityPlaying = false;
}
function processRecall(sound = false) {
  const timer = state.timer;
  const now = Date.now();
  if (timer.phase === 'break' && timer.endAt) {
    const remaining = Math.max(0, timer.endAt - now);
    const recallWindow = Math.min(RECALL_BEFORE_BREAK_END_MS, Math.floor(activeBreakMs() / 2));
    if (remaining > 0 && remaining <= recallWindow && (timer.recallCount || 0) < 1) {
      timer.recallCount = 1;
      timer.lastRecallAt = now;
      if (sound) {
        returnDingDong(1);
        speakReminder('Ơi ơi! Còn 1 phút nữa là hết giờ chơi rồi, mình chơi nốt rồi về bàn nha!');
        toast('🍅 Ơi ơi! Sắp hết giờ chơi rồi, mình về bàn nha!');
      }
      persist();
    }
    return;
  }
  if (timer.phase === 'ready') {
    if ((timer.recallCount || 0) < 2) {
      timer.recallCount = 2;
      timer.lastRecallAt = now;
      closeBreakActivityForReturn();
      if (sound) {
        returnDingDong(2);
        speakReminder('Ting ting! Hết giờ chơi rồi! Cà Chua đợi con ở bàn học nè!');
        toast('🔔 Ting ting! Hết giờ chơi rồi! Cà Chua đợi con ở bàn học nè!');
      }
      persist();
      return;
    }
    if (timer.recallCount === 2 && now - (timer.lastRecallAt || timer.breakEndedAt || now) >= RECALL_REPEAT_MS) {
      timer.recallCount = 3;
      timer.lastRecallAt = now;
      closeBreakActivityForReturn();
      if (sound) {
        returnDingDong(2);
        speakReminder('Cà Chua nhớ con quá à! Về bàn nhanh nha, không là Cà Chua mách mẹ đó!');
        toast('🥺 Cà Chua nhớ con quá à! Về bàn nhanh nha, không là Cà Chua mách mẹ đó!');
      }
      persist();
      return;
    }
    if (timer.recallCount >= 3 && !timer.parentNotifiedAt && now - (timer.lastRecallAt || now) >= RECALL_REPEAT_MS) {
      notifyParentsMissedReturn(sound);
    }
  }
}
function advanceTimer(sound = false) {
  const timer = state.timer;
  if (timer.phase === 'ready') {
    processRecall(sound);
    return;
  }
  if (!['focus', 'break'].includes(timer.phase) || !timer.endAt) return;
  if (Date.now() < timer.endAt) {
    if (timer.phase === 'break') processRecall(sound);
    return;
  }
  if (timer.phase === 'focus') {
    settleFocusTime();
    const breakMs = activeBreakMs();
    if (Date.now() < timer.endAt + breakMs) {
      timer.phase = 'break';
      timer.endAt += breakMs;
      timer.breakEndedAt = null;
      timer.recallCount = 0;
      timer.lastRecallAt = null;
      timer.parentNotifiedAt = null;
      if (sound) {
        breakStartJingle();
        setTab('break');
        triggerTomatoPraise('focus_25m', true);
        speakReminder('Yeah! Hết giờ học rồi! Mình cùng giải lao nào!');
      }
    } else {
      timer.phase = 'ready';
      timer.breakEndedAt = timer.endAt + breakMs;
      timer.endAt = null;
      processRecall(sound);
    }
  } else {
    timer.phase = 'ready';
    timer.breakEndedAt = timer.endAt;
    timer.endAt = null;
    processRecall(sound);
  }
  syncFocusMusic();
  persist();
}
function timeText(ms) { const seconds = Math.max(0, Math.ceil(ms / 1000)); return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`; }
function recallCopy(timer) {
  const count = Number(timer.recallCount) || 0;
  const focusMin = activeFocusMinutes();
  const breakMin = activeBreakMinutes();
  if (timer.parentNotifiedAt) {
    return {
      calling: true,
      parentAlert: true,
      badge: 'Đã gọi 3/3 · Đã báo bố mẹ',
      heading: '📣 Cà Chua đã mách mẹ rồi nè!',
      message: `Con về bàn rồi thì bấm nút “Con đã quay lại” nha, mình học tiếp ${focusMin} phút nữa thôi!`
    };
  }
  if (count === 3) {
    return {
      calling: true,
      parentAlert: false,
      badge: 'Lần gọi 3/3 (Cuối)',
      heading: '🥺 Cà Chua nhớ con quá à!',
      message: 'Về bàn nhanh nha, không là Cà Chua mách mẹ đó! Ngồi vào bàn rồi thì bấm nút “Con đã quay lại” nhé.'
    };
  }
  if (count === 2) {
    return {
      calling: true,
      parentAlert: false,
      badge: 'Lần gọi 2/3',
      heading: '🔔 Ting ting! Hết giờ chơi rồi!',
      message: 'Cà Chua đợi con ở bàn học nè! Ngồi vào bàn rồi thì bấm nút “Con đã quay lại” nha.'
    };
  }
  if (count === 1) {
    return {
      calling: true,
      parentAlert: false,
      badge: 'Lần gọi 1/3',
      heading: '🍅 Ơi ơi! Sắp hết giờ chơi rồi!',
      message: 'Mình chơi nốt rồi về bàn nha!'
    };
  }
  return {
    calling: false,
    parentAlert: false,
    badge: timer.phase === 'break' ? `Đang nghỉ ${breakMin} phút` : 'Chưa vào giờ nghỉ',
    heading: timer.phase === 'break' ? '☕ Con cứ thư giãn, trước khi hết giờ Cà Chua sẽ gọi nhé!' : 'Cà Chua đang canh giờ nghỉ cho con',
    message: `Trong ${breakMin} phút nghỉ, con chọn 1 trong 3 hoạt động bên dưới. Trước khi hết giờ nghỉ 15 giây, Cà Chua sẽ gọi con quay lại bàn học (tối đa 3 lần).`
  };
}
function cleanSpeech(text) {
  return String(text || '').replace(/\p{Extended_Pictographic}|\uFE0F|[↔↕→←]/gu, ' ').replace(/\s*·\s*/g, ', ').replace(/#\s*(\d)/g, 'số $1').replace(/\s+/g, ' ').trim();
}
function speakBreak(text) {
  if (!exerciseVoiceEnabled) return;
  const clean = cleanSpeech(text);
  if (clean) speakVietnamese(clean, false);
}
function speakEyeStep(intro = '') {
  const step = EYE_EXERCISES[eyeStepIndex % EYE_EXERCISES.length];
  eyeLastSpokenStep = eyeStepIndex;
  speakBreak(`${intro}${step.title}. ${step.detail}`);
}
function speakChallenge(intro = '') {
  const challenge = SECRET_CHALLENGES[challengeIndex % SECRET_CHALLENGES.length];
  speakBreak(`${intro}${challenge.title}. ${challenge.detail}`);
}
function speakCurrentBreakCue() {
  if (currentBreakActivity === 'exercise') speakBreak(LIGHT_EXERCISES[exerciseStepIndex].voiceCue);
  else if (currentBreakActivity === 'eye') speakEyeStep();
  else speakChallenge();
}
function breakVoiceToggleButton() {
  return `<button class="button button-quiet button-small" type="button" id="activityMusicToggle" aria-pressed="${state.musicEnabled}">${state.musicEnabled ? '🎵 Nhạc: Bật' : '🔇 Nhạc: Tắt'}</button><button class="button button-quiet button-small" type="button" id="exerciseVoiceToggle">${exerciseVoiceEnabled ? '🔊 Giọng Cà Chua: Bật' : '🔇 Giọng Cà Chua: Tắt'}</button>`;
}
function renderBreakActivityStage() {
  const stage = $('#breakActivityStage');
  if (!stage) return;
  const breakMin = activeBreakMinutes();
  $$('.break-choice-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.breakActivity === currentBreakActivity));
  if (currentBreakActivity === 'eye') {
    const step = EYE_EXERCISES[eyeStepIndex % EYE_EXERCISES.length];
    stage.innerHTML = `
      <div class="activity-stage-header">
        <div><p class="eyebrow">VIDEO HƯỚNG DẪN CÙNG CÀ CHUA</p><h4>👁️ Luyện mắt ${breakMin} phút</h4></div>
        <div class="activity-stage-controls">
          ${breakVoiceToggleButton()}
          <button class="button button-quiet button-small" type="button" data-eye-nav="-1">← Trước</button>
          <button class="button button-primary button-small" type="button" data-activity-toggle>${breakActivityPlaying ? '⏸ Tạm dừng' : '▶ Phát tiếp'}</button>
          <button class="button button-quiet button-small" type="button" data-eye-nav="1">Tiếp →</button>
        </div>
      </div>
      <div class="eye-video-screen eye-mode-${esc(step.id)}" aria-hidden="true">
        <div class="eye-tomato-wrap">${tomatoSvg('happy')}</div>
        ${step.id === 'blink' ? '' : '<span class="eye-focus-dot"></span>'}
      </div>
      <div class="activity-step-pills">${EYE_EXERCISES.map((item, idx) => `<button class="activity-step-pill ${idx === eyeStepIndex ? 'active' : ''}" type="button" data-eye-step="${idx}">Bước ${idx + 1}</button>`).join('')}</div>
      <div class="activity-guide-card"><strong>${esc(step.title)}</strong><span>${esc(step.detail)}</span></div>`;
    syncLittleKidVoiceButtons();
    syncFocusMusic();
    renderMusicControls();
    return;
  }
  if (currentBreakActivity === 'exercise') {
    const step = LIGHT_EXERCISES[exerciseStepIndex % LIGHT_EXERCISES.length];
    const doneSec = Math.max(0, EXERCISE_TOTAL_SEC - exerciseRemainingSec);
    const pct = Math.min(100, Math.round((doneSec / EXERCISE_TOTAL_SEC) * 100));
    stage.innerHTML = `
      <div class="activity-stage-header">
        <div><p class="eyebrow">VIDEO CÀ CHUA TẬP THỂ DỤC · 1.5 PHÚT (NHẠC VUI + LỜI HÔ)</p><h4>🤸 Vận động nhẹ đỡ mỏi cho học sinh</h4></div>
        <div class="activity-stage-controls">
          ${breakVoiceToggleButton()}
          <button class="button button-quiet button-small" type="button" id="exerciseRestartBtn">↺ Tập lại</button>
          <button class="button button-primary button-small" type="button" data-activity-toggle>${breakActivityPlaying ? '⏸ Tạm dừng' : exerciseRemainingSec === 0 ? '▶ Tập lại 1:30' : '▶ Bắt đầu tập'}</button>
        </div>
      </div>
      <div class="exercise-video-bar">
        <div class="exercise-video-meta">
          <span>Động tác ${exerciseStepIndex + 1}/${LIGHT_EXERCISES.length} · Mỗi động tác 15 giây</span>
          <span class="exercise-timer-pill">⏱ Còn ${timeText(exerciseRemainingSec * 1000)} / 01:30</span>
        </div>
        <div class="exercise-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
          <div class="exercise-progress-fill" style="width:${pct}%"></div>
        </div>
      </div>
      <div class="exercise-stage-screen exercise-mode-${esc(step.id)}" aria-hidden="true">
        ${tomatoSvg('happy', { extraClass: 'exercise-tomato' })}
      </div>
      <div class="activity-step-pills">${LIGHT_EXERCISES.map((item, idx) => `<button class="activity-step-pill ${idx === exerciseStepIndex ? 'active' : ''}" type="button" data-exercise-step="${idx}">Động tác ${idx + 1}</button>`).join('')}</div>
      <div class="activity-guide-card">
        <strong>${esc(step.title)}</strong>
        <span>${esc(step.detail)}</span>
        <span class="exercise-voice-cue">📣 Lời hô Cà Chua: “${esc(step.voiceCue)}”</span>
      </div>`;
    syncLittleKidVoiceButtons();
    syncFocusMusic();
    renderMusicControls();
    return;
  }
  const challenge = SECRET_CHALLENGES[challengeIndex % SECRET_CHALLENGES.length];
  stage.innerHTML = `
    <div class="activity-stage-header">
      <div><p class="eyebrow">THỬ THÁCH BÍ MẬT VUI NHỘN &amp; TỰ DO NGHỈ NGƠI</p><h4>🎁 Thử thách cười vui trong ${breakMin} phút</h4></div>
      <div class="activity-stage-controls">${breakVoiceToggleButton()}<button id="nextSecretChallenge" class="button button-primary button-small" type="button">🎲 Đổi thử thách bí mật</button></div>
    </div>
    <div class="challenge-box">
      <strong>${esc(challenge.title)}</strong>
      <span>${esc(challenge.detail)}</span>
      <div class="challenge-actions-row">
        ${challenge.answer ? `<button id="toggleChallengeAnswerBtn" class="button button-quiet button-small" type="button">${challengeAnswerShown ? '🙈 Ẩn đáp án' : '👀 Xem đáp án'}</button>` : ''}
        <button id="completeChallengeBtn" class="button button-primary button-small" type="button">🎉 Con làm xong rồi!</button>
      </div>
      ${challenge.answer && challengeAnswerShown ? `<div class="challenge-answer-box">${esc(challenge.answer)}</div>` : ''}
    </div>
    <div class="free-ideas-grid">
      <div class="free-idea-card">
        <strong>📖 Tự do đọc sách</strong>
        <p>Đọc một mẩu truyện ngắn hoặc trang sách yêu thích để thư giãn đầu óc.</p>
        <button id="breakOpenLibraryBtn" class="button button-quiet button-small" type="button">📚 Mở Góc truyện hay</button>
      </div>
      <div class="free-idea-card">
        <strong>🚶 Đi bộ nhẹ nhàng</strong>
        <p>Đứng dậy đi lại quanh phòng, ra ban công hít thở khí trời cho đỡ mỏi chân.</p>
      </div>
      <div class="free-idea-card">
        <strong>🧩 Chơi tự do lành mạnh</strong>
        <p>Chơi một món đồ chơi nhỏ, nặn đất sét hoặc vuốt ve thú cưng (tránh game điện thoại).</p>
      </div>
    </div>`;
  syncLittleKidVoiceButtons();
}
function returnActionInfo() {
  const currentTask = state.tasks.find((x) => x.id === state.timer.taskId);
  if (currentTask && !currentTask.done) {
    return {
      mode: 'continue_task',
      task: currentTask,
      subject: studySubject(currentTask),
      buttonText: `✓ Con quay lại rồi! Học tiếp “${currentTask.title}”`
    };
  }
  return {
    mode: 'pick_next',
    task: null,
    subject: currentTask ? studySubject(currentTask) : '',
    buttonText: '🗺️ Con quay lại rồi! Mở Chặng bay chọn môn tiếp theo'
  };
}
function renderBreakScreen() {
  const t = state.timer;
  const info = recallCopy(t);
  const returnInfo = returnActionInfo();
  const focusMin = activeFocusMinutes();
  const breakMin = activeBreakMinutes();
  const breakIntroEyebrow = $('#breakPanel .break-intro .eyebrow');
  if (breakIntroEyebrow) breakIntroEyebrow.textContent = `MÀN 4 · GÓC GIẢI LAO (${breakMin} PHÚT)`;
  const clockEl = $('#breakClockDisplay');
  if (!clockEl) return;
  const idleBreakText = `${String(breakMin).padStart(2, '0')}:00`;
  clockEl.textContent = t.phase === 'break' ? timeText(t.endAt - Date.now()) : t.phase === 'paused' && t.resumePhase === 'break' ? timeText(t.remainingMs) : t.phase === 'ready' ? '00:00' : idleBreakText;
  $('#breakPhaseBadge').textContent = t.phase === 'break' ? `ĐANG NGHỈ ${breakMin} PHÚT` : t.phase === 'ready' ? 'HẾT GIỜ NGHỈ' : t.phase === 'focus' ? `ĐANG HỌC (${focusMin} PHÚT)` : 'SẴN SÀNG NGHỈ';
  const startBreakBtn = $('#startBreakNowBtn');
  startBreakBtn.textContent = `☕ Nghỉ ${breakMin} phút ngay`;
  startBreakBtn.classList.toggle('hidden', t.phase === 'break' || t.phase === 'ready');
  $('#finishTodayBreakWrap')?.classList.toggle('hidden', !canShowFinishTodayBanner());
  const card = $('#breakRecallCard');
  card.classList.toggle('is-calling', info.calling && !info.parentAlert);
  card.classList.toggle('is-parent-alert', info.parentAlert);
  const dotsWrap = $('#breakRecallDots');
  if (dotsWrap) {
    const count = Number(t.recallCount) || 0;
    [...dotsWrap.children].forEach((dot, idx) => {
      dot.classList.toggle('is-called', idx < count);
      dot.classList.toggle('is-alert', Boolean(t.parentNotifiedAt));
    });
  }
  $('#breakRecallBadge').textContent = info.badge;
  setTextPreserveTts($('#breakRecallHeading'), info.heading);
  setTextPreserveTts($('#breakRecallMessage'), info.message);
  const returnBtn = $('#confirmReturnBtn');
  returnBtn.textContent = returnInfo.buttonText;
  returnBtn.classList.toggle('hidden', !(info.calling || t.phase === 'break' || t.phase === 'ready'));
  const alertBox = $('#parentAlertBox');
  alertBox.classList.toggle('hidden', !t.parentNotifiedAt);
  if (t.parentNotifiedAt) {
    const latest = (state.daily.parentAlerts || []).slice(-1)[0];
    $('#parentAlertSummary').textContent = latest ? `${latest.message} (${latest.channelStatus})` : buildParentAlertMessage();
    const cfg = state.parentNotify || {};
    $('#sendParentWebhookNowBtn').classList.toggle('hidden', !(cfg.telegramToken && cfg.telegramChatId) && !cfg.webhookUrl);
    $('#sendParentGmailNowBtn').classList.toggle('hidden', !(gmailToken && parentEmail));
  }
  if (!stageMountedOnce) { renderBreakActivityStage(); stageMountedOnce = true; }
  renderMusicControls();
  updateTabLocks();
  syncLittleKidVoiceButtons();
}
function confirmBackToDesk() {
  const onTime = !state.timer.parentNotifiedAt;
  const returnInfo = returnActionInfo();
  const focusMin = activeFocusMinutes();
  if (returnInfo.mode === 'pick_next') {
    state.timer = {
      phase: 'idle',
      endAt: null,
      breakEndedAt: null,
      taskId: null,
      remainingMs: 0,
      resumePhase: null,
      focusStartedAt: null,
      recallCount: 0,
      lastRecallAt: null,
      parentNotifiedAt: null
    };
    persist();
    syncFocusMusic();
    setTab('priority');
    render();
    if (onTime) triggerTomatoPraise('return_on_time', true);
    toast('🗺️ Mình quay về Bản đồ chặng bay để chọn môn học tiếp theo nhé!');
    return;
  }
  unlockAudio();
  startStudyClock();
  musicPreviewTrackId = null;
  timerPostCompleteSuggestion = null;
  state.timer = {
    phase: 'focus',
    endAt: Date.now() + activeFocusMs(),
    breakEndedAt: null,
    taskId: returnInfo.task.id,
    remainingMs: 0,
    resumePhase: null,
    focusStartedAt: Date.now(),
    recallCount: 0,
    lastRecallAt: null,
    parentNotifiedAt: null
  };
  persist();
  setTab('timer');
  renderRewards();
  renderTimer();
  renderBreakScreen();
  renderCompanion();
  if (onTime) triggerTomatoPraise('return_on_time', true);
  else toast(`🍅 Học tiếp bài “${returnInfo.task.title}” (${focusMin} phút mới)!`, { mood: 'focused' });
}
function startBreakNow() {
  if (!isBreakUnlocked()) {
    toast('🍅 Con hãy bắt đầu học ít nhất 1 bài trước khi nghỉ giải lao nhé!', { mood: 'surprised' });
    return;
  }
  unlockAudio();
  startStudyClock();
  musicPreviewTrackId = null;
  timerPostCompleteSuggestion = null;
  const breakMin = activeBreakMinutes();
  state.timer = {
    phase: 'break',
    endAt: Date.now() + activeBreakMs(),
    breakEndedAt: null,
    taskId: state.timer.taskId,
    remainingMs: 0,
    resumePhase: null,
    focusStartedAt: null,
    recallCount: 0,
    lastRecallAt: null,
    parentNotifiedAt: null
  };
  persist();
  setTab('break');
  renderRewards();
  renderTimer();
  renderBreakScreen();
  toast(`☕ Đã bắt đầu ${breakMin} phút nghỉ ngơi cùng Cà Chua!`);
}
function renderTimer() {
  const t = state.timer;
  const focusMin = activeFocusMinutes();
  const breakMin = activeBreakMinutes();
  const focusTotalMs = activeFocusMs();
  const timerTitleEl = $('#timerTitle');
  if (timerTitleEl) setTextPreserveTts(timerTitleEl, `🍅 Học ${focusMin} phút · Nghỉ ${breakMin} phút`);
  const task = state.tasks.find((x) => x.id === t.taskId);
  const focusRemainingMs = t.phase === 'focus' && t.endAt
    ? Math.max(0, t.endAt - Date.now())
    : (t.phase === 'paused' && t.resumePhase === 'focus' ? Math.max(0, t.remainingMs || 0) : 0);
  const breakSoon = t.phase === 'focus' && focusRemainingMs > 0 && focusRemainingMs <= 10000;
  const breakSoonSec = Math.max(1, Math.ceil(focusRemainingMs / 1000));
  const breakWarnMs = Math.min(BREAK_SOON_WARN_MS, Math.floor(focusTotalMs / 2));
  if (t.phase === 'focus' && focusRemainingMs > 0 && focusRemainingMs <= breakWarnMs && breakWarningForEndAt !== t.endAt) {
    breakWarningForEndAt = t.endAt;
    breakSoonChime();
    const soonLine = breakWarnMs >= BREAK_SOON_WARN_MS ? 'Còn 1 phút nữa là được nghỉ rồi! Con làm nốt câu này nha!' : 'Sắp được nghỉ rồi! Con làm nốt câu này nha!';
    speakReminder(soonLine);
    toast(`🔔 ${soonLine}`);
  }
  if (t.phase !== 'focus') breakWarningForEndAt = null;
  const labels = { idle: 'Sẵn sàng bắt đầu', focus: breakSoon ? `Sắp đến giờ nghỉ ${breakMin} phút!` : `Đang học bài (${focusMin} phút · Nhạc nhẹ nhàng)`, break: `Giờ nghỉ ${breakMin} phút · Vui chơi & vận động!`, ready: `Hết ${breakMin} phút nghỉ rồi`, paused: 'Đã tạm dừng' };
  const scenePhase = t.phase === 'paused' && t.resumePhase === 'break' ? 'break-paused' : t.phase;
  const scene = $('#timerScene');
  const nextSceneClass = `timer-scene scene-${scenePhase}${breakSoon ? ' scene-break-soon' : ''}`;
  if (scene.className !== nextSceneClass) { scene.className = nextSceneClass; scene.dataset.phase = scenePhase; }
  const runnerMood = t.phase === 'focus' ? (breakSoon ? 'sprint' : 'focused') : t.phase === 'ready' ? (t.parentNotifiedAt ? 'worried' : 'surprised') : t.phase === 'paused' ? 'relaxed' : 'smile';
  mountTomato($('#runnerTomatoFace'), runnerMood);
  const restMood = t.phase === 'break' && (t.recallCount || 0) >= 1 ? 'calling' : 'relaxed';
  mountTomato($('#restTomatoActor'), restMood, { prop: restMood === 'relaxed' ? 'cup' : '' });
  $('.timer-card')?.classList.toggle('is-break-soon', breakSoon);
  const sceneTag = $('#breakSoonSceneTag');
  if (sceneTag) {
    sceneTag.textContent = `☕ Sắp được nghỉ ${breakMin} phút rồi!`;
    sceneTag.classList.toggle('hidden', !breakSoon);
  }
  const breakSoonBanner = $('#breakSoonBanner');
  breakSoonBanner.classList.toggle('hidden', !breakSoon);
  if (breakSoon) setTextPreserveTts(breakSoonBanner, `🔔 Dấu hiệu sắp nghỉ: Còn ${breakSoonSec} giây nữa là đến ${breakMin} phút nghỉ ngơi ở quán cà phê rồi!`);
  const breakActStrong = $('#breakActivityBox strong');
  if (breakActStrong) breakActStrong.textContent = `☕ Quán cà phê Cà Chua · Giờ nghỉ ${breakMin} phút!`;
  $('#breakActivityBox').classList.toggle('hidden', t.phase !== 'break');
  const info = recallCopy(t);
  const returnInfo = returnActionInfo();
  const showTimerRecall = info.calling;
  const timerRecallBox = $('#timerRecallBox');
  timerRecallBox.classList.toggle('hidden', !showTimerRecall);
  timerRecallBox.classList.toggle('is-parent-alert', info.parentAlert);
  if (showTimerRecall) {
    setTextPreserveTts($('#timerRecallTitle'), `${info.heading} (${info.badge})`);
    setTextPreserveTts($('#timerRecallText'), info.message);
    $('#timerConfirmReturnBtn').textContent = returnInfo.buttonText;
  }
  const captions = {
    idle: '🍅 Chạm nút xanh để chạy bộ và học cùng Cà Chua nhé!',
    focus: state.musicEnabled ? `🍅 Cà Chua đang chạy cùng con · ${FOCUS_MUSIC_TRACKS[state.musicTrack]?.label || 'Nhạc nhẹ'}!` : '🍅 Cà Chua đang chạy cùng con!',
    break: '☕ Quán cà phê Cà Chua mở cửa rồi! Mở 4. Góc giải lao để tập thể dục 1.5 phút nhé!',
    'break-paused': '☕ Cà Chua đang tạm nghỉ ở quán cà phê.',
    ready: `🔔 Hết ${breakMin} phút nghỉ rồi! Quay lại bàn học cùng Cà Chua nào!`,
    paused: '⏸ Đồng hồ đang tạm dừng.'
  };
  setTextPreserveTts($('#sceneCaption'), breakSoon ? `🔔 Còn ${breakSoonSec} giây nữa là đến giờ nghỉ ${breakMin} phút!` : captions[scenePhase] || captions.idle);
  $('#timerPhase').textContent = labels[t.phase] || labels.idle;
  const idleFocusText = `${String(focusMin).padStart(2, '0')}:00`;
  $('#timerDisplay').textContent = t.phase === 'focus' || t.phase === 'break' ? timeText(t.endAt - Date.now()) : t.phase === 'paused' ? timeText(t.remainingMs) : t.phase === 'ready' ? '00:00' : idleFocusText;

  let focusElapsedMs = 0;
  if (t.phase === 'focus' || (t.phase === 'paused' && t.resumePhase === 'focus')) {
    focusElapsedMs = Math.max(0, Math.min(focusTotalMs, focusTotalMs - focusRemainingMs));
  } else if (t.phase === 'break' || t.phase === 'ready') {
    focusElapsedMs = focusTotalMs;
  }
  const focusPct = focusTotalMs > 0 ? Math.min(100, Math.max(0, Math.round((focusElapsedMs / focusTotalMs) * 100))) : 0;
  const focusElapsedMin = Math.floor(focusElapsedMs / 60000);
  const circle = $('#focusProgressCircle');
  if (circle) circle.style.strokeDashoffset = (219.91 * (1 - focusPct / 100)).toFixed(2);
  if ($('#focusProgressPct')) $('#focusProgressPct').textContent = `${focusPct}%`;
  if ($('#focusProgressBar')) $('#focusProgressBar').style.width = `${focusPct}%`;
  const trackEl = $('.focus-progress-track');
  if (trackEl) trackEl.setAttribute('aria-valuenow', String(focusPct));
  if ($('#focusProgressText')) $('#focusProgressText').textContent = `Đã học ${focusElapsedMin}/${focusMin} phút · ${focusPct}%`;

  const overrun = t.phase === 'ready' && t.breakEndedAt ? Math.max(0, Date.now() - t.breakEndedAt) : 0;
  $('#breakOverrun').textContent = t.phase === 'ready' ? `⏰ Hết ${breakMin} phút nghỉ${overrun ? ` (+${timeText(overrun)})` : ''} · Bấm nút xanh để quay lại!` : '';
  $('#breakOverrun').classList.toggle('hidden', t.phase !== 'ready');
  const nextTaskFallback = !task ? nextRaceTask() : null;
  const displayTask = task || nextTaskFallback;
  if (displayTask && t.phase === 'idle') {
    setTextPreserveTts($('#timerTask'), `👉 Bài tiếp theo: ${displayTask.title}`);
  } else if (task) {
    setTextPreserveTts($('#timerTask'), `📖 Đang học: ${task.title}`);
  } else {
    setTextPreserveTts($('#timerTask'), '👉 Chọn 1 bài ở 2. Sắp xếp BTVN hoặc bấm Bắt đầu học!');
  }

  const taskSelect = $('#timerTaskSelect');
  if (taskSelect) {
    const openChoices = sortTasks(state.tasks.filter((item) => !item.done && !isTaskLocked(item)));
    const optionsSig = openChoices.map((item) => `${item.id}:${item.title}`).join('|');
    if (taskSelect.dataset.optionsSig !== optionsSig) {
      taskSelect.dataset.optionsSig = optionsSig;
      taskSelect.innerHTML = (openChoices.length
        ? `<option value="">-- Chọn bài muốn học --</option>${openChoices.map((item) => {
          const subj = studySubject(item);
          return `<option value="${esc(item.id)}">${esc(subj ? `[${subj}] ${item.title}` : item.title)}</option>`;
        }).join('')}`
        : '<option value="">🎉 Đã xong hết các bài!</option>');
    }
    const desiredVal = task && !task.done ? task.id : '';
    if (taskSelect.value !== desiredVal && [...taskSelect.options].some((o) => o.value === desiredVal)) {
      taskSelect.value = desiredVal;
    }
  }

  const linkTask = task || nextTaskFallback;
  const link = $('#timerLink');
  if (linkTask?.url && validUrl(linkTask.url)) { link.href = linkTask.url; link.classList.remove('hidden'); }
  else { link.removeAttribute('href'); link.classList.add('hidden'); }

  const activeCheckTask = task && !task.done ? task : nextTaskFallback;
  const taskPrep = activeCheckTask ? taskPrepRequirements(activeCheckTask) : { remaining: 0, ready: true };
  const needPrepFirst = t.phase === 'idle' && activeCheckTask && !taskPrep.ready;
  const main = $('#timerMain');
  main.classList.toggle('hidden', ['focus', 'break'].includes(t.phase) || needPrepFirst || showTimerRecall);
  main.textContent = t.phase === 'ready' ? '✓ Con quay lại bàn rồi!' : t.phase === 'paused' ? '▶ Tiếp tục học' : '▶ Bắt đầu học!';
  $('#timerPrepPrompt').classList.toggle('hidden', !needPrepFirst);
  if (needPrepFirst) setTextPreserveTts($('#timerPrepText'), `🎒 Còn ${taskPrep.remaining} món cần chuẩn bị cho bài “${activeCheckTask.title}”.`);
  $('#timerPause').classList.toggle('hidden', !['focus', 'break'].includes(t.phase));
  $('#timerStop').classList.toggle('hidden', t.phase === 'idle');
  $('#timerComplete').classList.toggle('hidden', !task || task.done || t.phase === 'idle');

  const todayAll = state.tasks.filter(isTodayTask);
  const reqAll = todayAll.filter((item) => item.required !== false);
  const reqDone = reqAll.filter((item) => item.done).length;
  const optAll = state.tasks.filter((item) => item.required === false && (!item.done || completedDay(item) === todayISO()));
  const optDone = optAll.filter((item) => item.done).length;
  const soonOpen = state.tasks.filter((item) => !item.done && item.required !== false && !isTodayTask(item)).length;
  if ($('#timerStatRequired')) $('#timerStatRequired').textContent = `${reqDone}/${reqAll.length} bài`;
  if ($('#timerStatOptional')) $('#timerStatOptional').textContent = `${optDone}/${optAll.length} bài`;
  if ($('#timerStatSoon')) $('#timerStatSoon').textContent = `${soonOpen} bài`;
  $('#finishTodayTimerWrap')?.classList.toggle('hidden', !canShowFinishTodayBanner());

  const suggestionBox = $('#timerNextSuggestion');
  if (suggestionBox) {
    if (timerPostCompleteSuggestion && (t.phase === 'idle' || t.phase === 'focus' || (t.phase === 'paused' && timerPostCompleteSuggestion.needsPrep))) {
      const next = timerPostCompleteSuggestion.nextTaskId ? state.tasks.find((item) => item.id === timerPostCompleteSuggestion.nextTaskId && !item.done) : nextRaceTask();
      const nextKey = `${timerPostCompleteSuggestion.finishedTitle}::${next?.id || ''}::${breakMin}::${t.phase}`;
      suggestionBox.classList.remove('hidden');
      if (suggestionBox.dataset.renderKey !== nextKey) {
        suggestionBox.dataset.renderKey = nextKey;
        if (next && t.phase === 'paused' && timerPostCompleteSuggestion.needsPrep) {
          suggestionBox.innerHTML = `<div><strong>🎉 Xong bài “${esc(timerPostCompleteSuggestion.finishedTitle)}”!</strong><span>🎒 Chuẩn bị đồ môn ${esc(studySubject(next) || 'mới')} rồi học tiếp nha!</span></div><div class="timer-next-actions"><button class="button button-primary button-small" type="button" data-next-timer-action="prep" data-id="${esc(next.id)}">🎒 Chuẩn bị đồ</button></div>`;
        } else if (next && t.phase === 'focus') {
          suggestionBox.innerHTML = `<div><strong>🎉 Xong bài “${esc(timerPostCompleteSuggestion.finishedTitle)}”!</strong><span>➜ Học tiếp: <strong>${esc(next.title)}</strong></span></div>`;
        } else if (next) {
          suggestionBox.innerHTML = `<div><strong>🎉 Xong bài “${esc(timerPostCompleteSuggestion.finishedTitle)}”!</strong><span>Bài tiếp theo trong Chặng bay: <strong>${esc(next.title)}</strong></span></div><div class="timer-next-actions"><button class="button button-primary button-small" type="button" data-next-timer-action="focus" data-id="${esc(next.id)}">▶ Học tiếp: ${esc(next.title)}</button><button class="button button-quiet button-small" type="button" data-next-timer-action="break">☕ Sang Góc giải lao (${breakMin} phút)</button></div>`;
        } else {
          suggestionBox.innerHTML = `<div><strong>🏆 Tuyệt vời! Con đã xong “${esc(timerPostCompleteSuggestion.finishedTitle)}” và hoàn tất các bài hôm nay!</strong><span>Con có thể bấm “🌙 Kết thúc buổi học hôm nay” để soạn sách ngày mai hoặc vào Nhật ký nhé!</span></div><div class="timer-next-actions"><button class="button button-primary button-small" type="button" data-next-timer-action="timetable">🌙 Soạn sách ngày mai</button><button class="button button-quiet button-small" type="button" data-next-timer-action="journal">🎤 Sang 5. Nhật ký kì diệu</button></div>`;
        }
      }
    } else {
      suggestionBox.dataset.renderKey = '';
      suggestionBox.classList.add('hidden');
      if (suggestionBox.innerHTML) suggestionBox.innerHTML = '';
    }
  }
  renderMusicControls();
  syncFocusMusic();
  updateTabLocks();
  syncLittleKidVoiceButtons();
}
function timerMain() {
  if (state.timer.phase === 'ready') {
    confirmBackToDesk();
    return;
  }
  const targetId = state.timer.taskId || nextRaceTask()?.id || null;
  const targetTask = targetId ? state.tasks.find((t) => t.id === targetId && !t.done) : null;
  if (state.timer.phase === 'idle' && targetTask && !taskPrepRequirements(targetTask).ready) {
    openTaskPrepDialog(targetTask.id);
    return;
  }
  unlockAudio();
  startStudyClock();
  musicPreviewTrackId = null;
  timerPostCompleteSuggestion = null;
  const t = state.timer;
  if (t.phase === 'paused') { t.phase = t.resumePhase || 'focus'; t.endAt = Date.now() + t.remainingMs; t.remainingMs = 0; t.resumePhase = null; }
  else {
    if (targetTask) t.taskId = targetTask.id;
    t.phase = 'focus';
    t.endAt = Date.now() + activeFocusMs();
    t.remainingMs = 0;
    t.recallCount = 0;
    t.lastRecallAt = null;
    t.parentNotifiedAt = null;
  }
  if (t.phase === 'focus') { t.breakEndedAt = null; t.focusStartedAt = Date.now(); }
  else t.focusStartedAt = null;
  persist(); renderRewards(); renderTimer(); renderBreakScreen();
}
function timerPause() { const t = state.timer; if (!['focus', 'break'].includes(t.phase)) return; settleFocusTime(); musicPreviewTrackId = null; t.remainingMs = Math.max(0, t.endAt - Date.now()); t.resumePhase = t.phase; t.phase = 'paused'; t.endAt = null; persist(); renderTimer(); renderBreakScreen(); }
function timerStop() { if (!confirm('Kết thúc đồng hồ hiện tại?')) return; settleFocusTime(); musicPreviewTrackId = null; timerPostCompleteSuggestion = null; state.timer = { phase: 'idle', endAt: null, breakEndedAt: null, taskId: null, remainingMs: 0, resumePhase: null, focusStartedAt: null, recallCount: 0, lastRecallAt: null, parentNotifiedAt: null }; persist(); renderTimer(); renderBreakScreen(); }
function completeTimerTask(originEl = null) {
  const id = state.timer.taskId;
  const task = state.tasks.find((item) => item.id === id);
  if (state.timer.phase === 'idle' || !task || task.done) return;
  actOnTask('toggle', id, originEl);
}

function getTomorrowWeekdayKey() {
  const tomorrowJsDay = (new Date().getDay() + 1) % 7;
  return WEEKDAY_META.find((item) => item.jsDay === tomorrowJsDay)?.key || 'mon';
}
function renderTimetableDialog() {
  const dlg = $('#timetableDialog');
  if (!dlg) return;
  const tomorrowKey = getTomorrowWeekdayKey();
  const dayKey = WEEKDAY_META.some((d) => d.key === selectedTimetableDay) ? selectedTimetableDay : tomorrowKey;
  selectedTimetableDay = dayKey;
  const dayMeta = WEEKDAY_META.find((d) => d.key === dayKey) || WEEKDAY_META[0];
  const tomorrowMeta = WEEKDAY_META.find((d) => d.key === tomorrowKey) || WEEKDAY_META[0];
  const isSunTomorrow = new Date().getDay() === 6;
  $('#timetableTomorrowBadge').textContent = isSunTomorrow
    ? `NGÀY MAI CHỦ NHẬT · SOẠN TRƯỚC CHO ${tomorrowMeta.label.toUpperCase()}`
    : `NGÀY MAI LÀ ${tomorrowMeta.label.toUpperCase()}`;
  $('#timetableDayTabs').innerHTML = WEEKDAY_META.map((item) => `<button class="timetable-day-tab ${item.key === dayKey ? 'active' : ''}" type="button" data-timetable-day="${item.key}">${esc(item.label)}${item.key === tomorrowKey ? ' ★' : ''}</button>`).join('');

  state.timetable ||= defaultTimetable();
  const subjects = Array.isArray(state.timetable[dayKey]) ? state.timetable[dayKey] : [];
  state.daily.tomorrowPrep ||= { checkedSubjects: [], teacherNote: '' };
  const checkedSet = new Set(state.daily.tomorrowPrep.checkedSubjects || []);
  const packedCount = subjects.filter((subj) => checkedSet.has(subj)).length;
  $('#timetableDayHeading').textContent = `📚 Sách vở ${dayMeta.label}${dayKey === tomorrowKey ? ' (Ngày mai)' : ''}`;
  $('#timetablePackedCount').textContent = `${packedCount}/${subjects.length} đã soạn`;
  $('#timetableSubjectsList').innerHTML = subjects.length
    ? subjects.map((subj, idx) => {
      const checked = checkedSet.has(subj);
      return `<div class="timetable-subject-row ${checked ? 'checked' : ''}"><label class="timetable-subject-check"><input type="checkbox" data-pack-subject="${esc(subj)}" ${checked ? 'checked' : ''}><span>${subjectIcon(subj)} ${esc(subj)}</span></label><button class="button button-text button-small" type="button" data-remove-tt-subject="${idx}" aria-label="Bỏ môn ${esc(subj)}">✕</button></div>`;
    }).join('')
    : '<p class="muted">Chưa có môn nào cho ngày này. Con thêm môn ở ô bên dưới nhé!</p>';

  const tomorrowTasks = state.tasks.filter((t) => daysUntilDue(t) === 1 || /mang |nhắc |đồng phục|chuẩn bị/i.test(`${t.title} ${t.note || ''}`));
  const hintBox = $('#timetableTomorrowTasksHint');
  hintBox.innerHTML = tomorrowTasks.length
    ? tomorrowTasks.slice(0, 4).map((t) => `<div class="timetable-hint-chip">📌 Nhắc: ${esc(t.title)}${t.materials ? ` (Mang: ${esc(t.materials)})` : ''}${t.done ? ' ✓' : ''}</div>`).join('')
    : '<div class="timetable-hint-chip">💡 Con nhớ kiểm tra hộp bút, thước kẻ và bình nước cho ngày mai nhé!</div>';

  const noteInput = $('#teacherTomorrowNote');
  if (document.activeElement !== noteInput) {
    noteInput.value = state.daily.tomorrowPrep.teacherNote || '';
  }
  syncLittleKidVoiceButtons();
}
function openTimetableDialog() {
  selectedTimetableDay = getTomorrowWeekdayKey();
  renderTimetableDialog();
  const dlg = $('#timetableDialog');
  if (dlg && !dlg.open) dlg.showModal();
  $('#closeTimetableDialog')?.focus();
}
function saveTimetablePrep() {
  state.daily.tomorrowPrep ||= { checkedSubjects: [], teacherNote: '' };
  state.daily.tomorrowPrep.teacherNote = $('#teacherTomorrowNote')?.value.trim().slice(0, 500) || '';
  persist();
  if ($('#timetableDialog')?.open) $('#timetableDialog').close();
  render();
  toast('🌙 Đã lưu Thời khóa biểu & Soạn sách ngày mai! Chúc con một buổi tối vui vẻ!', { mood: 'laugh', kind: 'praise' });
}

/* Bộ dữ liệu mẫu: luôn nằm ở 2 hồ sơ mẫu riêng, không bao giờ ghi đè dữ liệu của các bé thật. */
const DEMO_PROFILES = [
  { id: 'demo-be-na', name: 'Bé Na (mẫu)', grade: 1, avatar: '🐼', color: 'berry' },
  { id: 'demo-anh-bin', name: 'Anh Bin (mẫu)', grade: 4, avatar: '🦁', color: 'sky' }
];
function demoTask(fields) {
  return {
    id: uid(), source: 'sheet', type: 'homework', subject: '', due: todayISO(), dueTime: '', plan: todayISO(), materials: '', url: '', note: '',
    evidenceText: '', evidenceImage: null, evidenceImages: [], imageTaskId: null, required: true, studyMsByDay: {}, studyAdvice: '',
    rewardChoice: null, momRewardedAt: null, done: false, completedAt: null, completedOn: null, createdAt: new Date().toISOString(),
    ...fields
  };
}
function buildDemoStateForGrade(grade = 4, childName = 'Anh Bin') {
  const today = todayISO();
  const demo = freshState();
  const little = Number(grade) <= 2;
  const nowIso = new Date().toISOString();
  const doneToday = { done: true, completedAt: nowIso, completedOn: today };

  if (little) {
    /* Bé Na lớp 1 — đầu buổi tối: đã ghi bài ở Worksheet và Zalo, còn ô “Cô dặn miệng” chưa xem.
       Thứ tự học: 2 bài Tiếng Việt liền nhau (thử “cùng môn học tiếp”) → Toán (thử “đổi môn thì chuẩn bị lại”) → Tiếng Anh. */
    demo.daily = {
      ...demo.daily,
      sources: ['sheet', 'zaloClass'],
      sourceStatus: { sheet: 'has', zaloClass: 'has' },
      tomorrowPrep: { checkedSubjects: [], teacherNote: 'Cô dặn mang bảng con và que tính.' }
    };
    demo.studySettings = { ...demo.studySettings, sourceLabels: { zaloClass: 'Tin nhắn Zalo 1A3' } };
    demo.tasks = [
      demoTask({ title: 'Đọc trơn bài “Mèo con đi học” 2 lần', subject: 'Tiếng Việt', materials: 'Sách Tiếng Việt', note: 'Đọc to cho bố mẹ nghe.', evidenceText: 'Phiếu luyện đọc tuần 12: đọc bài “Mèo con đi học” trang 48.' }),
      demoTask({ title: 'Đọc và tô 2 dòng chữ hoa A, Ă, Â', subject: 'Tiếng Việt', materials: 'Vở tập viết', note: 'Tô chậm, nắn nót từng nét.' }),
      demoTask({ title: 'Làm bài 1, 2 trang 24 Vở bài tập Toán', subject: 'Toán', materials: 'Vở bài tập Toán, Que tính', note: 'Cộng trừ trong phạm vi 10.' }),
      demoTask({ title: 'Nói to 5 từ màu sắc tiếng Anh', source: 'zaloClass', type: 'review', subject: 'Tiếng Anh', due: addDays(today, 1), materials: 'Sách Tiếng Anh', note: 'Red, blue, yellow, green, orange.' }),
      demoTask({ title: 'Vẽ chú Cà Chua đang cười', type: 'activity', subject: 'Mỹ thuật', due: addDays(today, 3), required: false, materials: 'Giấy vẽ, Bút màu', note: 'Bài khuyến khích — mở khi xong hết bài bắt buộc.' })
    ];
    demo.rewards = { days: [addDays(today, -3), addDays(today, -2), addDays(today, -1)], coins: 3, outfit: 'scarf', items: ['hat', 'scarf'], claimed: [] };
    demo.tomatoPoints = 10;
    demo.libraryRead = ['honest'];
    demo.journals = [
      { date: addDays(today, -1), mood: 'proud', entry: 'Con tự đọc hết bài mà không cần mẹ nhắc!', completedCount: 3, totalCount: 3, updatedAt: nowIso },
      { date: addDays(today, -2), mood: 'calm', entry: 'Con làm phép cộng hơi chậm nhưng đúng hết.', completedCount: 2, totalCount: 2, updatedAt: nowIso },
      { date: addDays(today, -3), mood: 'happy', entry: 'Giờ nghỉ con tập thể dục cùng Cà Chua vui lắm!', completedCount: 3, totalCount: 3, updatedAt: nowIso }
    ];
  } else {
    /* Anh Bin lớp 4 — giữa buổi tối: đã xem đủ nguồn, xong 2 bài, còn bài làm bù, học thêm Toán, bài sắp đến hạn và bài khuyến khích. */
    demo.daily = {
      ...demo.daily,
      sources: ['sheet', 'zaloClass', 'facebook', 'oral', 'extraMath', 'extraLiterature', 'extraEnglish'],
      sourceStatus: { sheet: 'has', zaloClass: 'has', facebook: 'none', oral: 'has', extraMath: 'has', extraLiterature: 'off', extraEnglish: 'has' },
      prepBasics: ['pencilcase'],
      prepSubject: 'Tiếng Anh',
      effort: 'Con tự ngồi vào bàn lúc 19h30 và xong sớm bài Tiếng Việt!',
      parentAlerts: [{ at: Date.now() - 22 * 60 * 1000, timeLabel: '19:48', message: 'Cà Chua gọi 3 lần khi con nghỉ quá giờ sau bài Tiếng Anh.', channelStatus: 'Ghi vào Mẹ xem nhanh' }],
      tomorrowPrep: { checkedSubjects: ['Toán'], teacherNote: 'Cô nhắc mang áo đồng phục thể dục sáng mai.' },
      praisedMilestones: ['sources_complete', 'first_task'],
      studyStartedAt: new Date(Date.now() - 35 * 60 * 1000).toISOString()
    };
    demo.studySettings = { ...demo.studySettings, sourceLabels: { zaloClass: 'Tin nhắn Zalo 4A2' } };
    demo.tasks = [
      demoTask({ title: 'Ôn phép chia cho số có hai chữ số', subject: 'Toán', due: addDays(today, 1), plan: addDays(today, -1), materials: 'Vở Toán', note: 'Bài làm bù từ hôm qua.', evidenceText: 'Bài 2 và bài 3 trang 48 SGK Toán.' }),
      demoTask({ title: 'Làm 5 bài toán đố về chu vi hình chữ nhật', source: 'extraMath', subject: 'Toán', dueTime: '20:30', materials: 'Vở học thêm Toán', note: 'Phiếu số 4 của thầy, bài 1 đến bài 5.', studyMsByDay: { [today]: 8 * 60 * 1000 } }),
      demoTask({ title: 'Vẽ sơ đồ tư duy bài Cơ quan hô hấp', source: 'oral', type: 'prepare', subject: 'Khoa học', due: addDays(today, 1), materials: 'Giấy A3, Bút màu', note: 'Cô dặn miệng, nộp tiết sáng mai.' }),
      demoTask({ title: 'Luyện viết đoạn văn tả cây bàng sân trường', source: 'zaloClass', subject: 'Tiếng Việt', materials: 'Vở Tập làm văn', note: 'Viết 7-10 câu có hình ảnh so sánh.', studyMsByDay: { [today]: 18 * 60 * 1000 }, studyAdvice: 'Lập dàn ý 3 ý chính trước khi viết.', ...doneToday }),
      demoTask({ title: 'Đọc thuộc 8 từ vựng chủ đề Weather', source: 'extraEnglish', type: 'review', subject: 'Tiếng Anh', materials: 'Sách Tiếng Anh', note: 'Đọc to mỗi từ 3 lần.', studyMsByDay: { [today]: 12 * 60 * 1000 }, studyAdvice: 'Gạch chân từ hay quên để ôn lại.', ...doneToday }),
      demoTask({ title: 'Ôn bảng cửu chương 6, 7, 8, 9', source: 'extraMath', type: 'review', subject: 'Toán', due: addDays(today, 4), plan: addDays(today, 2), materials: 'Vở Toán', note: 'Chuẩn bị bài kiểm tra 15 phút cuối tuần.' }),
      demoTask({ title: 'Đọc thêm 10 trang truyện Dế Mèn phiêu lưu ký', source: 'oral', type: 'activity', subject: 'Tiếng Việt', due: addDays(today, 4), required: false, materials: 'Sách truyện', note: 'Bài khuyến khích — mở khi xong hết bài bắt buộc.' })
    ];
    demo.rewards = { days: [addDays(today, -4), addDays(today, -3), addDays(today, -2), addDays(today, -1)], coins: 4, outfit: 'hat', items: ['hat', 'scarf', 'glasses'], claimed: [] };
    demo.tomatoPoints = 14;
    demo.libraryRead = ['honest', 'kind'];
    demo.journals = [
      { date: addDays(today, -1), mood: 'proud', entry: 'Con tự giải được cả 5 bài toán lời văn mà không cần gợi ý!', completedCount: 4, totalCount: 4, updatedAt: nowIso },
      { date: addDays(today, -2), mood: 'calm', entry: 'Nghe hộp nhạc khi học Tiếng Việt giúp con tập trung hơn.', completedCount: 3, totalCount: 3, updatedAt: nowIso },
      { date: addDays(today, -3), mood: 'tricky', entry: 'Phép chia hơi dài, nghỉ 5 phút tập thể dục xong con làm tiếp là ra.', completedCount: 4, totalCount: 4, updatedAt: nowIso }
    ];
  }

  demo.musicEnabled = true;
  demo.musicTrack = 'twinkle';
  demo.breakMusicTrack = 'tomato_dance';
  demo.breakMusicChosen = false;
  demo.musicVolume = 70;
  demo.familyAgreement = { ...defaultFamilyAgreement(), parentName: 'Bố mẹ', childName, agreedAt: nowIso };
  demo.rewardRules = demo.familyAgreement.rules;
  demo.timer = { ...demo.timer, phase: 'idle', taskId: null };
  return demo;
}
function loadDemo() {
  if (!confirm('Tạo 2 hồ sơ mẫu “Bé Na (lớp 1)” và “Anh Bin (lớp 4)” để thử app?\n\nDữ liệu của các bé thật được giữ nguyên. Nếu đã có hồ sơ mẫu, dữ liệu mẫu sẽ được làm mới.')) return;
  const createdAt = new Date().toISOString();
  DEMO_PROFILES.forEach((demoProfile) => {
    const existing = profiles.find((p) => p.id === demoProfile.id);
    if (existing) Object.assign(existing, demoProfile);
    else profiles.push({ ...demoProfile, createdAt });
    saveProfileState(demoProfile.id, buildDemoStateForGrade(demoProfile.grade, demoProfile.name.replace(' (mẫu)', '')));
  });
  saveProfilesList(profiles);
  const greetingOverlay = $('#greetingOverlay');
  if (greetingOverlay && !greetingOverlay.classList.contains('hidden')) {
    clearTimeout(greetingVoiceTimer);
    greetingOverlay.classList.add('hidden');
  }
  if (activeProfileId === DEMO_PROFILES[0].id) {
    resetTransientSessionState();
    state = loadProfileState(DEMO_PROFILES[0].id);
    setTab('summary');
    render();
  } else {
    performProfileSwitch(DEMO_PROFILES[0].id, { pauseTimer: true });
  }
  toast('✨ Đã tạo hồ sơ mẫu Bé Na (lớp 1) và Anh Bin (lớp 4)! Chạm tên bé ở góc trái để đổi hồ sơ.', { mood: 'laugh', kind: 'praise' });
}

function init() {
  $('#timerPanel').appendChild($('.timer-card'));
  $('#greetingSpeak').addEventListener('click', () => { clearTimeout(greetingVoiceTimer); speakGreeting(true); });
  $('#greetingEnter').addEventListener('click', closeGreeting);
  $('#greetingOverlay').addEventListener('keydown', (event) => { if (event.key === 'Escape') closeGreeting(); });
  const sourceOptionsHtml = sourceOptionsHTML();
  $('#taskSource').innerHTML = sourceOptionsHtml;
  if ($('#captureSource')) {
    $('#captureSource').innerHTML = sourceOptionsHtml;
    $('#captureSource').addEventListener('change', (event) => {
      if (!captureDraft) return;
      captureDraft.source = event.target.value;
      const group = SOURCE_GROUPS.find((item) => item.addSource === captureDraft.source || item.sources.includes(captureDraft.source));
      $('#captureTitle').textContent = group ? groupDisplayTitle(group) : sourceName(captureDraft.source);
    });
  }
  ['#addTaskInline', '#addTaskAll'].forEach((id) => $(id)?.addEventListener('click', () => openCaptureDialog(null, { originTab: currentTab })));
  $('#addTaskMenu')?.addEventListener('click', () => { closeMoreMenu(); openCaptureDialog(null, { originTab: currentTab }); });
  $('#taskForm').addEventListener('submit', saveTask);
  $('#closeDialog').addEventListener('click', () => { $('#taskDialog').close(); captureDraft = null; });
  $('#cancelDialog').addEventListener('click', () => { $('#taskDialog').close(); captureDraft = null; });
  $('#taskDialog').addEventListener('cancel', () => { captureDraft = null; });
  $$('.tab[data-tab]').forEach((button) => button.addEventListener('click', () => setTab(button.dataset.tab)));
  $('#headerMenuBtn')?.addEventListener('click', (event) => { event.stopPropagation(); toggleMoreMenu(); });
  $('#moreButton')?.addEventListener('click', (event) => { event.stopPropagation(); toggleMoreMenu(); });
  document.addEventListener('click', (event) => {
    const menu = $('#moreMenu');
    if (!menu || menu.classList.contains('hidden')) return;
    if (event.target.closest('#moreMenu') || event.target.closest('#headerMenuBtn') || event.target.closest('#moreButton')) return;
    closeMoreMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !$('#moreMenu')?.classList.contains('hidden')) closeMoreMenu();
  });
  $$('.filter').forEach((button) => button.addEventListener('click', () => { currentFilter = button.dataset.filter; $$('.filter').forEach((b) => b.classList.toggle('active', b === button)); renderTasks(); }));
  $('#sourceList').addEventListener('change', (event) => updateSourceCheck(event.target.dataset.source, event.target.checked));
  $('#sourceList').addEventListener('click', (event) => {
    const addBtn = event.target.closest('button[data-capture-source]');
    if (addBtn) { event.preventDefault(); openCaptureDialog(addBtn.dataset.captureSource, { originTab: currentTab }); }
  });
  $('#summarySources').addEventListener('click', (event) => {
    const addButton = event.target.closest('button[data-capture-source]');
    if (addButton) { openCaptureDialog(addButton.dataset.captureSource, { originTab: 'summary' }); return; }
    const choice = event.target.closest('button[data-source-choice]');
    if (choice) { chooseSourceStatus(choice.dataset.sourceId, choice.dataset.sourceChoice); return; }
    const speak = event.target.closest('button[data-speak-source]');
    if (speak) {
      const group = SOURCE_GROUPS.find((item) => item.id === speak.dataset.speakSource);
      if (group) speakVietnamese(sourceQuestion(group), true, speak);
      return;
    }
    const button = event.target.closest('button[data-open-source-group]');
    if (button) openSourceDetail(button.dataset.openSourceGroup);
  });
  $('#closeSourceDetail').addEventListener('click', () => $('#sourceDetailDialog').close());
  $('#sourceDetailAdd').addEventListener('click', () => { const group = SOURCE_GROUPS.find((item) => item.id === currentSourceGroupId); $('#sourceDetailDialog').close(); openCaptureDialog(group?.addSource || 'sheet', { originTab: 'summary' }); });
  $('#sourceDetailDialog').addEventListener('change', (event) => {
    const status = event.target.closest('input[data-status-source]');
    if (status) handleSourceStatusChoice(status.dataset.statusSource, status.value);
    const task = event.target.closest('input[data-action="toggle"]');
    if (task) actOnTask('toggle', task.dataset.id);
  });
  $('#sourceDetailDialog').addEventListener('click', (event) => {
    const status = event.target.closest('input[data-status-source]');
    if (status && status.dataset.wasChecked === 'true') {
      handleSourceStatusChoice(status.dataset.statusSource, status.value);
      return;
    }
    const taskButton = event.target.closest('button[data-action]');
    if (taskButton) { $('#sourceDetailDialog').close(); actOnTask(taskButton.dataset.action, taskButton.dataset.id); }
  });
  $('#summaryNext').addEventListener('click', () => {
    if (sourcesResolved()) setTab('priority');
    else toast(`Ồ! Mình kiểm tra đủ ${activeSourceGroups().length} nơi giao bài trước đã nhé!`, { mood: 'surprised' });
  });
  $('#closeCapture').addEventListener('click', closeCaptureDialog);
  $('#captureCancel').addEventListener('click', closeCaptureDialog);
  $('#captureDialog').addEventListener('cancel', () => { captureAbortController?.abort(); captureAbortController = null; setCaptureReading(false); setCaptureMicState(false); captureRecognition?.stop(); captureRecognition = null; captureDraft = null; });
  $('#captureMicrophone').addEventListener('click', startCaptureSpeech);
  $('#captureText').addEventListener('input', renderCaptureLoaded);
  $('#captureImageInput').addEventListener('change', (event) => {
    const files = [...(event.target.files || [])];
    if (files.length) setCaptureImages(files);
    event.target.value = '';
  });
  $('#captureSkipRead').addEventListener('click', () => { continueCapturedTask(true); });
  $('#capturePasteArea').addEventListener('click', (event) => {
    if (
      event.target === $('#captureImageInput')
      || event.target.closest('#captureRemoveImage')
      || event.target.closest('#captureAddMoreImages')
      || event.target.closest('[data-remove-capture-image]')
    ) return;
    $('#captureImageInput').click();
  });
  $('#capturePasteArea').addEventListener('keydown', (event) => {
    if (event.target !== $('#capturePasteArea')) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      $('#captureImageInput').click();
    }
  });
  const handleDragEnterOver = (event) => {
    if (!$('#captureDialog').open) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
    $('#capturePasteArea').classList.add('is-dragover');
  };
  document.addEventListener('dragenter', handleDragEnterOver);
  document.addEventListener('dragover', handleDragEnterOver);
  document.addEventListener('drop', (event) => {
    if (!$('#captureDialog').open) return;
    event.preventDefault();
    $('#capturePasteArea').classList.remove('is-dragover');
    if (event.target.closest('#captureDialog')) handleCaptureDrop(event.dataTransfer);
  });
  $('#captureDialog').addEventListener('dragenter', handleDragEnterOver);
  $('#captureDialog').addEventListener('dragover', handleDragEnterOver);
  $('#captureDialog').addEventListener('dragleave', (event) => {
    if (!event.relatedTarget || !$('#captureDialog').contains(event.relatedTarget)) {
      $('#capturePasteArea').classList.remove('is-dragover');
    }
  });
  $('#captureDialog').addEventListener('drop', (event) => {
    event.preventDefault();
    event.stopPropagation();
    $('#capturePasteArea').classList.remove('is-dragover');
    handleCaptureDrop(event.dataTransfer);
  });
  $('#captureDialog').addEventListener('paste', (event) => {
    const directFiles = [...(event.clipboardData?.files || [])].filter(isImageFile);
    const itemFiles = [...(event.clipboardData?.items || [])]
      .filter((entry) => entry.kind === 'file' && entry.type.startsWith('image/'))
      .map((entry) => entry.getAsFile())
      .filter(Boolean);
    const pastedFiles = directFiles.length ? directFiles : itemFiles;
    if (pastedFiles.length) {
      event.preventDefault();
      setCaptureImages(pastedFiles);
    }
  });
  $('#captureAddMoreImages')?.addEventListener('click', (event) => {
    event.stopPropagation();
    $('#captureImageInput').click();
  });
  $('#captureImageGallery')?.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-remove-capture-image]');
    if (!btn || !captureDraft) return;
    event.stopPropagation();
    const index = Number(btn.dataset.removeCaptureImage);
    if (!Number.isInteger(index) || index < 0 || index >= captureDraft.images.length) return;
    captureDraft.images.splice(index, 1);
    renderCaptureImagesPreview();
    $('#captureImageInput').value = '';
    $('#captureImageStatus').textContent = captureDraft.images.length
      ? `Còn ${captureDraft.images.length} ảnh. Con có thể thêm tối đa ${MAX_CAPTURE_IMAGES} ảnh.`
      : 'Đã bỏ hết ảnh.';
  });
  $('#captureRemoveImage').addEventListener('click', (event) => {
    event.stopPropagation();
    captureImageToken++;
    captureAbortController?.abort();
    captureAbortController = null;
    setCaptureReading(false);
    if (captureDraft) { captureDraft.images = []; captureDraft.image = null; }
    renderCaptureImagesPreview();
    $('#captureImageInput').value = '';
    $('#captureImageStatus').textContent = 'Đã bỏ hết ảnh.';
  });
  $('#captureContinue').addEventListener('click', () => continueCapturedTask(false));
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
  $('#prepSummary')?.addEventListener('click', (event) => {
    const focusButton = event.target.closest('button[data-action="focus"]');
    if (focusButton) { actOnTask('focus', focusButton.dataset.id); return; }
    if (event.target.closest('#prepStartTimer')) { setTab('timer'); timerMain(); }
  });
  $('#goPrepFromTimer')?.addEventListener('click', () => {
    const id = state.timer.taskId || nextRaceTask()?.id;
    if (id) openTaskPrepDialog(id);
    else setTab('priority');
  });
  $('#closeTaskPrep')?.addEventListener('click', () => { $('#taskPrepDialog').close(); prepDialogTaskId = null; });
  $('#cancelTaskPrep')?.addEventListener('click', () => { $('#taskPrepDialog').close(); prepDialogTaskId = null; });
  $('#taskPrepDialog')?.addEventListener('cancel', () => { prepDialogTaskId = null; });
  $('#taskPrepBasicList')?.addEventListener('change', (event) => { if (event.target.dataset.prepBasic) updatePrepBasic(event.target.dataset.prepBasic, event.target.checked); });
  $('#taskPrepMatList')?.addEventListener('change', (event) => { if (event.target.dataset.material) updateMaterialCheck(event.target.dataset.material, event.target.checked); });
  $('#taskPrepStartBtn')?.addEventListener('click', startTaskPrepTimer);

  ['#finishTodayPriorityBtn', '#finishTodayTimerBtn', '#finishTodayBreakBtn'].forEach((sel) => {
    $(sel)?.addEventListener('click', openTimetableDialog);
  });
  $('#openTimetableMenuBtn')?.addEventListener('click', () => { closeMoreMenu(); openTimetableDialog(); });
  $('#closeTimetableDialog')?.addEventListener('click', () => $('#timetableDialog').close());
  $('#timetableCloseQuiet')?.addEventListener('click', () => $('#timetableDialog').close());
  $('#timetableDayTabs')?.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-timetable-day]');
    if (!btn) return;
    selectedTimetableDay = btn.dataset.timetableDay;
    renderTimetableDialog();
  });
  $('#timetableSubjectsList')?.addEventListener('change', (event) => {
    const chk = event.target.closest('[data-pack-subject]');
    if (!chk) return;
    const subj = chk.dataset.packSubject;
    state.daily.tomorrowPrep ||= { checkedSubjects: [], teacherNote: '' };
    const list = state.daily.tomorrowPrep.checkedSubjects || [];
    state.daily.tomorrowPrep.checkedSubjects = chk.checked
      ? [...new Set([...list, subj])]
      : list.filter((s) => s !== subj);
    persist();
    renderTimetableDialog();
  });
  $('#timetableSubjectsList')?.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-remove-tt-subject]');
    if (!btn) return;
    const idx = Number(btn.dataset.removeTtSubject);
    const dayKey = selectedTimetableDay || getTomorrowWeekdayKey();
    state.timetable ||= defaultTimetable();
    const list = state.timetable[dayKey] || [];
    if (idx >= 0 && idx < list.length) {
      list.splice(idx, 1);
      persist();
      renderTimetableDialog();
    }
  });
  $('#addTimetableSubjectBtn')?.addEventListener('click', () => {
    const input = $('#newTimetableSubject');
    const name = input?.value.trim().slice(0, 40);
    if (!name) { toast('Hãy nhập tên môn học trước khi thêm nhé!'); input?.focus(); return; }
    const dayKey = selectedTimetableDay || getTomorrowWeekdayKey();
    state.timetable ||= defaultTimetable();
    state.timetable[dayKey] ||= [];
    if (!state.timetable[dayKey].includes(name)) state.timetable[dayKey].push(name);
    input.value = '';
    persist();
    renderTimetableDialog();
  });
  $('#newTimetableSubject')?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') { event.preventDefault(); $('#addTimetableSubjectBtn')?.click(); }
  });
  $('#teacherTomorrowNote')?.addEventListener('input', (event) => {
    state.daily.tomorrowPrep ||= { checkedSubjects: [], teacherNote: '' };
    state.daily.tomorrowPrep.teacherNote = event.target.value.slice(0, 500);
    persist();
  });
  $('#saveTimetablePrepBtn')?.addEventListener('click', saveTimetablePrep);

  $('#timerTaskSelect')?.addEventListener('change', (event) => {
    const nextId = event.target.value;
    if (!nextId) return;
    openTaskPrepDialog(nextId);
  });
  $('#musicTrackSelect')?.addEventListener('change', (event) => {
    const trackId = resolveMusicTrackId(event.target.value, 'focus');
    state.musicTrack = trackId;
    if (musicPreviewTrackId && MUSIC_TRACKS[musicPreviewTrackId]?.mode === 'focus') musicPreviewTrackId = trackId;
    if (state.musicEnabled || musicPreviewTrackId) unlockAudio();
    persist();
    syncFocusMusic();
    renderTimer();
    renderBreakScreen();
    toast(`🎵 Đã chọn nhạc học: ${MUSIC_TRACKS[trackId].label}`);
  });
  $('#breakMusicTrackSelect')?.addEventListener('change', (event) => {
    const trackId = resolveMusicTrackId(event.target.value, 'break');
    state.breakMusicTrack = trackId;
    state.breakMusicChosen = true;
    if (musicPreviewTrackId && MUSIC_TRACKS[musicPreviewTrackId]?.mode === 'break') musicPreviewTrackId = trackId;
    if (state.musicEnabled || musicPreviewTrackId) unlockAudio();
    persist();
    syncFocusMusic();
    renderTimer();
    renderBreakScreen();
    toast(`🎶 Đã chọn nhạc nghỉ: ${MUSIC_TRACKS[trackId].label}`);
  });

  ['#todayTasks', '#allTasks', '#priorityList'].forEach((id) => {
    $(id).addEventListener('click', (event) => { const button = event.target.closest('button[data-action]'); if (button) actOnTask(button.dataset.action, button.dataset.id, button); });
    $(id).addEventListener('change', (event) => { const checkbox = event.target.closest('input[data-action="toggle"]'); if (checkbox) actOnTask('toggle', checkbox.dataset.id, checkbox); });
  });
  $('#parentRewardRequests').addEventListener('click', (event) => {
    const button = event.target.closest('[data-mom-reward]');
    if (button) { confirmMomReward(button.dataset.momReward); return; }
    if (event.target.closest('[data-confirm-wheel-prize]')) confirmWheelPrize();
  });
  $('#timerMain').addEventListener('click', timerMain);
  $('#timerPause').addEventListener('click', timerPause);
  $('#timerStop').addEventListener('click', timerStop);
  $('#timerComplete').addEventListener('click', (event) => completeTimerTask(event.currentTarget));
  $('#tomatoCompanionBtn')?.addEventListener('click', () => {
    companionOverride = null;
    clearTimeout(companionTimer);
    renderCompanion();
    unlockAudio();
    bell();
  });
  $('#timerOpenBreakStep').addEventListener('click', () => setTab('break'));
  $('#timerConfirmReturnBtn').addEventListener('click', confirmBackToDesk);
  $('#confirmReturnBtn').addEventListener('click', confirmBackToDesk);
  $('#breakToTimerBtn').addEventListener('click', () => setTab('timer'));
  $('#startBreakNowBtn').addEventListener('click', startBreakNow);
  $('#copyParentAlertBtn').addEventListener('click', async () => {
    const msg = buildParentAlertMessage();
    try { await navigator.clipboard?.writeText(msg); toast('Đã chép tin nhắn gửi bố mẹ! Bố mẹ dán vào Zalo nhé.'); }
    catch { toast(msg); }
  });
  $('#sendParentWebhookNowBtn').addEventListener('click', async () => {
    const status = await sendParentExternalAlert(buildParentAlertMessage());
    toast(`Đã gửi lại thông báo: ${status}`);
  });
  $('#sendParentGmailNowBtn').addEventListener('click', async () => {
    if (!gmailToken || !parentEmail) { setTab('parent'); toast('Bố mẹ hãy kết nối Gmail trước nhé.'); return; }
    const body = `${buildParentAlertMessage()}\r\n\r\nCà Chua Pomodoro gửi báo cáo tự động để bố mẹ nhắc con quay lại bàn học.\r\n`;
    const mime = `To: ${parentEmail}\r\nSubject: Pomodoro - Nhac con quay lai ban hoc\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n${body}`;
    const bytes = new TextEncoder().encode(mime);
    const raw = btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    try {
      const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', { method: 'POST', headers: { Authorization: `Bearer ${gmailToken}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ raw }) });
      toast(response.ok ? 'Đã gửi Gmail báo bố mẹ!' : 'Chưa gửi được Gmail. Bố mẹ thử lại nhé.');
    } catch { toast('Chưa gửi được Gmail.'); }
  });
  $$('.break-choice-btn').forEach((button) => button.addEventListener('click', () => {
    currentBreakActivity = button.dataset.breakActivity;
    breakActivityTick = 0;
    if (currentBreakActivity === 'exercise') {
      if (exerciseRemainingSec <= 0) {
        exerciseRemainingSec = EXERCISE_TOTAL_SEC;
        exerciseStepIndex = 0;
        exerciseLastSpokenStep = -1;
      }
      breakActivityPlaying = true;
      unlockAudio();
      if (exerciseVoiceEnabled && exerciseLastSpokenStep !== exerciseStepIndex) {
        exerciseLastSpokenStep = exerciseStepIndex;
        speakVietnamese(LIGHT_EXERCISES[exerciseStepIndex].voiceCue, false);
      }
    } else if (currentBreakActivity === 'eye') {
      breakActivityPlaying = true;
      unlockAudio();
      speakEyeStep('Cùng Cà Chua luyện mắt nhé! ');
    } else {
      breakActivityPlaying = true;
      unlockAudio();
      speakChallenge('Thử thách bí mật đây! ');
    }
    renderBreakActivityStage();
    const activityDialog = $('#breakActivityDialog');
    if (activityDialog && !activityDialog.open) activityDialog.showModal();
    syncFocusMusic();
    renderMusicControls();
  }));
  $('#closeBreakActivity')?.addEventListener('click', () => $('#breakActivityDialog').close());
  $('#backFromBreakActivity')?.addEventListener('click', () => $('#breakActivityDialog').close());
  $('#breakActivityDialog')?.addEventListener('close', () => {
    breakActivityPlaying = false;
    if (closingActivityForReturn) closingActivityForReturn = false;
    else window.speechSynthesis?.cancel?.();
    renderBreakActivityStage();
    syncFocusMusic();
  });
  $('#breakActivityStage').addEventListener('click', (event) => {
    if (event.target.closest('[data-activity-toggle]')) {
      if (currentBreakActivity === 'exercise' && exerciseRemainingSec <= 0) {
        exerciseRemainingSec = EXERCISE_TOTAL_SEC;
        exerciseStepIndex = 0;
        exerciseLastSpokenStep = -1;
        breakActivityPlaying = true;
      } else {
        breakActivityPlaying = !breakActivityPlaying;
      }
      if (breakActivityPlaying) {
        unlockAudio();
        if (currentBreakActivity === 'exercise' && exerciseVoiceEnabled && exerciseLastSpokenStep !== exerciseStepIndex) {
          exerciseLastSpokenStep = exerciseStepIndex;
          speakVietnamese(LIGHT_EXERCISES[exerciseStepIndex].voiceCue, false);
        }
        if (currentBreakActivity === 'eye') speakEyeStep();
      } else {
        window.speechSynthesis?.cancel?.();
      }
      renderBreakActivityStage();
      return;
    }
    if (event.target.closest('#activityMusicToggle')) {
      state.musicEnabled = !state.musicEnabled;
      if (state.musicEnabled) unlockAudio();
      persist();
      syncFocusMusic();
      renderMusicControls();
      renderBreakActivityStage();
      return;
    }
    if (event.target.closest('#exerciseVoiceToggle')) {
      exerciseVoiceEnabled = !exerciseVoiceEnabled;
      if (!exerciseVoiceEnabled) window.speechSynthesis?.cancel?.();
      else speakCurrentBreakCue();
      renderBreakActivityStage();
      return;
    }
    if (event.target.closest('#exerciseRestartBtn')) {
      exerciseRemainingSec = EXERCISE_TOTAL_SEC;
      exerciseStepIndex = 0;
      exerciseLastSpokenStep = -1;
      breakActivityPlaying = true;
      unlockAudio();
      if (exerciseVoiceEnabled) {
        exerciseLastSpokenStep = 0;
        speakVietnamese(LIGHT_EXERCISES[0].voiceCue, false);
      }
      renderBreakActivityStage();
      return;
    }
    const eyeNav = event.target.closest('[data-eye-nav]');
    if (eyeNav) { eyeStepIndex = (eyeStepIndex + Number(eyeNav.dataset.eyeNav) + EYE_EXERCISES.length) % EYE_EXERCISES.length; breakActivityTick = 0; speakEyeStep(); renderBreakActivityStage(); return; }
    const eyeStep = event.target.closest('[data-eye-step]');
    if (eyeStep) { eyeStepIndex = Number(eyeStep.dataset.eyeStep); breakActivityTick = 0; speakEyeStep(); renderBreakActivityStage(); return; }
    const exStep = event.target.closest('[data-exercise-step]');
    if (exStep) {
      exerciseStepIndex = Number(exStep.dataset.exerciseStep);
      exerciseRemainingSec = Math.max(1, EXERCISE_TOTAL_SEC - exerciseStepIndex * EXERCISE_STEP_SEC);
      breakActivityTick = 0;
      if (exerciseVoiceEnabled && breakActivityPlaying) {
        exerciseLastSpokenStep = exerciseStepIndex;
        speakVietnamese(LIGHT_EXERCISES[exerciseStepIndex].voiceCue, false);
      }
      renderBreakActivityStage();
      return;
    }
    if (event.target.closest('#toggleChallengeAnswerBtn')) {
      challengeAnswerShown = !challengeAnswerShown;
      const answer = SECRET_CHALLENGES[challengeIndex % SECRET_CHALLENGES.length].answer;
      if (challengeAnswerShown && answer) speakBreak(answer);
      renderBreakActivityStage();
      return;
    }
    if (event.target.closest('#completeChallengeBtn')) {
      unlockAudio();
      warningChime();
      challengeIndex = (challengeIndex + 1) % SECRET_CHALLENGES.length;
      challengeAnswerShown = false;
      toast('🎉 Hoan hô! Con giỏi quá! Cà Chua đổi thử thách mới nếu con muốn chơi tiếp nhé!', { mood: 'laugh', kind: 'praise' });
      speakChallenge('Hoan hô, con giỏi quá! Thử thách tiếp theo nhé! ');
      renderBreakActivityStage();
      return;
    }
    if (event.target.closest('#nextSecretChallenge')) {
      challengeIndex = (challengeIndex + 1) % SECRET_CHALLENGES.length;
      challengeAnswerShown = false;
      speakChallenge();
      renderBreakActivityStage();
      return;
    }
    if (event.target.closest('#breakOpenLibraryBtn')) { setTab('library'); }
  });
  $('#enableBrowserNotify').addEventListener('click', async () => {
    if (!('Notification' in window)) { toast('Trình duyệt này chưa hỗ trợ thông báo đẩy.'); return; }
    try { await Notification.requestPermission(); renderParentNotifySection(); toast('Đã cập nhật quyền thông báo trình duyệt!'); }
    catch { toast('Chưa bật được quyền thông báo.'); }
  });
  $('#saveParentNotify').addEventListener('click', () => {
    const webhookUrl = $('#parentWebhookUrl').value.trim();
    if (webhookUrl && !validUrl(webhookUrl)) { toast('Webhook URL cần bắt đầu bằng http:// hoặc https://.'); return; }
    state.parentNotify = {
      telegramToken: $('#parentTelegramToken').value.trim(),
      telegramChatId: $('#parentTelegramChatId').value.trim(),
      webhookUrl
    };
    persist(); renderParentNotifySection(); renderBreakScreen();
    toast('Đã lưu cài đặt báo bố mẹ!');
  });
  $('#testParentNotify').addEventListener('click', async () => {
    unlockAudio();
    parentAlertChime();
    const status = await sendParentExternalAlert('🍅 Thử nghiệm từ Pomodoro: Kênh báo tin cho bố mẹ hoạt động tốt!');
    toast(`Đã thử thông báo: ${status}`);
  });
  $('#musicToggle')?.addEventListener('click', toggleMusic);
  $('#breakMusicToggle')?.addEventListener('click', toggleMusic);
  $('#musicPlayPauseBtn')?.addEventListener('click', () => togglePlayPauseMusic('focus'));
  $('#breakMusicPlayPauseBtn')?.addEventListener('click', () => togglePlayPauseMusic('break'));
  $('#musicRandomBtn')?.addEventListener('click', () => pickRandomMusicTrack('focus'));
  $('#breakMusicRandomBtn')?.addEventListener('click', () => pickRandomMusicTrack('break'));
  ['#musicVolume', '#breakMusicVolume'].forEach((sel) => {
    $(sel)?.addEventListener('input', (event) => {
      state.musicVolume = Math.max(0, Math.min(100, Number(event.target.value)));
      if (state.musicEnabled || musicPreviewTrackId) unlockAudio();
      renderMusicControls();
      syncFocusMusic();
    });
    $(sel)?.addEventListener('change', () => persist());
  });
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
  $('#saveReward').addEventListener('click', () => { state.rewardRules = $('#rewardRules').value.trim().slice(0, 500); state.familyAgreement.rules = state.rewardRules || defaultFamilyAgreement().rules; persist(); renderAgreementScreen(); toast('Đã lưu thỏa thuận.'); });
  $('#priorityRace').addEventListener('click', (event) => { if (event.target.closest('#openJournalFromRace')) setTab('journal'); });
  $('#journalMoodList').addEventListener('click', (event) => {
    const btn = event.target.closest('[data-journal-mood]');
    if (!btn) return;
    state.daily.journal ||= { mood: '', entry: '', updatedAt: null };
    state.daily.journal.mood = state.daily.journal.mood === btn.dataset.journalMood ? '' : btn.dataset.journalMood;
    persist();
    renderJournal();
  });
  $('#journalQuestionsGrid')?.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-journal-question]');
    if (!btn) return;
    const q = JOURNAL_QUESTIONS.find((item) => item.id === btn.dataset.journalQuestion);
    if (!q) return;
    selectedJournalQuestionId = q.id;
    const input = $('#journalInput');
    const cur = input.value.trim();
    if (!cur) {
      input.value = q.starter;
    } else if (!cur.includes(q.starter.trim())) {
      input.value = `${cur}\n${q.starter}`.slice(0, 1000);
    }
    $('#journalCharCount').textContent = `${input.value.length}/1000 chữ`;
    renderJournal();
    input.focus();
  });
  $('#journalMicBtn')?.addEventListener('click', toggleJournalSpeech);
  $('#journalWriteBox').addEventListener('click', (event) => {
    if (!event.target.closest('button')) $('#journalInput').focus();
  });
  $('#journalInput').addEventListener('input', (event) => {
    $('#journalCharCount').textContent = `${event.target.value.length}/1000 chữ`;
  });
  $('#saveJournalBtn').addEventListener('click', saveJournal);
  $('#goRewardFromJournal').addEventListener('click', () => setTab('reward'));
  $('#openAgreementFromReward').addEventListener('click', () => setTab('agreement'));
  $('#openAgreementFromParent').addEventListener('click', () => setTab('agreement'));
  $('#backToRewardFromAgreement').addEventListener('click', () => setTab('reward'));
  $('#chooseTomatoPointsBtn').addEventListener('click', chooseTomatoPoints);
  $('#spinParentWheelBtn').addEventListener('click', spinParentWheel);
  $('#addAgreementPrizeBtn').addEventListener('click', addAgreementPrize);
  $('#newAgreementPrizeInput').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') { event.preventDefault(); addAgreementPrize(); }
  });
  $('#agreementPrizeList').addEventListener('click', (event) => {
    const removeBtn = event.target.closest('[data-remove-prize]');
    if (removeBtn) removeAgreementPrize(Number(removeBtn.dataset.removePrize));
  });
  $('#saveFamilyAgreementBtn').addEventListener('click', saveFamilyAgreement);
  $('#heroTomatoStage')?.addEventListener('click', () => {
    heroTomatoIndex = (heroTomatoIndex + 1) % HERO_TOMATO_LINES.length;
    renderHeroTomato();
    unlockAudio();
    bell();
  });
  $('#profileSwitcherBtn')?.addEventListener('click', () => openProfilePicker({ allowCancel: profiles.length > 0 }));
  $('#profilePickerCancel')?.addEventListener('click', closeProfilePicker);
  $('#profilePickerOverlay')?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && pickerAllowCancel) closeProfilePicker();
  });
  $('#profilePickerGrid')?.addEventListener('click', (event) => {
    const pickBtn = event.target.closest('[data-pick-profile]');
    if (pickBtn) {
      requestSwitchProfile(pickBtn.dataset.pickProfile, { speak: true });
      return;
    }
    if (event.target.closest('#profilePickerAddBtn')) {
      openProfileForm('create', null, { fromPicker: true });
    }
  });
  $('#parentAddProfileBtn')?.addEventListener('click', () => openProfileForm('create', null, { fromPicker: false }));
  $('#parentProfilesList')?.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-profile-action]');
    if (!btn) return;
    const action = btn.dataset.profileAction;
    const id = btn.dataset.profileId;
    if (action === 'switch') requestSwitchProfile(id, { speak: true });
    if (action === 'edit') openProfileForm('edit', id, { fromPicker: false });
    if (action === 'delete') openDeleteProfileDialog(id);
  });
  $('#profileGradeChoices')?.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-profile-grade]');
    if (!btn) return;
    profileFormState.grade = Number(btn.dataset.profileGrade);
    renderProfileFormChoices();
  });
  $('#profileAvatarChoices')?.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-profile-avatar]');
    if (!btn) return;
    profileFormState.avatar = btn.dataset.profileAvatar;
    renderProfileFormChoices();
  });
  $('#profileColorChoices')?.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-profile-color]');
    if (!btn) return;
    profileFormState.color = btn.dataset.profileColor;
    renderProfileFormChoices();
  });
  $('#profileForm')?.addEventListener('submit', saveProfileForm);
  $('#closeProfileForm')?.addEventListener('click', () => $('#profileFormDialog').close());
  $('#profileFormCancel')?.addEventListener('click', () => $('#profileFormDialog').close());
  $('#closeSwitchConfirm')?.addEventListener('click', () => { pendingSwitchTargetId = null; $('#switchConfirmDialog').close(); });
  $('#switchConfirmCancel')?.addEventListener('click', () => { pendingSwitchTargetId = null; $('#switchConfirmDialog').close(); });
  $('#switchConfirmDialog')?.addEventListener('cancel', () => { pendingSwitchTargetId = null; });
  $('#switchConfirmOk')?.addEventListener('click', () => {
    const targetId = pendingSwitchTargetId;
    pendingSwitchTargetId = null;
    $('#switchConfirmDialog').close();
    if (targetId) performProfileSwitch(targetId, { pauseTimer: true });
  });
  $('#closeDeleteProfile')?.addEventListener('click', () => { deleteTargetProfileId = null; deleteConfirmStep = 1; $('#deleteProfileDialog').close(); });
  $('#deleteProfileCancel')?.addEventListener('click', () => { deleteTargetProfileId = null; deleteConfirmStep = 1; $('#deleteProfileDialog').close(); });
  $('#deleteProfileDialog')?.addEventListener('cancel', () => { deleteTargetProfileId = null; deleteConfirmStep = 1; });
  $('#deleteProfileConfirm')?.addEventListener('click', confirmDeleteProfileStep);
  $('#saveChildSettingsBtn')?.addEventListener('click', saveParentChildSettings);
  $('#resetChildSettingsBtn')?.addEventListener('click', resetParentChildSettings);
  $('#timerNextSuggestion')?.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-next-timer-action]');
    if (!btn) return;
    const action = btn.dataset.nextTimerAction;
    if (action === 'focus' || action === 'prep') {
      const nextId = btn.dataset.id;
      if (nextId) openTaskPrepDialog(nextId);
      else timerMain();
    } else if (action === 'break') {
      startBreakNow();
    } else if (action === 'journal') {
      setTab('journal');
    } else if (action === 'timetable') {
      openTimetableDialog();
    }
  });
  $('#bookSpeakBtn')?.addEventListener('click', (event) => {
    const book = BOOKS.find((item) => item.id === currentBookId);
    if (!book) return;
    const parts = [];
    if (currentBookPage === 0) parts.push(`${book.trait}. ${book.title}.`);
    parts.push(book.pages[currentBookPage] || '');
    if (currentBookPage === book.pages.length - 1 && book.question) parts.push(`Cùng nghĩ và kể: ${book.question}`);
    speakVietnamese(parts.join(' '), true, event.currentTarget);
  });
  document.addEventListener('click', (event) => {
    const ttsBtn = event.target.closest('.tts-speak-btn');
    if (!ttsBtn) return;
    event.preventDefault();
    event.stopPropagation();
    const explicit = ttsBtn.dataset.ttsText;
    const text = explicit || extractSpeakableText(ttsBtn.parentElement);
    if (text) speakVietnamese(text, true, ttsBtn);
  });
  $('#loadDemo').addEventListener('click', loadDemo);
  $('#loadDemoMobile').addEventListener('click', () => { closeMoreMenu(); loadDemo(); });
  advanceTimer(false); render();
  if (state.timer.phase === 'idle' || !activeProfileId) showGreeting();
  else if (pendingMigrationRenameId) {
    const targetId = pendingMigrationRenameId;
    pendingMigrationRenameId = null;
    openProfileForm('migrate-rename', targetId);
  }
  setInterval(() => {
    const dayChanged = ensureToday();
    const beforePhase = state.timer.phase;
    const beforeRecall = state.timer.recallCount || 0;
    const beforeNotified = state.timer.parentNotifiedAt;
    advanceTimer(true);
    if (currentTab === 'break' && breakActivityPlaying) {
      if (currentBreakActivity === 'eye') {
        breakActivityTick++;
        if (breakActivityTick >= 12) {
          breakActivityTick = 0;
          eyeStepIndex = (eyeStepIndex + 1) % EYE_EXERCISES.length;
          speakEyeStep();
          renderBreakActivityStage();
        }
      } else if (currentBreakActivity === 'exercise') {
        if (exerciseRemainingSec > 0) {
          exerciseRemainingSec = Math.max(0, exerciseRemainingSec - 1);
          playExerciseBeat();
          const nextStepIdx = Math.min(LIGHT_EXERCISES.length - 1, Math.floor((EXERCISE_TOTAL_SEC - exerciseRemainingSec) / EXERCISE_STEP_SEC));
          if (nextStepIdx !== exerciseStepIndex) {
            exerciseStepIndex = nextStepIdx;
            if (exerciseVoiceEnabled && exerciseLastSpokenStep !== exerciseStepIndex) {
              exerciseLastSpokenStep = exerciseStepIndex;
              speakVietnamese(LIGHT_EXERCISES[exerciseStepIndex].voiceCue, false);
            }
          }
          if (exerciseRemainingSec === 0) {
            breakActivityPlaying = false;
            warningChime();
            toast('🎉 Hoan hô! Con đã tập xong bài thể dục 1.5 phút cùng Cà Chua rồi!', { mood: 'laugh', kind: 'praise' });
          }
          renderBreakActivityStage();
        } else {
          breakActivityPlaying = false;
          renderBreakActivityStage();
        }
      }
    }
    if (dayChanged || state.timer.phase !== beforePhase || (state.timer.recallCount || 0) !== beforeRecall || state.timer.parentNotifiedAt !== beforeNotified) render();
    else { renderTimer(); renderBreakScreen(); }
  }, 1000);
  const unlockOnGesture = () => {
    if (userHasInteracted) return;
    unlockAudio();
    syncFocusMusic();
  };
  ['pointerdown', 'touchstart', 'keydown'].forEach((evt) => {
    document.addEventListener(evt, unlockOnGesture, { once: true, capture: true, passive: true });
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      advanceTimer(true);
      if (userHasInteracted && audioContext && audioContext.state === 'suspended') {
        audioContext.resume?.().then(() => { syncFocusMusic(); }).catch(() => {});
      }
      syncFocusMusic();
      render();
    }
  });
}
document.addEventListener('DOMContentLoaded', init);

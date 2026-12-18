/* Porodomo — bài học lưu riêng từng bé trên thiết bị; Gmail chỉ kết nối khi bố mẹ chọn. */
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
  ['drink', '🥤', 'Uống nước', 'Nạp đủ nước nhé'],
  ['water', '🫗', 'Bình nước sẵn', 'Đặt ngay trên bàn'],
  ['pen', '✏️', 'Bút viết', 'Sẵn sàng trên bàn'],
  ['ruler', '📏', 'Thước kẻ', 'Để ngay bên cạnh'],
  ['eraser', '🩹', 'Tẩy chì', 'Sẵn sàng sửa lỗi']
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
const LITTLE_KID_PREP_BASIC_IDS = ['toilet', 'drink', 'pen', 'eraser'];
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

const RECALL_BEFORE_BREAK_END_MS = 15 * 1000;
const RECALL_REPEAT_MS = 20 * 1000;
const EYE_EXERCISES = [
  { id: 'blink', title: 'Bước 1 · Chớp mắt nhẹ 10 lần', detail: 'Nhắm mở mắt thật nhẹ nhàng để làm dịu và giữ ẩm cho mắt sau 25 phút học.' },
  { id: 'lr', title: 'Bước 2 · Đảo mắt Trái ↔ Phải theo chấm cam', detail: 'Giữ đầu thẳng, chỉ đưa mắt nhìn theo chấm cam di chuyển qua lại từ trái sang phải.' },
  { id: 'ud', title: 'Bước 3 · Đảo mắt Lên ↕ Xuống theo chấm cam', detail: 'Nhìn theo chấm cam đi lên trên rồi xuống dưới thật chậm rãi, không gồng cổ.' },
  { id: 'far', title: 'Bước 4 · Nhìn ra xa 20 giây (Quy tắc 20-20-20)', detail: 'Ngẩng lên nhìn ra cửa sổ hoặc vật ở xa khoảng 6 mét để mắt thư giãn hoàn toàn.' }
];
const LIGHT_EXERCISES = [
  { id: 'neck', title: 'Động tác 1 · Xoay nghiêng cổ nhẹ trái – phải', detail: 'Nghiêng đầu sang trái rồi sang phải thật chậm 5 lần để cổ và vai hết mỏi.' },
  { id: 'stretch', title: 'Động tác 2 · Vươn vai cao & hít thở sâu', detail: 'Đưa hai tay vươn cao lên trời, hít vào sâu 3 giây rồi thở ra thật thoải mái.' },
  { id: 'shake', title: 'Động tác 3 · Xoay cổ tay & lắc nhẹ tay chân', detail: 'Thả lỏng bàn tay cầm bút, xoay nhẹ cổ tay và lắc nhẹ hai tay hai chân.' },
  { id: 'march', title: 'Động tác 4 · Đi bước đều tại chỗ theo nhạc vui', detail: 'Đứng dậy khỏi ghế và bước nhẹ tại chỗ theo bản nhạc sôi động của Cà Chua.' }
];
const SECRET_CHALLENGES = [
  '🎁 Thử thách bí mật #1: Uống 3 ngụm nước mát và xếp lại bút thước thật ngay ngắn cho phiên học tiếp theo!',
  '🎁 Thử thách bí mật #2: Ra nói với bố mẹ hoặc người thân một câu khen thật dễ thương trong giờ nghỉ!',
  '🎁 Thử thách bí mật #3: Đứng dậy đi bộ quanh phòng và tìm 3 đồ vật màu xanh lá trước khi hết giờ nghỉ!',
  '🎁 Thử thách bí mật #4: Hít thở sâu 5 nhịp bên cửa sổ và mỉm cười thật tươi cùng Cà Chua!',
  '🎁 Thử thách bí mật #5: Nhún nhảy tự do theo nhạc vui của quán cà phê Cà Chua trong 30 giây!'
];

const JOURNAL_MOODS = [
  ['happy', '😄 Rất vui'],
  ['proud', '💪 Tự hào'],
  ['calm', '😌 Thoải mái'],
  ['excited', '🤩 Hào hứng'],
  ['tired', '😅 Hơi mệt chút'],
  ['tricky', '🤔 Có bài hơi khó']
];
const JOURNAL_QUICK_STARTERS = [
  'Hôm nay con thấy rất vui vì tự làm xong bài!',
  'Con đã cố gắng tập trung ngồi học hết giờ!',
  'Có một bài hơi khó nhưng con đã kiên trì làm thử!',
  'Con sẵn sàng nhận quà cùng Cà Chua rồi!'
];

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
    rules: 'Con tự xem đủ 7 nguồn giao bài, hoàn thành hết bài hôm nay và viết nhật ký thật lòng để nhận Điểm Cà Chua hoặc Quay quà may mắn từ bố mẹ.',
    deliveryNote: 'Quà nhỏ trao ngay buổi tối; quà đi chơi hoặc món đặc biệt trao vào cuối tuần.',
    parentName: '',
    childName: '',
    agreedAt: null,
    prizes: [...DEFAULT_FAMILY_PRIZES]
  };
}

function freshState() { return { tasks: [], daily: { date: todayISO(), sources: [], sourceStatus: {}, materials: [], prepBasics: [], effort: '', parentAlerts: [], journal: { mood: '', entry: '', updatedAt: null }, rewardOutcome: null, praisedMilestones: [], studyStartedAt: null, finishedAt: null }, rewards: { days: [], coins: 0, outfit: 'plain', items: [], claimed: [] }, tomatoPoints: 0, praiseCounters: { sources_complete: 0, first_task: 0, focus_25m: 0, return_on_time: 0, all_done_before_2130: 0 }, familyAgreement: defaultFamilyAgreement(), libraryRead: [], journals: [], rewardRules: '', parentNotify: { telegramToken: '', telegramChatId: '', webhookUrl: '' }, studySettings: { focusMinutes: null, breakMinutes: null, sourceLabels: {}, enabledSources: null }, musicEnabled: true, musicVolume: 70, timer: { phase: 'idle', endAt: null, breakEndedAt: null, taskId: null, remainingMs: 0, resumePhase: null, focusStartedAt: null, recallCount: 0, lastRecallAt: null, parentNotifiedAt: null } }; }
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
  base.musicVolume = Number.isFinite(Number(data.musicVolume)) ? Math.max(0, Math.min(100, Number(data.musicVolume))) : 70;
  base.libraryRead = Array.isArray(data.libraryRead) ? [...new Set(data.libraryRead.filter((id) => BOOKS.some((book) => book.id === id)))] : [];
  if (data.rewards && typeof data.rewards === 'object') base.rewards = { days: Array.isArray(data.rewards.days) ? [...new Set(data.rewards.days.filter(validDate))] : [], coins: Math.max(0, Number(data.rewards.coins) || 0), outfit: OUTFITS[data.rewards.outfit] ? data.rewards.outfit : 'plain', items: Array.isArray(data.rewards.items) ? data.rewards.items.filter((x) => x === 'crown') : [], claimed: Array.isArray(data.rewards.claimed) ? data.rewards.claimed.filter((x) => Number.isInteger(x) && x > 0) : [] };
  if (data.daily?.date === todayISO()) {
    base.daily = { ...base.daily, ...data.daily, sources: Array.isArray(data.daily.sources) ? data.daily.sources : [], sourceStatus: data.daily.sourceStatus && typeof data.daily.sourceStatus === 'object' ? data.daily.sourceStatus : {}, materials: Array.isArray(data.daily.materials) ? data.daily.materials : [], prepBasics: Array.isArray(data.daily.prepBasics) ? data.daily.prepBasics : [], parentAlerts: Array.isArray(data.daily.parentAlerts) ? data.daily.parentAlerts : [], journal: data.daily.journal && typeof data.daily.journal === 'object' ? { mood: String(data.daily.journal.mood || ''), entry: String(data.daily.journal.entry || ''), updatedAt: data.daily.journal.updatedAt || null } : { mood: '', entry: '', updatedAt: null }, rewardOutcome: data.daily.rewardOutcome && typeof data.daily.rewardOutcome === 'object' ? data.daily.rewardOutcome : null, praisedMilestones: Array.isArray(data.daily.praisedMilestones) ? data.daily.praisedMilestones : [] };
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
let currentBreakActivity = 'eye';
let eyeStepIndex = 0;
let exerciseStepIndex = 0;
let challengeIndex = 0;
let breakActivityPlaying = true;
let breakActivityTick = 0;
let stageMountedOnce = false;
let toastTimer = null;
let audioContext = null;
let musicHandle = null;
let musicMode = null;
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
  ['focused', 'Nhớ chuẩn bị bình nước và đồ dùng đủ trước khi chạy Pomodoro nha!'],
  ['laugh', 'Làm xong bài hôm nay nhớ kể chuyện ở Nhật ký để nhận thưởng nhé! 🏆'],
  ['relaxed', 'Học 25 phút xong mình cùng ghé Quán cà phê Cà Chua nghỉ 5 phút nhé! ☕']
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
  if (prop === 'mic') {
    rightProp = `
      <g transform="translate(103 60) rotate(-18)">
        <rect x="-2" y="8" width="5" height="16" rx="2.5" fill="#465750"/>
        <circle cx=".5" cy="5" r="6.5" fill="#2d443b" stroke="#f7d87d" stroke-width="2"/>
      </g>`;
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
  if (currentTab === 'summary') return { mood: 'smile', text: 'Mình đi tìm bài nhé.' };
  if (currentTab === 'priority') return { mood: 'focused', text: 'Bài nào làm trước nhỉ?' };
  if (currentTab === 'prep') return { mood: 'smile', text: 'Lấy đủ đồ chưa, bạn nhỏ ơi?' };
  if (currentTab === 'timer') {
    if (t.phase === 'focus') return { mood: 'focused', text: 'Cà Chua đang chăm chú cùng con!' };
    if (t.phase === 'break') return { mood: 'relaxed', text: 'Giờ nghỉ thư thái uống nước nhé!' };
    if (t.phase === 'ready') return { mood: 'surprised', text: 'Quay lại bàn học cùng mình nào!' };
    return { mood: 'smile', text: 'Sẵn sàng bấm Start học thôi!' };
  }
  if (currentTab === 'break') return { mood: 'relaxed', text: 'Nghỉ thư thái uống nước nhé!' };
  if (currentTab === 'journal') return { mood: 'focused', text: 'Hôm nay con thấy thế nào?' };
  if (currentTab === 'reward') return { mood: 'laugh', text: 'Chúc mừng con cố gắng hôm nay!' };
  if (currentTab === 'agreement') return { mood: 'smile', text: 'Cả nhà cùng bàn bạc nhé!' };
  if (currentTab === 'library') return { mood: 'relaxed', text: 'Đọc truyện thư giãn cùng mình nhé!' };
  if (currentTab === 'wardrobe') return { mood: 'smile', text: 'Chọn đồ mới cho Cà Chua nha!' };
  if (currentTab === 'parent') return { mood: 'smile', text: 'Cùng bố mẹ xem lại bài nhé!' };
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
  bubble.classList.toggle('is-alert', active.kind === 'alert' || active.mood === 'surprised');
  bubble.classList.toggle('is-praise', active.kind === 'praise' || active.mood === 'laugh');
  mountTomato(face, active.mood, { prop: active.mood === 'relaxed' ? 'cup' : '' });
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
    ['summary', '1', '🗂️', 'Tìm bài'],
    ['priority', '2', '🏁', 'Chặng đua'],
    ['prep', '3', '🎒', 'Chuẩn bị'],
    ['timer', '4', '🍅', 'Học bài'],
    ['break', '5', '☕', 'Giờ nghỉ'],
    ['journal', '6', '📔', 'Nhật ký'],
    ['reward', '7', '🏆', 'Nhận quà']
  ];
  const activeIdx = Math.max(0, steps.findIndex(([id]) => id === currentTab));
  wrap.innerHTML = steps.map(([id, num, ico, label], idx) => {
    const done = idx < activeIdx || (id === 'summary' && sourcesResolved()) || (id === 'prep' && prepStatus().allGlobalReady && idx <= activeIdx) || (id === 'journal' && Boolean(state.daily.journal?.entry)) || (id === 'reward' && Boolean(state.daily.rewardOutcome));
    const active = id === currentTab;
    return `<span class="hero-step-dot ${active ? 'is-active' : done ? 'is-done' : ''}" title="Bước ${num}: ${esc(label)}"><i>${done && !active ? '✓' : ico}</i><span>${esc(label)}</span></span>`;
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
function setCaptureReading(reading, label = '✨ Cà Chua AI đang đọc & tách bài...', showSkip = reading) {
  captureImagePending = reading;
  $('#captureContinue').disabled = reading;
  $('#captureContinue').textContent = reading ? label : '✨ Cà Chua AI tách bài →';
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
    '#summaryPanel .summary-intro > div > p:not(.eyebrow)',
    '#summaryNotice',
    '#priorityPanel .priority-intro h2',
    '#priorityPanel .priority-intro > p:not(.eyebrow)',
    '#priorityAlert',
    '#priorityList .priority-group-heading h3',
    '#priorityList .priority-group > p.muted',
    '#prepPanel .prep-intro h2',
    '#prepPanel .prep-intro > p:not(.eyebrow)',
    '#prepSummary',
    '#prepPanel .section-heading h3',
    '#prepPanel .section-heading .muted',
    '#prepPanel .prep-daily-title',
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
    '#profilePickerOverlay .profile-picker-head p.muted'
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
  ['taskDialog', 'bookDialog', 'sourceDetailDialog', 'captureDialog', 'reviewDialog', 'taskRewardDialog', 'evidenceDialog', 'profileFormDialog', 'switchConfirmDialog', 'deleteProfileDialog'].forEach((id) => {
    const dlg = $(`#${id}`);
    if (dlg?.open) dlg.close();
  });
}
function stopFocusMusicImmediate() {
  if (musicHandle) {
    clearInterval(musicHandle);
    musicHandle = null;
  }
  musicMode = null;
}
function resetTransientSessionState() {
  captureAbortController?.abort();
  captureAbortController = null;
  try { captureRecognition?.stop(); } catch { /* Bỏ qua lỗi dừng micro. */ }
  captureRecognition = null;
  setCaptureReading(false);
  clearTimeout(companionTimer);
  companionOverride = null;
  editingId = null;
  currentSourceGroupId = null;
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
    $('#switchConfirmText').textContent = `Đồng hồ ${phaseLabel} của ${oldName} vẫn còn ${leftText}. Porodomo sẽ tạm dừng và lưu lại thời gian của ${oldName} trước khi chuyển sang ${target.name} nhé?`;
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
    $('#profileFormHint').textContent = 'Porodomo đã giữ nguyên toàn bộ bài tập, sao, xu và nhật ký cũ vào hồ sơ “Bé 1”. Con tên là gì để đổi tên nhé? (Bản sao lưu cũ vẫn được giữ an toàn.)';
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
  if (state.daily.date !== todayISO()) { state.daily = { date: todayISO(), sources: [], sourceStatus: {}, materials: [], prepBasics: [], effort: '', parentAlerts: [], journal: { mood: '', entry: '', updatedAt: null }, rewardOutcome: null, praisedMilestones: [], studyStartedAt: null, finishedAt: null }; persist(); return true; }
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
  return `<article class="task ${task.done ? 'is-done' : ''} ${locked ? 'is-locked' : ''}"><input class="task-checkbox" type="checkbox" data-action="toggle" data-id="${esc(task.id)}" aria-label="${task.done ? 'Chuyển về chưa xong' : locked ? 'Đang khóa — cần xong bài bắt buộc trước' : 'Đánh dấu đã xong'}: ${esc(task.title)}" ${task.done ? 'checked' : ''} ${locked ? 'disabled' : ''}><div class="task-main"><p class="task-title">${locked ? '🔒 ' : ''}${esc(task.title)}</p><div class="task-meta">${metaParts.map((x) => `<span>${esc(x)}</span>`).join('<span class="meta-dot" aria-hidden="true">·</span>')}</div><div class="task-badges">${taskBadges(task)}</div>${task.materials ? `<p class="task-note">🎒 Đồ cần: ${esc(task.materials)}</p>` : ''}${task.note ? `<p class="task-note">${esc(task.note)}</p>` : ''}${task.done && task.studyAdvice ? `<p class="task-advice task-advice-inline">${esc(task.studyAdvice)}</p>` : ''}${href}</div><div class="task-actions">${task.done ? (!task.rewardChoice ? `<button class="button button-primary button-small" type="button" data-action="reward" data-id="${esc(task.id)}">🎁 Nhận sao</button>` : '') : `<button class="button ${canStart && !locked ? 'button-primary' : 'button-quiet'} button-small" type="button" data-action="focus" data-id="${esc(task.id)}" ${locked ? 'disabled title="Hoàn thành hết bài bắt buộc hôm nay để mở khóa"' : ''}>${locked ? '🔒 Chờ mở' : canStart ? '▶ Học ngay!' : '🎒 Chuẩn bị'}</button>`}<div class="task-sub-actions">${task.evidenceText || taskImage(task) ? `<button class="button button-text button-small" type="button" data-action="evidence" data-id="${esc(task.id)}" title="Xem đề gốc">👁 Xem</button>` : ''}<button class="button button-text button-small" type="button" data-action="edit" data-id="${esc(task.id)}" title="Sửa bài">✏️ Sửa</button><button class="button button-text button-small" type="button" data-action="delete" data-id="${esc(task.id)}" title="Xóa bài">🗑</button></div></div></article>`;
}
function subjectDailyMaterials(subject) {
  const name = String(subject || '').trim();
  const found = SUBJECT_DAILY_MATERIALS.find((entry) => entry.match.test(name));
  const list = found ? found.items : DEFAULT_DAILY_MATERIALS;
  return list.map((item) => ({ key: item.toLocaleLowerCase('vi'), name: item }));
}
function subjectPrepMaterials(subject, tasks = []) {
  const unique = new Map();
  subjectDailyMaterials(subject).forEach(({ key, name }) => { if (!unique.has(key)) unique.set(key, name); });
  tasks.forEach((task) => {
    taskMaterialItems(task).forEach(({ key, name }) => { if (!unique.has(key)) unique.set(key, name); });
  });
  return [...unique].map(([key, name]) => ({ key, name }));
}
function taskMaterialItems(task) {
  return String(task.materials || '').split(/[,;\n]/).map((name) => name.trim()).filter(Boolean).map((name) => ({ key: name.toLocaleLowerCase('vi'), name }));
}
function materialItems() {
  const unique = new Map();
  state.tasks.filter(isTodayTask).forEach((task) => {
    const subject = studySubject(task) || 'Chưa ghi môn';
    subjectDailyMaterials(subject).forEach(({ key, name }) => { if (!unique.has(key)) unique.set(key, name); });
    taskMaterialItems(task).forEach(({ key, name }) => { if (!unique.has(key)) unique.set(key, name); });
  });
  return [...unique].map(([key, name]) => ({ key, name }));
}
function isAllowedMaterialKey(key) {
  if (materialItems().some((item) => item.key === key)) return true;
  const presets = [...SUBJECT_DAILY_MATERIALS.flatMap((entry) => entry.items), ...DEFAULT_DAILY_MATERIALS];
  return presets.some((item) => item.toLocaleLowerCase('vi') === key);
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
function renderSummary() {
  const groups = activeSourceGroups();
  const resolved = groups.filter(sourceResolved).length;
  const tonight = state.tasks.filter(isTodayTask);
  const open = tonight.filter((task) => !task.done);
  const missing = groups.length - resolved;
  const dots = groups.map((group) => `<i class="summary-dot ${sourceResolved(group) ? 'done' : ''}" title="${esc(groupDisplayTitle(group))}"></i>`).join('');
  $('#summaryStats').innerHTML = `<div class="stat ${missing ? 'stat-warn' : 'stat-good'}"><span class="stat-value">${resolved}/${groups.length}</span><span class="stat-label">ô đã kiểm tra</span><div class="summary-dots" aria-hidden="true">${dots}</div></div><div class="stat"><span class="stat-value">${tonight.length}</span><span class="stat-label">bài hôm nay</span></div><div class="stat ${open.length ? 'stat-warn' : 'stat-good'}"><span class="stat-value">${open.length}</span><span class="stat-label">bài cần làm</span></div>`;
  const notice = $('#summaryNotice');
  const unrecorded = groups.filter((group) => sourceStatus(group.id) === 'has' && !sourceHasTask(group));
  notice.textContent = unrecorded.length ? `📝 Chạm “Nhập bài” cho ${unrecorded.map((group) => groupDisplayTitle(group)).join(', ')} nhé!` : missing ? `👉 Còn ${missing} ô màu xám chưa xem. Chạm từng ô để kiểm tra nhé!` : `🎉 Đã xem đủ ${groups.length} ô! Bấm nút xanh bên dưới để vào Chặng đua nào!`;
  notice.classList.toggle('summary-notice-good', missing === 0);
  const labelFor = (group) => {
    const status = sourceStatus(group.id);
    if (status === 'has') return sourceHasTask(group) ? '✅ Có bài · Đã ghi' : '📝 Có bài · Chạm ghi';
    if (status === 'none') return '😌 Không có bài';
    if (status === 'off') return '🌴 Hôm nay nghỉ';
    if (status === 'seen') return '✅ Đã xem';
    return '❓ Chạm để xem';
  };
  const tile = (group) => `<div class="source-tile ${sourceResolved(group) ? 'source-tile-done' : ''}"><button class="source-tile-main" type="button" data-open-source-group="${group.id}"><div class="source-tile-top"><span class="source-tile-icon ${group.iconClass}" aria-hidden="true">${group.icon}</span><span class="source-tile-state">${labelFor(group)}</span></div><strong>${esc(groupDisplayTitle(group))}</strong></button><button class="source-tile-add" type="button" data-capture-source="${group.addSource}">＋ Nhập bài</button></div>`;
  const classGroups = groups.filter((group) => group.section === 'class');
  const extraGroups = groups.filter((group) => group.section === 'extra');
  $('#summarySources').innerHTML = `${classGroups.length ? `<section class="source-section"><div class="source-section-heading"><h3>🏫 Ở trên lớp</h3><span class="count-pill">${classGroups.length} ô</span></div><div class="source-section-grid">${classGroups.map(tile).join('')}</div></section>` : ''}${extraGroups.length ? `<section class="source-section"><div class="source-section-heading"><h3>📚 Lớp học thêm</h3><span class="count-pill">${extraGroups.length} ô</span></div><div class="source-section-grid">${extraGroups.map(tile).join('')}</div></section>` : ''}`;
  const nextBtn = $('#summaryNext');
  nextBtn.disabled = false;
  nextBtn.classList.toggle('button-locked', missing > 0);
  nextBtn.setAttribute('aria-disabled', String(missing > 0));
  ['priority', 'prep', 'timer'].forEach((tab) => { const button = $(`.tab[data-tab="${tab}"]`); button.disabled = false; button.classList.toggle('tab-locked', missing > 0); button.setAttribute('aria-disabled', String(missing > 0)); });
  if ($('#sourceDetailDialog').open) renderSourceDetail();
}
function renderSourceDetail() {
  const group = SOURCE_GROUPS.find((item) => item.id === currentSourceGroupId);
  if (!group) return;
  setTextPreserveTts($('#sourceDetailTitle'), groupDisplayTitle(group));
  $('#sourceDetailIcon').textContent = group.icon;
  $('#sourceDetailIcon').className = `source-tile-icon ${group.iconClass}`;
  const status = sourceStatus(group.id);
  const options = [['has', '📝', 'Có bài tập'], ['none', '😌', 'Không có bài'], ...(group.section === 'extra' ? [['off', '🌴', 'Hôm nay nghỉ']] : [])];
  $('#sourceDetailChecks').innerHTML = options.map(([value, ico, label]) => `<label class="source-status-choice ${status === value ? 'selected' : ''}"><input type="radio" name="sourceStatus" value="${value}" data-status-source="${group.id}" data-was-checked="${status === value ? 'true' : 'false'}" ${status === value ? 'checked' : ''}><span class="choice-ico" aria-hidden="true">${ico}</span><strong>${label}</strong></label>`).join('');
  setTextPreserveTts($('#sourceDetailHint'), status === 'has' && !sourceHasTask(group) ? '📝 Có bài rồi! Bấm “+ Nhập bài” để ghi lại nhé.' : status === 'none' ? '😌 Đã ghi nhớ: hôm nay không có bài ở đây.' : status === 'off' ? '🌴 Hôm nay lớp này nghỉ!' : status === 'seen' ? '✅ Đã xem nơi này.' : '👉 Chạm 1 trong các ô ở trên nhé.');
  const tasks = sortTasks(state.tasks.filter((task) => group.sources.includes(task.source) && (!task.done || completedDay(task) === todayISO())));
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
  $('#captureTitle').textContent = source ? (group ? groupDisplayTitle(group) : sourceName(resolvedSource)) : 'Ghi bài mới với AI';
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
      $('#captureImageStatus').textContent = `✓ Đã có ${total} ảnh${limitNote}${errNote}. Bấm “✨ Cà Chua AI tách bài →” để AI đọc hết các ảnh nhé!`;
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
    recognition.onresult = (event) => { const spoken = event.results?.[0]?.[0]?.transcript?.trim(); if (spoken) { $('#captureText').value = [$('#captureText').value.trim(), spoken].filter(Boolean).join('\n'); $('#captureSpeechStatus').textContent = 'Cà chua đã nghe và ghi lại. Con đọc xem có đúng không nhé.'; } };
    recognition.onerror = () => { $('#captureSpeechStatus').textContent = 'Micro chưa nghe được. Con có thể thử lại hoặc tự gõ.'; };
    recognition.onend = () => { captureRecognition = null; setCaptureMicState(false); };
    recognition.start();
    setCaptureMicState(true);
    $('#captureSpeechStatus').textContent = 'Micro đang nghe. Con nói bài tập, rồi bấm dừng.';
  } catch { captureRecognition = null; setCaptureMicState(false); $('#captureSpeechStatus').textContent = 'Chưa bật được micro. Con thử cho phép dùng micro trên máy nhé.'; }
}
async function continueCapturedTask(skipAi = false) {
  if (!captureDraft) return;
  if (captureImagePending && !skipAi) { $('#captureError').textContent = 'Cà Chua AI đang đọc bài. Con đợi một chút nhé.'; return; }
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
  setCaptureReading(true, '✨ Cà Chua AI đang đọc & tách bài...', true);
  $('#captureSpeechStatus').textContent = '✨ Cà Chua AI đang phân tích bảng/ảnh bài tập cho con...';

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
      throw new Error(payload?.error || `Chưa tách được bài bằng AI (mã ${response.status}${plainHint ? `: ${plainHint}` : ''}).`);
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
    const errText = `⚠️ ${error.message || 'Chưa gọi được AI.'} Con có thể thử lại hoặc bấm “Tự tách dòng thủ công →”.`;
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
function renumberReviewRows() { $$('#reviewList .review-row-head strong').forEach((label, index) => { label.textContent = `Bài ${index + 1}`; }); }
function openReviewDialog(draft) {
  reviewDraft = draft;
  $('#reviewTitle').textContent = `Bài tập từ ${sourceName(draft.source)}`;
  const aiList = Array.isArray(draft.aiTasks) ? draft.aiTasks : null;
  const fallbackCandidates = aiList ? [] : extractTaskCandidates(draft.text);
  const items = aiList ? aiList : fallbackCandidates.map((title) => ({ title, due: todayISO() }));
  $('#reviewHint').textContent = aiList
    ? (aiList.length
      ? `✨ Cà Chua AI đã tách được ${aiList.length} bài (tự nhận diện môn và mức độ). Con kiểm tra lại trước khi lưu nhé!`
      : '✨ Cà Chua AI chưa thấy bài tập nào trong nội dung này. Con có thể tự bấm “＋ Thêm bài” bên dưới.')
    : (fallbackCandidates.length
      ? 'Cà chua tách theo dòng dưới đây. Con sửa chữ, chọn môn và bỏ dòng không phải bài nhé.'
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
  } else {
    setTab('summary');
    if (matchedGroup) openSourceDetail(matchedGroup.id);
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
function renderPriority() {
  const open = state.tasks.filter((task) => !task.done);
  const requiredTonight = sortTasks(open.filter((task) => task.required !== false && isTodayTask(task)));
  const optional = sortTasks(open.filter((task) => task.required === false));
  const requiredLater = sortTasks(open.filter((task) => task.required !== false && !isTodayTask(task)));
  const doneToday = sortTasks(state.tasks.filter((task) => task.done && isTodayTask(task)));
  const todayPlanTasks = sortTasks(state.tasks.filter(isTodayTask));
  const totalCount = todayPlanTasks.length;
  const doneCount = todayPlanTasks.filter((task) => task.done).length;
  const remainingCount = totalCount - doneCount;
  const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;
  const isFinished = totalCount > 0 && remainingCount === 0;
  const isAlmostDone = totalCount > 0 && remainingCount > 0 && (remainingCount === 1 || pct >= 80);
  const paceLabel = !totalCount
    ? 'Chưa có bài trong chặng đua'
    : isFinished
      ? '🏆 ĐÃ VỀ ĐÍCH! (100%)'
      : isAlmostDone
        ? `⚡ SẮP XONG RỒI! Còn ${remainingCount} bài`
        : pct >= 50
          ? `🔥 Qua nửa chặng · Còn ${remainingCount} bài`
          : doneCount > 0
            ? `🏃 Đang tăng tốc · Còn ${remainingCount} bài`
            : '🚦 Xuất phát chặng đua';
  const paceDetail = !totalCount
    ? 'Con kiểm tra 7 nguồn ở Bước 1 để nạp bài vào chặng đua hôm nay nhé.'
    : isFinished
      ? `Tuyệt vời! Con đã đánh dấu xong toàn bộ ${doneCount}/${totalCount} bài hôm nay.`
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
        <h3>🏁 Đường đua về đích</h3>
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
      <div class="race-metric"><strong>${isFinished ? '🏆 Về đích!' : isAlmostDone ? '⚡ Sắp xong!' : totalCount ? '🏃 Đang chạy' : '—'}</strong><span>Trạng thái</span></div>
    </div>
    ${subjectsHTML}
    ${isFinished ? '<div class="race-actions"><button id="openJournalFromRace" class="button button-primary button-small" type="button">🎤 Xong hết bài rồi! Vào Nhật ký ngay →</button></div>' : ''}`;

  const locked = requiredTonight.length > 0;
  const recommendation = requiredTonight[0] || optional[0] || requiredLater[0];
  $('#priorityAlert').innerHTML = recommendation
    ? (locked
      ? `<strong>🍅 Làm bài này trước nhé: ${esc(recommendation.title)}</strong><span>${esc(priorityReason(recommendation))} · Xong nhóm Bắt buộc sẽ mở khóa bài tiếp theo!</span>`
      : `<strong>🔓 Tuyệt quá! Làm tiếp: ${esc(recommendation.title)}</strong><span>${esc(priorityReason(recommendation))}</span>`)
    : '<strong>🏆 Chặng đua hôm nay đã hoàn tất!</strong><span>Bấm “+ Ghi bài” nếu có thêm bài mới nhé.</span>';
  let number = 0;
  const groupHTML = (title, subtitle, tasks, className, groupLocked = false, emptyText = 'Chưa có bài trong nhóm này.') => {
    const statusPill = groupLocked && tasks.length
      ? '<span class="count-pill lock-pill">🔒 Chờ mở</span>'
      : !groupLocked && tasks.length && className !== 'priority-required'
        ? '<span class="count-pill unlock-pill">🔓 Đã mở</span>'
        : '';
    return `<section class="priority-group ${className} ${groupLocked ? 'priority-locked' : ''}"><div class="priority-group-heading"><h3>${title}</h3><div class="priority-group-pills">${statusPill}<span class="count-pill">${tasks.length} bài</span></div></div><p class="muted">${subtitle}</p>${tasks.length ? tasks.map((task) => `<div class="priority-item"><span class="priority-number" aria-label="Thứ tự ${++number}">${groupLocked ? '🔒' : number}</span><div class="priority-item-main"><p class="priority-reason">${esc(priorityReason(task))}</p>${taskHTML(task)}</div></div>`).join('') : `<p class="priority-empty">${emptyText}</p>`}</section>`;
  };
  const requiredEmptyText = doneToday.some((task) => task.required !== false)
    ? '✓ Tuyệt vời! Con đã xong hết bài bắt buộc hôm nay!'
    : 'Không có bài bắt buộc nào hôm nay.';
  $('#priorityList').innerHTML =
    groupHTML('🔥 1. Làm ngay hôm nay (Bắt buộc)', 'Chạm nút ▶ Học ngay! hoặc tích ✓ khi xong bài.', requiredTonight, 'priority-required', false, requiredEmptyText) +
    groupHTML('⭐ 2. Làm thêm nếu thích (Khuyến khích)', locked ? '🔒 Tự động mở khi xong hết bài Bắt buộc.' : '🔓 Đã mở khóa!', optional, 'priority-optional', locked) +
    groupHTML('📅 3. Bài sắp đến hạn', locked ? '🔒 Chưa làm hôm nay vẫn ở đây kèm số ngày còn lại.' : '🔓 Đã mở — Tự lên Bắt buộc khi còn 1 ngày!', requiredLater, 'priority-upcoming', locked) +
    (doneToday.length ? `<section class="priority-group priority-done"><div class="priority-group-heading"><h3>✅ Đã xong hôm nay</h3><span class="count-pill">${doneToday.length} bài</span></div><p class="muted">Các bài con đã hoàn thành hôm nay:</p><div class="task-list">${doneToday.map(taskHTML).join('')}</div></section>` : '');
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
  const little = isLittleKidMode();
  const { open, groups, special, basics, upcomingTask, upcomingSubject, requiredSubjectEntries, basicReady, specialReady, remaining, allReady } = prepStatus();
  const subjectChoices = [...new Set([...groups.keys(), ...PREP_COMMON_SUBJECTS])];
  if (currentPrepSubject !== 'all' && !subjectChoices.includes(currentPrepSubject)) currentPrepSubject = 'all';
  const nextTask = upcomingTask || open.find((task) => !isTaskLocked(task));
  const summaryEl = $('#prepSummary');
  summaryEl.classList.toggle('prep-summary-ready', allReady);
  summaryEl.innerHTML = allReady
    ? `<strong>🎉 Sẵn sàng rồi! Nút Bắt đầu học đã mở!</strong><span>${basicReady}/${basics.length} việc cá nhân${special.size ? ` · ${specialReady}/${special.size} đồ môn ${esc(upcomingSubject || 'học')}` : ''}.</span>${nextTask ? `<button class="button button-primary prep-start-btn" type="button" data-action="focus" data-id="${esc(nextTask.id)}">▶ Start · Bắt đầu học bài (${esc(nextTask.title)})</button>` : '<button class="button button-primary prep-start-btn" type="button" id="prepStartTimer">▶ Start · Bắt đầu học bài</button>'}`
    : `<strong>⏳ Còn ${remaining} thẻ hình cần chạm để bật nút Start!</strong><span>${little && upcomingSubject ? `Chế độ Bé nhỏ: chỉ cần ${basics.length} việc cá nhân + đồ môn sắp học (${esc(upcomingSubject)}) thôi nhé!` : 'Tích đủ từng hình bên dưới rồi vào học ngay nhé.'}</span>`;
  const basicHeading = $('#prepPanel .section-heading h3');
  if (basicHeading) basicHeading.textContent = `✨ ${basics.length} việc cần làm trước khi ngồi bàn`;
  $('#prepBasicCount').textContent = `${basicReady}/${basics.length}`;
  $('#prepBasicList').innerHTML = basics.map(([id, ico, label, hint]) => {
    const checked = state.daily.prepBasics.includes(id);
    return `<label class="prep-visual-card ${checked ? 'checked' : ''}"><input type="checkbox" data-prep-basic="${id}" ${checked ? 'checked' : ''}><span class="prep-visual-ico" aria-hidden="true">${ico}</span><strong class="prep-visual-title">${esc(label)}</strong><small class="prep-visual-hint">${esc(hint)}</small><span class="prep-visual-tick" aria-hidden="true">${checked ? '✓' : ''}</span></label>`;
  }).join('');
  $('#prepPanel .prep-filter-card')?.classList.toggle('hidden', little);
  $('#prepSubjectFilters').innerHTML = `<button class="prep-subject-chip ${currentPrepSubject === 'all' ? 'active' : ''}" type="button" data-prep-subject="all">📚 Tất cả (${groups.size})</button>` +
    subjectChoices.map((subject) => `<button class="prep-subject-chip ${currentPrepSubject === subject ? 'active' : ''}" type="button" data-prep-subject="${esc(subject)}">${subjectIcon(subject)} ${esc(subject)}${groups.has(subject) ? ` (${groups.get(subject).length})` : ''}</button>`).join('');
  const displaySubjects = little
    ? requiredSubjectEntries
    : (currentPrepSubject === 'all' ? [...groups.entries()] : [[currentPrepSubject, groups.get(currentPrepSubject) || []]]);
  $('#prepSubjects').innerHTML = displaySubjects.length ? displaySubjects.map(([subject, tasks]) => {
    const prepItems = subjectPrepMaterials(subject, tasks);
    const readyCount = prepItems.filter(({ key }) => state.daily.materials.includes(key)).length;
    return `<section class="card prep-subject-card"><div class="section-heading"><div><p class="eyebrow">${little ? 'MÔN SẮP HỌC' : 'MÔN HỌC'}</p><h3>${subjectIcon(subject)} ${esc(subject)}</h3></div><span class="count-pill">${readyCount}/${prepItems.length} món</span></div><div class="prep-daily-box"><p class="prep-daily-title">Chạm vào món đồ con đã đặt lên bàn:</p><div class="prep-visual-grid">${prepItems.map(({ key, name }) => {
      const checked = state.daily.materials.includes(key);
      return `<label class="prep-visual-card ${checked ? 'checked' : ''}"><input type="checkbox" data-material="${esc(key)}" ${checked ? 'checked' : ''}><span class="prep-visual-ico" aria-hidden="true">${materialIcon(name)}</span><strong class="prep-visual-title">${esc(name)}</strong><span class="prep-visual-tick" aria-hidden="true">${checked ? '✓' : ''}</span></label>`;
    }).join('')}</div></div>${tasks.length ? tasks.map((task) => { const locked = isTaskLocked(task); return `<div class="prep-task"><div class="prep-task-heading"><strong>${locked ? '🔒 ' : ''}${esc(task.title)}</strong><span>${task.due ? dateLabel(task.due) : 'Chưa rõ hạn'}</span></div>${locked ? '<button class="button button-quiet button-small" type="button" disabled>🔒 Chờ xong bài bắt buộc</button>' : allReady ? `<button class="button button-primary button-small" type="button" data-action="focus" data-id="${esc(task.id)}">▶ Bắt đầu học bài này!</button>` : '<p class="small-note prep-wait-note">⏳ Tích đủ các thẻ hình ở trên để hiện nút Bắt đầu học.</p>'}</div>`; }).join('') : `<p class="muted">Chưa có bài môn ${esc(subject)} hôm nay, nhưng con có thể chuẩn bị sẵn đồ ở trên nhé.</p>`}</section>`;
  }).join('') : `<section class="card"><p class="muted">${little ? 'Hiện chưa có bài hôm nay — con chỉ cần tích 4 việc cá nhân ở trên là bật nút Start được nhé!' : 'Chạm vào môn học ở trên (ví dụ: 🧮 Toán) để xem sách vở cần lấy nhé!'}</p></section>`;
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
  else $('#finishMessage').textContent = 'Khi bắt đầu đồng hồ học, Porodomo sẽ tính 90 phút.';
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
  mountTomato($('#journalHeroTomato'), allDone ? 'celebrate' : 'interview', { prop: 'mic' });
  mountTomato($('#journalReporterAvatar'), 'interview', { prop: 'mic' });
  gate.classList.toggle('prep-summary-ready', allDone);
  gate.innerHTML = allDone
    ? `<strong>🎉 Tuyệt vời! Con đã xong hết ${doneCount}/${totalCount} bài hôm nay!</strong><span>Kể Cà Chua nghe cảm xúc của con để nhận quà nhé!</span>`
    : totalCount > 0
      ? `<strong>⏳ Còn ${remaining} bài chưa xong (${doneCount}/${totalCount})</strong><span>Con vẫn có thể bấm chọn mặt cảm xúc bên dưới bất cứ lúc nào!</span>`
      : '<strong>📝 Hôm nay chưa có bài nào.</strong><span>Con vẫn có thể chọn mặt cảm xúc kể chuyện cùng Cà Chua nhé!</span>';
  const currentJournal = state.daily.journal || { mood: '', entry: '', updatedAt: null };
  $('#journalMoodList').innerHTML = JOURNAL_MOODS.map(([id, label]) => {
    const [emoji, ...rest] = label.split(' ');
    return `<button class="journal-mood-chip ${currentJournal.mood === id ? 'active' : ''}" type="button" data-journal-mood="${id}" aria-pressed="${currentJournal.mood === id}"><span class="mood-emoji" aria-hidden="true">${esc(emoji)}</span><span class="mood-text">${esc(rest.join(' '))}</span></button>`;
  }).join('');
  const quickEl = $('#journalQuickReplies');
  if (quickEl) {
    quickEl.innerHTML = JOURNAL_QUICK_STARTERS.map((line) => `<button class="journal-quick-chip" type="button" data-quick-journal="${esc(line)}">＋ ${esc(line)}</button>`).join('');
  }
  const input = $('#journalInput');
  if (document.activeElement !== input) input.value = currentJournal.entry || '';
  $('#journalCharCount').textContent = `${input.value.length}/1000 chữ`;
  const replyBox = $('#journalTomatoReply');
  if (currentJournal.entry) {
    const moodLabel = JOURNAL_MOODS.find(([id]) => id === currentJournal.mood)?.[1] || '🍅 Cà Chua lắng nghe';
    replyBox.classList.remove('hidden');
    replyBox.innerHTML = `🍅 Phóng viên Cà Chua ghi nhận (${esc(moodLabel)}): “Cảm ơn con đã chia sẻ thật lòng về ngày hôm nay! Cà Chua rất vui được đồng hành cùng con${allDone ? ' và chúc mừng con đã hoàn thành 100% bài tập hôm nay!' : '.'}”`;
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
    : '<p class="muted">Chưa có trang nhật ký nào được lưu. Con hãy trả lời câu hỏi phỏng vấn của Cà Chua ở trên nhé!</p>';
}
function saveJournal() {
  const entry = $('#journalInput').value.trim().slice(0, 1000);
  if (!entry) {
    toast('Con nhấn vào khung nhật ký và gõ vài dòng cho Cà Chua trước nhé!');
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
  toast('🏆 Cà Chua đã lưu nhật ký và mời con đến màn hình Khen thưởng!');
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
function render() { ensureToday(); renderHeaderProfile(); renderTodayStars(); renderHeroTomato(); renderStats(); renderSources(); renderMaterials(); renderTasks(); renderSummary(); renderPriority(); renderPrep(); renderParent(); renderRewards(); renderLibrary(); renderGmailStatus(); renderTimer(); renderBreakScreen(); renderJournal(); renderRewardScreen(); renderAgreementScreen(); renderCompanion(); syncLittleKidVoiceButtons(); if (!$('#profilePickerOverlay')?.classList.contains('hidden')) renderProfilePicker(); }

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
  const todayTasks = state.tasks.filter(isTodayTask);
  if (todayTasks.length > 0 && todayTasks.every((t) => t.done)) {
    setTab('journal');
    toast('🎉 Con đã xong tất cả bài hôm nay! Cà Chua mời con trả lời phỏng vấn Nhật ký nhé!', { mood: 'laugh', kind: 'praise' });
    return;
  }
  toast(choice === 'app' ? 'Cà chua tặng con 1 ngôi sao! ⭐' : 'Đã ghi lời nhắn cho mẹ ở “Mẹ xem nhanh”. 💌', { mood: 'laugh', kind: 'praise' });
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
    if (task.done && state.timer.taskId === id) {
      const nextTask = nextRaceTask(id);
      if (!['break', 'ready'].includes(state.timer.phase)) {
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
        if (task.done && !task.rewardChoice && !$('#taskRewardDialog').open) openTaskReward(task);
      }, 1150);
    } else {
      toast('Đã chuyển bài về “Chưa xong”.');
    }
  }
  if (action === 'reward') openTaskReward(task);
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
    if (!sourcesResolved()) { setTab('summary'); toast(`Con xem đủ ${activeSourceGroups().length} nơi giao bài ở bước 1 trước nhé.`, { mood: 'surprised' }); return; }
    if (isTaskLocked(task)) { toast('Con làm xong hết bài bắt buộc hôm nay trước để mở khóa bài này nhé! 🔒', { mood: 'surprised' }); return; }
    const prep = prepStatus();
    if (!prep.allGlobalReady) { setTab('prep'); toast(`Còn ${prep.globalRemaining} mục chuẩn bị chưa tích đủ. Con tích hết để hiện nút Start nhé!`, { mood: 'surprised' }); return; }
    settleFocusTime();
    timerPostCompleteSuggestion = null;
    startStudyClock(); state.timer = { phase: 'focus', endAt: Date.now() + activeFocusMs(), breakEndedAt: null, taskId: id, remainingMs: 0, resumePhase: null, focusStartedAt: Date.now() }; unlockAudio(); persist(); setTab('timer'); renderRewards(); renderTimer(); renderCompanion(); $('#timerTitle').scrollIntoView({ behavior: 'smooth', block: 'center' }); toast(`Bắt đầu học: ${task.title}`, { mood: 'focused' });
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
function setTab(tab) {
  if (['priority', 'prep', 'timer'].includes(tab) && !sourcesResolved() && !(tab === 'timer' && state.timer.phase !== 'idle')) { toast(`Ồ! Mình xem đủ ${activeSourceGroups().length} nơi giao bài ở Bước 1 trước nhé!`, { mood: 'surprised' }); return; }
  currentTab = tab;
  $$('.tab[data-tab]').forEach((button) => { const active = button.dataset.tab === tab; button.classList.toggle('active', active); if (active) button.setAttribute('aria-current', 'page'); else button.removeAttribute('aria-current'); });
  $('#todayPanel').classList.add('hidden');
  $('#summaryPanel').classList.toggle('hidden', tab !== 'summary');
  $('#priorityPanel').classList.toggle('hidden', tab !== 'priority');
  $('#prepPanel').classList.toggle('hidden', tab !== 'prep');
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
  const inMore = ['agreement', 'upcoming', 'library', 'wardrobe', 'parent'].includes(tab);
  $('#moreButton')?.classList.toggle('active', inMore);
  $('#headerMenuBtn')?.classList.toggle('active', inMore);
  renderCompanion();
  renderHeroStepDots();
  if (window.scrollTo) window.scrollTo({ top: 0, behavior: 'auto' });
}

function unlockAudio() { try { audioContext ||= new (window.AudioContext || window.webkitAudioContext)(); audioContext.resume?.(); } catch { /* Âm thanh là tùy chọn. */ } }
function playFocusNote() {
  if (!audioContext || state.musicVolume <= 0) return;
  try {
    const melody = [261.63, 329.63, 392.00, 493.88, 440.00, 392.00, 329.63, 293.66];
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = melody[musicStep++ % melody.length];
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.16 * state.musicVolume / 100, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.68);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.7);
  } catch { /* Trình duyệt vẫn có thể hiện hình khi không phát được nhạc. */ }
}
function playBreakNote() {
  if (!audioContext || state.musicVolume <= 0) return;
  try {
    const melody = [523.25, 659.25, 783.99, 659.25, 880.00, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 1046.50, 880.00, 783.99, 659.25, 587.33];
    const step = musicStep++;
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = 'triangle';
    oscillator.frequency.value = melody[step % melody.length];
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.24 * state.musicVolume / 100, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.23);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.24);
    if (step % 4 === 0) {
      const bass = audioContext.createOscillator();
      const bassGain = audioContext.createGain();
      bass.type = 'sine';
      bass.frequency.value = step % 8 === 0 ? 261.63 : 196.00;
      bassGain.gain.setValueAtTime(0.0001, now);
      bassGain.gain.exponentialRampToValueAtTime(0.14 * state.musicVolume / 100, now + 0.02);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      bass.connect(bassGain).connect(audioContext.destination);
      bass.start(now);
      bass.stop(now + 0.23);
    }
  } catch { /* Trình duyệt vẫn có thể hiện hình khi không phát được nhạc. */ }
}
function warningChime() {
  try {
    if (!audioContext) return;
    [587.33, 880.00].forEach((freq, index) => {
      const start = audioContext.currentTime + index * 0.16;
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.16, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.29);
    });
  } catch { /* Vẫn có tín hiệu hình ảnh trên màn hình. */ }
}
function syncFocusMusic() {
  const targetMode = state.musicEnabled && state.musicVolume > 0 && audioContext && ['focus', 'break'].includes(state.timer.phase)
    ? state.timer.phase
    : null;
  if (musicHandle && musicMode !== targetMode) {
    clearInterval(musicHandle);
    musicHandle = null;
    musicMode = null;
  }
  if (targetMode && !musicHandle) {
    musicMode = targetMode;
    musicStep = 0;
    if (targetMode === 'break') {
      playBreakNote();
      musicHandle = setInterval(playBreakNote, 280);
    } else {
      playFocusNote();
      musicHandle = setInterval(playFocusNote, 760);
    }
  }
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
  if (state.timer.phase === 'break') {
    [40, 260, 480, 700].forEach((delay) => setTimeout(playBreakNote, delay));
  } else {
    [50, 460, 870].forEach((delay) => setTimeout(playFocusNote, delay));
  }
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
    synth.speak(message);
  } catch { /* Trình duyệt không hỗ trợ đọc tiếng nói. */ }
}
function parentAlertChime() {
  try {
    if (!audioContext) return;
    [784, 659, 784, 988].forEach((freq, index) => {
      const start = audioContext.currentTime + index * 0.17;
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'triangle';
      oscillator.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.22, start + 0.03);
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
  return `🍅 Porodomo báo bố mẹ: Lúc ${timeLabel}, Cà Chua đã gọi 3 lần sau giờ nghỉ ${activeBreakMinutes()} phút nhưng ${childLabel} chưa bấm quay lại bàn học${task ? ` (bài: ${task.title})` : ''}. Bố mẹ nhắc ${childLabel} quay lại bàn học nhé!`;
}
async function sendParentExternalAlert(message) {
  const cfg = state.parentNotify || {};
  const channels = ['Ghi vào Mẹ xem nhanh'];
  if ('Notification' in window && Notification.permission === 'granted') {
    try { new Notification('Porodomo — Báo bố mẹ', { body: message }); channels.push('Thông báo trình duyệt'); } catch { /* Không gửi được thông báo đẩy. */ }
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
        body: JSON.stringify({ text: message, content: message, app: 'Porodomo', time: new Date().toISOString() })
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
function processRecall(sound = false) {
  const timer = state.timer;
  const now = Date.now();
  if (timer.phase === 'break' && timer.endAt) {
    const remaining = Math.max(0, timer.endAt - now);
    if (remaining > 0 && remaining <= RECALL_BEFORE_BREAK_END_MS && (timer.recallCount || 0) < 1) {
      timer.recallCount = 1;
      timer.lastRecallAt = now;
      if (sound) {
        warningChime();
        speakReminder('Cà Chua gọi lần một: Sắp hết giờ nghỉ rồi, con quay lại bàn học nhé!');
        toast('🍅 Lần gọi 1/3: Sắp hết giờ nghỉ, con quay lại bàn học nhé!');
      }
      persist();
    }
    return;
  }
  if (timer.phase === 'ready') {
    if ((timer.recallCount || 0) < 2) {
      timer.recallCount = 2;
      timer.lastRecallAt = now;
      if (sound) {
        bell();
        speakReminder('Cà Chua gọi lần hai: Hết năm phút nghỉ rồi, quay lại bàn học cùng Cà Chua nào!');
        toast('🔔 Lần gọi 2/3: Hết giờ nghỉ rồi, con quay lại bàn học nhé!');
      }
      persist();
      return;
    }
    if (timer.recallCount === 2 && now - (timer.lastRecallAt || timer.breakEndedAt || now) >= RECALL_REPEAT_MS) {
      timer.recallCount = 3;
      timer.lastRecallAt = now;
      if (sound) {
        warningChime();
        speakReminder('Cà Chua gọi lần ba: Nếu con chưa quay lại bàn học, Cà Chua sẽ báo cho bố mẹ biết nhé!');
        toast('⚠️ Lần gọi 3/3 (lần cuối): Quay lại bàn học ngay để không báo bố mẹ nhé!');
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
        bell();
        setTab('break');
        triggerTomatoPraise('focus_25m', true);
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
      heading: '📣 Cà Chua đã gọi 3 lần và báo cho bố mẹ biết!',
      message: `Khi con quay lại bàn học, con bấm nút xác nhận bên dưới để Cà Chua biết và bắt đầu phiên Pomodoro ${focusMin} phút mới nhé.`
    };
  }
  if (count === 3) {
    return {
      calling: true,
      parentAlert: false,
      badge: 'Lần gọi 3/3 (Cuối)',
      heading: '⚠️ Cà Chua gọi lần 3: Quay lại bàn học ngay nhé!',
      message: 'Đây là lần gọi thứ 3! Nếu con chưa bấm “Con đã quay lại bàn học”, Cà Chua sẽ tự động thông báo cho bố mẹ biết.'
    };
  }
  if (count === 2) {
    return {
      calling: true,
      parentAlert: false,
      badge: 'Lần gọi 2/3',
      heading: `🔔 Cà Chua gọi lần 2: Hết ${breakMin} phút nghỉ rồi!`,
      message: 'Mình quay lại bàn học thôi nào! Con ngồi vào bàn rồi thì bấm nút bên dưới để bắt đầu phiên Pomodoro mới.'
    };
  }
  if (count === 1) {
    return {
      calling: true,
      parentAlert: false,
      badge: 'Lần gọi 1/3',
      heading: '🍅 Cà Chua gọi lần 1: Sắp hết giờ nghỉ rồi!',
      message: `Còn ít giây nữa là hết ${breakMin} phút nghỉ. Con chuẩn bị quay lại bàn học và bấm nút bên dưới khi đã ngồi vào bàn nhé!`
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
    return;
  }
  if (currentBreakActivity === 'exercise') {
    const step = LIGHT_EXERCISES[exerciseStepIndex % LIGHT_EXERCISES.length];
    stage.innerHTML = `
      <div class="activity-stage-header">
        <div><p class="eyebrow">VẬN ĐỘNG NHẸ THEO NHẠC VUI</p><h4>🤸 Tập thể dục cùng Cà Chua</h4></div>
        <div class="activity-stage-controls">
          <button class="button button-quiet button-small" type="button" data-exercise-nav="-1">← Trước</button>
          <button class="button button-primary button-small" type="button" data-activity-toggle>${breakActivityPlaying ? '⏸ Tạm dừng' : '▶ Phát tiếp'}</button>
          <button class="button button-quiet button-small" type="button" data-exercise-nav="1">Tiếp →</button>
        </div>
      </div>
      <div class="exercise-stage-screen exercise-mode-${esc(step.id)}" aria-hidden="true">
        ${tomatoSvg('happy', { extraClass: 'exercise-tomato' })}
      </div>
      <div class="activity-step-pills">${LIGHT_EXERCISES.map((item, idx) => `<button class="activity-step-pill ${idx === exerciseStepIndex ? 'active' : ''}" type="button" data-exercise-step="${idx}">Động tác ${idx + 1}</button>`).join('')}</div>
      <div class="activity-guide-card"><strong>${esc(step.title)}</strong><span>${esc(step.detail)}</span></div>`;
    syncLittleKidVoiceButtons();
    return;
  }
  const challenge = SECRET_CHALLENGES[challengeIndex % SECRET_CHALLENGES.length];
  stage.innerHTML = `
    <div class="activity-stage-header">
      <div><p class="eyebrow">THỬ THÁCH BÍ MẬT &amp; TỰ DO NGHỈ NGƠI</p><h4>🎁 Con tự chọn cách thư giãn ${breakMin} phút</h4></div>
      <button id="nextSecretChallenge" class="button button-primary button-small" type="button">🎲 Đổi thử thách bí mật</button>
    </div>
    <div class="challenge-box">
      <strong>${esc(challenge)}</strong>
      <span class="muted">Hoặc nếu thích nghỉ tự do, con có thể chọn một trong các gợi ý lành mạnh bên dưới:</span>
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
        <strong>🧩 Chơi tự do nhẹ nhàng</strong>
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
  const subject = currentTask ? studySubject(currentTask) : '';
  const sameSubjectNext = subject
    ? sortTasks(state.tasks.filter((t) => !t.done && !isTaskLocked(t) && isTodayTask(t) && studySubject(t).toLocaleLowerCase('vi') === subject.toLocaleLowerCase('vi')))[0]
    : null;
  if (sameSubjectNext) {
    return {
      mode: 'continue_subject',
      task: sameSubjectNext,
      subject,
      buttonText: `✓ Con quay lại rồi! Học tiếp môn ${subject}`
    };
  }
  return {
    mode: 'pick_next',
    task: null,
    subject,
    buttonText: '🏁 Con quay lại rồi! Chọn bài tiếp theo'
  };
}
function renderBreakScreen() {
  const t = state.timer;
  const info = recallCopy(t);
  const returnInfo = returnActionInfo();
  const focusMin = activeFocusMinutes();
  const breakMin = activeBreakMinutes();
  const breakIntroEyebrow = $('#breakPanel .break-intro .eyebrow');
  if (breakIntroEyebrow) breakIntroEyebrow.textContent = `BƯỚC 5 · GIỜ NGHỈ ${breakMin} PHÚT`;
  const clockEl = $('#breakClockDisplay');
  if (!clockEl) return;
  const idleBreakText = `${String(breakMin).padStart(2, '0')}:00`;
  clockEl.textContent = t.phase === 'break' ? timeText(t.endAt - Date.now()) : t.phase === 'paused' && t.resumePhase === 'break' ? timeText(t.remainingMs) : t.phase === 'ready' ? '00:00' : idleBreakText;
  $('#breakPhaseBadge').textContent = t.phase === 'break' ? `ĐANG NGHỈ ${breakMin} PHÚT` : t.phase === 'ready' ? 'HẾT GIỜ NGHỈ' : t.phase === 'focus' ? `ĐANG HỌC (${focusMin} PHÚT)` : 'SẴN SÀNG NGHỈ';
  const startBreakBtn = $('#startBreakNowBtn');
  startBreakBtn.textContent = `☕ Nghỉ ${breakMin} phút ngay`;
  startBreakBtn.classList.toggle('hidden', t.phase === 'break' || t.phase === 'ready');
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
    else toast(returnInfo.subject ? `🏁 Đã xong môn ${returnInfo.subject}! Con chọn môn tiếp theo nhé!` : '🏁 Con hãy chọn môn học tiếp theo trên Chặng đua nhé!');
    return;
  }
  const prep = prepStatus();
  if (!prep.allGlobalReady) {
    setTab('prep');
    toast(`Con kiểm tra lại ${prep.globalRemaining} mục chuẩn bị ở Bước 3 trước khi bắt đầu phiên mới nhé!`, { mood: 'surprised' });
    return;
  }
  unlockAudio();
  startStudyClock();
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
  else toast(returnInfo.mode === 'continue_subject' ? `🍅 Bắt đầu bài tiếp theo môn ${returnInfo.subject}: ${returnInfo.task.title}!` : `🍅 Tiếp tục học “${returnInfo.task.title}” (${focusMin} phút mới)!`, { mood: 'focused' });
}
function startBreakNow() {
  unlockAudio();
  startStudyClock();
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
  const timerTitleEl = $('#timerTitle');
  if (timerTitleEl) setTextPreserveTts(timerTitleEl, `🍅 Học ${focusMin} phút · Nghỉ ${breakMin} phút`);
  const task = state.tasks.find((x) => x.id === t.taskId);
  const focusRemainingMs = t.phase === 'focus' && t.endAt ? Math.max(0, t.endAt - Date.now()) : 0;
  const breakSoon = t.phase === 'focus' && focusRemainingMs > 0 && focusRemainingMs <= 10000;
  const breakSoonSec = Math.max(1, Math.ceil(focusRemainingMs / 1000));
  if (breakSoon && breakWarningForEndAt !== t.endAt) {
    breakWarningForEndAt = t.endAt;
    warningChime();
    toast(`🔔 Còn 10 giây nữa là đến giờ nghỉ ${breakMin} phút rồi!`);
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
    focus: state.musicEnabled ? '🍅 Cà Chua đang chạy cùng con · Nhạc nhẹ giúp tập trung!' : '🍅 Cà Chua đang chạy cùng con!',
    break: '☕ Quán cà phê Cà Chua mở cửa rồi! Chọn trò vui ở Bước 5 nhé!',
    'break-paused': '☕ Cà Chua đang tạm nghỉ ở quán cà phê.',
    ready: `🔔 Hết ${breakMin} phút nghỉ rồi! Quay lại bàn học cùng Cà Chua nào!`,
    paused: '⏸ Đồng hồ đang tạm dừng.'
  };
  setTextPreserveTts($('#sceneCaption'), breakSoon ? `🔔 Còn ${breakSoonSec} giây nữa là đến giờ nghỉ ${breakMin} phút!` : captions[scenePhase] || captions.idle);
  $('#timerPhase').textContent = labels[t.phase] || labels.idle;
  const idleFocusText = `${String(focusMin).padStart(2, '0')}:00`;
  $('#timerDisplay').textContent = t.phase === 'focus' || t.phase === 'break' ? timeText(t.endAt - Date.now()) : t.phase === 'paused' ? timeText(t.remainingMs) : t.phase === 'ready' ? '00:00' : idleFocusText;
  const overrun = t.phase === 'ready' && t.breakEndedAt ? Math.max(0, Date.now() - t.breakEndedAt) : 0;
  $('#breakOverrun').textContent = t.phase === 'ready' ? `⏰ Hết ${breakMin} phút nghỉ${overrun ? ` (+${timeText(overrun)})` : ''} · Bấm nút xanh để học tiếp!` : '';
  $('#breakOverrun').classList.toggle('hidden', t.phase !== 'ready');
  const nextTaskFallback = !task ? nextRaceTask() : null;
  const displayTask = task || nextTaskFallback;
  if (displayTask && t.phase === 'idle') {
    setTextPreserveTts($('#timerTask'), `👉 Bài tiếp theo: ${displayTask.title}`);
  } else if (task) {
    setTextPreserveTts($('#timerTask'), `📖 Đang làm: ${task.title}`);
  } else {
    setTextPreserveTts($('#timerTask'), '👉 Chọn 1 bài ở Chặng đua hoặc bấm Bắt đầu học!');
  }
  const linkTask = task || nextTaskFallback;
  const link = $('#timerLink');
  if (linkTask?.url && validUrl(linkTask.url)) { link.href = linkTask.url; link.classList.remove('hidden'); }
  else { link.removeAttribute('href'); link.classList.add('hidden'); }
  const prep = prepStatus();
  const needPrepFirst = t.phase === 'idle' && !prep.allGlobalReady;
  const main = $('#timerMain');
  main.classList.toggle('hidden', ['focus', 'break'].includes(t.phase) || needPrepFirst || showTimerRecall);
  main.textContent = t.phase === 'ready' ? '✓ Con quay lại bàn rồi!' : t.phase === 'paused' ? '▶ Tiếp tục học' : '▶ Bắt đầu học!';
  $('#timerPrepPrompt').classList.toggle('hidden', !needPrepFirst);
  if (needPrepFirst) setTextPreserveTts($('#timerPrepText'), `🎒 Còn ${prep.globalRemaining} thẻ chuẩn bị ở Bước 3. Tích đủ hết để mở nút học nhé!`);
  $('#timerPause').classList.toggle('hidden', !['focus', 'break'].includes(t.phase));
  $('#timerStop').classList.toggle('hidden', t.phase === 'idle');
  $('#timerComplete').classList.toggle('hidden', !task || task.done || t.phase === 'idle');
  const suggestionBox = $('#timerNextSuggestion');
  if (suggestionBox) {
    if (timerPostCompleteSuggestion && t.phase === 'idle') {
      const next = timerPostCompleteSuggestion.nextTaskId ? state.tasks.find((item) => item.id === timerPostCompleteSuggestion.nextTaskId && !item.done) : nextRaceTask();
      const nextKey = `${timerPostCompleteSuggestion.finishedTitle}::${next?.id || ''}::${breakMin}`;
      suggestionBox.classList.remove('hidden');
      if (suggestionBox.dataset.renderKey !== nextKey) {
        suggestionBox.dataset.renderKey = nextKey;
        if (next) {
          suggestionBox.innerHTML = `<div><strong>🎉 Xong bài “${esc(timerPostCompleteSuggestion.finishedTitle)}”!</strong><span>Bài tiếp theo trong Chặng đua: <strong>${esc(next.title)}</strong></span></div><div class="timer-next-actions"><button class="button button-primary button-small" type="button" data-next-timer-action="focus" data-id="${esc(next.id)}">▶ Học tiếp: ${esc(next.title)}</button><button class="button button-quiet button-small" type="button" data-next-timer-action="break">☕ Sang Giờ nghỉ (${breakMin} phút)</button></div>`;
        } else {
          suggestionBox.innerHTML = `<div><strong>🏆 Tuyệt vời! Con đã xong “${esc(timerPostCompleteSuggestion.finishedTitle)}” và hoàn tất bài hôm nay!</strong><span>Con có thể nghỉ ngơi hoặc vào Nhật ký nhận quà cùng Cà Chua nhé!</span></div><div class="timer-next-actions"><button class="button button-quiet button-small" type="button" data-next-timer-action="break">☕ Sang Giờ nghỉ (${breakMin} phút)</button><button class="button button-primary button-small" type="button" data-next-timer-action="journal">🎤 Sang Bước 6 · Nhật ký</button></div>`;
        }
      }
    } else {
      suggestionBox.dataset.renderKey = '';
      suggestionBox.classList.add('hidden');
      if (suggestionBox.innerHTML) suggestionBox.innerHTML = '';
    }
  }
  const musicButton = $('#musicToggle');
  musicButton.textContent = state.musicEnabled ? (t.phase === 'break' ? '♫ Nhạc vui: Bật' : '♫ Nhạc học: Bật') : '♫ Nhạc: Tắt';
  musicButton.setAttribute('aria-pressed', String(state.musicEnabled));
  $('#musicVolume').value = String(state.musicVolume);
  $('#musicVolumeValue').textContent = `${state.musicVolume}%`;
  syncFocusMusic();
  syncLittleKidVoiceButtons();
}
function timerMain() {
  if (state.timer.phase === 'idle' && !prepStatus().allGlobalReady) {
    setTab('prep');
    toast('Con hãy tích đủ tất cả đồ dùng và việc cần chuẩn bị ở Bước 3 để hiện nút Start nhé!');
    return;
  }
  unlockAudio();
  startStudyClock();
  timerPostCompleteSuggestion = null;
  const t = state.timer;
  if (t.phase === 'paused') { t.phase = t.resumePhase || 'focus'; t.endAt = Date.now() + t.remainingMs; t.remainingMs = 0; t.resumePhase = null; }
  else {
    const nextTask = !t.taskId ? nextRaceTask() : null;
    if (nextTask) t.taskId = nextTask.id;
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
function timerPause() { const t = state.timer; if (!['focus', 'break'].includes(t.phase)) return; settleFocusTime(); t.remainingMs = Math.max(0, t.endAt - Date.now()); t.resumePhase = t.phase; t.phase = 'paused'; t.endAt = null; persist(); renderTimer(); renderBreakScreen(); }
function timerStop() { if (!confirm('Kết thúc đồng hồ hiện tại?')) return; settleFocusTime(); timerPostCompleteSuggestion = null; state.timer = { phase: 'idle', endAt: null, breakEndedAt: null, taskId: null, remainingMs: 0, resumePhase: null, focusStartedAt: null, recallCount: 0, lastRecallAt: null, parentNotifiedAt: null }; persist(); renderTimer(); renderBreakScreen(); }
function completeTimerTask(originEl = null) {
  const id = state.timer.taskId;
  const task = state.tasks.find((item) => item.id === id);
  if (state.timer.phase === 'idle' || !task || task.done) return;
  actOnTask('toggle', id, originEl);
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
  $('#prepSummary').addEventListener('click', (event) => {
    const focusButton = event.target.closest('button[data-action="focus"]');
    if (focusButton) { actOnTask('focus', focusButton.dataset.id); return; }
    if (event.target.closest('#prepStartTimer')) { setTab('timer'); timerMain(); }
  });
  $('#goPrepFromTimer').addEventListener('click', () => setTab('prep'));
  $('#prepSubjectFilters').addEventListener('click', (event) => { const button = event.target.closest('button[data-prep-subject]'); if (button) { currentPrepSubject = button.dataset.prepSubject; renderPrep(); } });
  $('#prepSubjects').addEventListener('change', (event) => { const checkbox = event.target.closest('input[data-material]'); if (checkbox) updateMaterialCheck(checkbox.dataset.material, checkbox.checked); });
  $('#prepSubjects').addEventListener('click', (event) => { const button = event.target.closest('button[data-action="focus"]'); if (button) actOnTask('focus', button.dataset.id); });
  ['#todayTasks', '#allTasks', '#priorityList'].forEach((id) => {
    $(id).addEventListener('click', (event) => { const button = event.target.closest('button[data-action]'); if (button) actOnTask(button.dataset.action, button.dataset.id); });
    $(id).addEventListener('change', (event) => { const checkbox = event.target.closest('input[data-action="toggle"]'); if (checkbox) actOnTask('toggle', checkbox.dataset.id); });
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
    const body = `${buildParentAlertMessage()}\r\n\r\nCà Chua Porodomo gửi báo cáo tự động để bố mẹ nhắc con quay lại bàn học.\r\n`;
    const mime = `To: ${parentEmail}\r\nSubject: Porodomo - Nhac con quay lai ban hoc\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n${body}`;
    const bytes = new TextEncoder().encode(mime);
    const raw = btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    try {
      const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', { method: 'POST', headers: { Authorization: `Bearer ${gmailToken}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ raw }) });
      toast(response.ok ? 'Đã gửi Gmail báo bố mẹ!' : 'Chưa gửi được Gmail. Bố mẹ thử lại nhé.');
    } catch { toast('Chưa gửi được Gmail.'); }
  });
  $$('.break-choice-btn').forEach((button) => button.addEventListener('click', () => {
    currentBreakActivity = button.dataset.breakActivity;
    breakActivityPlaying = true;
    breakActivityTick = 0;
    renderBreakActivityStage();
  }));
  $('#breakActivityStage').addEventListener('click', (event) => {
    if (event.target.closest('[data-activity-toggle]')) { breakActivityPlaying = !breakActivityPlaying; renderBreakActivityStage(); return; }
    const eyeNav = event.target.closest('[data-eye-nav]');
    if (eyeNav) { eyeStepIndex = (eyeStepIndex + Number(eyeNav.dataset.eyeNav) + EYE_EXERCISES.length) % EYE_EXERCISES.length; breakActivityTick = 0; renderBreakActivityStage(); return; }
    const eyeStep = event.target.closest('[data-eye-step]');
    if (eyeStep) { eyeStepIndex = Number(eyeStep.dataset.eyeStep); breakActivityTick = 0; renderBreakActivityStage(); return; }
    const exNav = event.target.closest('[data-exercise-nav]');
    if (exNav) { exerciseStepIndex = (exerciseStepIndex + Number(exNav.dataset.exerciseNav) + LIGHT_EXERCISES.length) % LIGHT_EXERCISES.length; breakActivityTick = 0; renderBreakActivityStage(); return; }
    const exStep = event.target.closest('[data-exercise-step]');
    if (exStep) { exerciseStepIndex = Number(exStep.dataset.exerciseStep); breakActivityTick = 0; renderBreakActivityStage(); return; }
    if (event.target.closest('#nextSecretChallenge')) { challengeIndex = (challengeIndex + 1) % SECRET_CHALLENGES.length; renderBreakActivityStage(); return; }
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
    const status = await sendParentExternalAlert('🍅 Thử nghiệm từ Porodomo: Kênh báo tin cho bố mẹ hoạt động tốt!');
    toast(`Đã thử thông báo: ${status}`);
  });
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
  $('#journalQuickReplies')?.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-quick-journal]');
    if (!btn) return;
    const input = $('#journalInput');
    const addition = btn.dataset.quickJournal || '';
    const current = input.value.trim();
    input.value = current ? (current.includes(addition) ? current : `${current} ${addition}`).slice(0, 1000) : addition;
    $('#journalCharCount').textContent = `${input.value.length}/1000 chữ`;
    input.focus();
  });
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
    if (action === 'focus') {
      const nextId = btn.dataset.id;
      if (nextId) actOnTask('focus', nextId);
      else timerMain();
    } else if (action === 'break') {
      startBreakNow();
    } else if (action === 'journal') {
      setTab('journal');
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
    if (currentTab === 'break' && breakActivityPlaying && ['eye', 'exercise'].includes(currentBreakActivity)) {
      breakActivityTick++;
      if (breakActivityTick >= 12) {
        breakActivityTick = 0;
        if (currentBreakActivity === 'eye') eyeStepIndex = (eyeStepIndex + 1) % EYE_EXERCISES.length;
        else exerciseStepIndex = (exerciseStepIndex + 1) % LIGHT_EXERCISES.length;
        renderBreakActivityStage();
      }
    }
    if (dayChanged || state.timer.phase !== beforePhase || (state.timer.recallCount || 0) !== beforeRecall || state.timer.parentNotifiedAt !== beforeNotified) render();
    else { renderTimer(); renderBreakScreen(); }
  }, 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { advanceTimer(true); render(); } });
}
document.addEventListener('DOMContentLoaded', init);

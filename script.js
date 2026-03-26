'use strict';

/* ══════════════════════════════════════════
   ДАННЫЕ
══════════════════════════════════════════ */

const DEPARTMENTS = [
  { id: 'finance',   name: 'Финансовый', icon: '💰', color: '#d97706' },
  { id: 'it',        name: 'IT',          icon: '💻', color: '#2563eb' },
  { id: 'marketing', name: 'Маркетинг',   icon: '📢', color: '#7c3aed' },
  { id: 'hr',        name: 'HR',          icon: '👥', color: '#16a34a' },
  { id: 'legal',     name: 'Юридический', icon: '⚖',  color: '#dc2626' },
  { id: 'logistics', name: 'Логистика',   icon: '📦', color: '#9aaac4', empty: true },
];

const EMPLOYEES = [
  { id: 1,  name: 'Смирнова А.К.',  role: 'Вед. финансист',    dept: 'finance',   avatar: 'СМ', color: 'blue',   online: true  },
  { id: 2,  name: 'Петров Н.И.',    role: 'Аналитик',          dept: 'finance',   avatar: 'ПН', color: 'red',    online: true  },
  { id: 3,  name: 'Козлова Л.В.',   role: 'Бухгалтер',         dept: 'finance',   avatar: 'КЛ', color: 'green',  online: false },
  { id: 4,  name: 'Васильев Д.С.',  role: 'Senior Developer',  dept: 'it',        avatar: 'ВД', color: 'blue',   online: true  },
  { id: 5,  name: 'Новикова С.А.',  role: 'Frontend Dev',      dept: 'it',        avatar: 'НС', color: 'purple', online: true  },
  { id: 6,  name: 'Зайцев М.В.',    role: 'DevOps',            dept: 'it',        avatar: 'ЗМ', color: 'green',  online: true  },
  { id: 7,  name: 'Петров С.А.',    role: 'Маркетолог',        dept: 'marketing', avatar: 'ПС', color: 'purple', online: true  },
  { id: 8,  name: 'Иванова Е.В.',   role: 'SMM-специалист',    dept: 'marketing', avatar: 'ИЕ', color: 'blue',   online: false },
  { id: 9,  name: 'Лебедева О.П.',  role: 'HR-менеджер',       dept: 'hr',        avatar: 'ЛО', color: 'green',  online: true  },
  { id: 10, name: 'Морозов П.К.',   role: 'Рекрутер',          dept: 'hr',        avatar: 'МП', color: 'blue',   online: true  },
  { id: 11, name: 'Козлова М.В.',   role: 'Юрист',             dept: 'legal',     avatar: 'КМ', color: 'red',    online: false },
  { id: 12, name: 'Сорокин Е.Д.',   role: 'Старший юрист',     dept: 'legal',     avatar: 'СЕ', color: 'blue',   online: true  },
];

const TASKS = [
  {
    id: 1,
    title: 'Подготовка квартального финансового отчёта Q1',
    desc: 'Необходимо подготовить полный финансовый отчёт за первый квартал 2026 года. Включить: сводную таблицу доходов и расходов, анализ отклонений от бюджета, динамику ключевых показателей (выручка, EBITDA, чистая прибыль) и пояснительную записку.',
    status: 'overdue',
    dept: 'finance',
    assignedTo: null,
    deadline: new Date('2026-03-15T18:00:00'),
    created:  new Date('2026-03-10T09:00:00'),
    file: { name: 'ТЗ_Отчет_Q1_2026.docx', size: '248 КБ' },
    messages: [
      { author: 'Смирнова А.К.', avatar: 'СМ', color: 'blue',  time: '11 мар, 10:24', text: 'Задача получена. Вопрос по EBITDA — с учётом аренды или без?' },
      { author: 'Алексей Иванов', avatar: 'АИ', color: 'amber', time: '11 мар, 11:05', text: 'Без учёта аренды (pre-IFRS 16). Подробнее в приложении к ТЗ.', own: true },
      { author: 'Петров Н.И.',   avatar: 'ПН', color: 'red',   time: '15 мар, 09:15', text: 'Данные получены. Вносим в таблицу, ещё 1 рабочий день.' },
    ],
    members: [
      { name: 'Смирнова А.К.', role: 'Вед. финансист', avatar: 'СМ', color: 'blue',  online: true  },
      { name: 'Петров Н.И.',   role: 'Аналитик',       avatar: 'ПН', color: 'red',   online: true  },
      { name: 'Козлова Л.В.',  role: 'Бухгалтер',      avatar: 'КЛ', color: 'green', online: false },
    ],
  },
  {
    id: 2,
    title: 'Анализ рынка конкурентов — сегмент B2B',
    desc: 'Провести комплексный анализ конкурентной среды в B2B. Охватить топ-10 конкурентов: ценовая политика, продуктовые линейки, каналы продвижения, доля рынка.',
    status: 'active',
    dept: 'marketing',
    assignedTo: 'Петров С.А.',
    deadline: new Date('2026-03-18T12:00:00'),
    created:  new Date('2026-03-12T10:00:00'),
    file: { name: 'Брифинг_B2B.pdf', size: '1.2 МБ' },
    messages: [
      { author: 'Петров С.А.', avatar: 'ПС', color: 'purple', time: '12 мар, 14:20', text: 'Приступил к работе. Начинаю сбор данных по конкурентам.' },
    ],
    members: [
      { name: 'Петров С.А.', role: 'Маркетолог', avatar: 'ПС', color: 'purple', online: true },
    ],
  },
  {
    id: 3,
    title: 'Обновление регламента IT-безопасности 2026',
    desc: 'Актуализировать регламент информационной безопасности: защита персональных данных, политика паролей, правила работы с внешними носителями.',
    status: 'active',
    dept: 'it',
    assignedTo: null,
    deadline: new Date('2026-03-22T17:00:00'),
    created:  new Date('2026-03-08T11:00:00'),
    file: { name: 'Регламент_ИБ_2025.docx', size: '540 КБ' },
    messages: [
      { author: 'Васильев Д.С.', avatar: 'ВД', color: 'blue',   time: '09 мар, 10:00', text: 'Изучил текущий регламент. Выявил 12 пунктов к обновлению.' },
      { author: 'Новикова С.А.', avatar: 'НС', color: 'purple', time: '10 мар, 15:30', text: 'Подготовила черновик раздела по защите персданных.' },
    ],
    members: [
      { name: 'Васильев Д.С.', role: 'Senior Dev', avatar: 'ВД', color: 'blue',   online: true },
      { name: 'Новикова С.А.', role: 'Frontend',   avatar: 'НС', color: 'purple', online: true },
    ],
  },
  {
    id: 4,
    title: 'Подбор персонала — 3 позиции разработчиков',
    desc: 'Закрыть три вакансии: 1× Senior Backend (Go), 1× Middle Frontend (React), 1× Junior DevOps. Первичный отбор + собеседования + финальный список.',
    status: 'done',
    dept: 'hr',
    assignedTo: null,
    deadline: new Date('2026-03-10T18:00:00'),
    created:  new Date('2026-02-25T10:00:00'),
    file: { name: 'Профили_вакансий.pdf', size: '320 КБ' },
    messages: [
      { author: 'Лебедева О.П.', avatar: 'ЛО', color: 'green', time: '05 мар, 16:00', text: 'Провели 18 интервью. Отобрали 6 кандидатов для тех. тура.' },
      { author: 'Морозов П.К.',  avatar: 'МП', color: 'blue',  time: '09 мар, 12:00', text: 'Финальные кандидаты определены. Отчёт прикреплён.' },
    ],
    members: [
      { name: 'Лебедева О.П.', role: 'HR-менеджер', avatar: 'ЛО', color: 'green', online: true },
      { name: 'Морозов П.К.',  role: 'Рекрутер',    avatar: 'МП', color: 'blue',  online: true },
    ],
  },
  {
    id: 5,
    title: 'Согласование договора с поставщиком №17-А',
    desc: 'Юридическая экспертиза и согласование договора поставки №17-А. Проверить соответствие политике закупок, согласовать разногласия.',
    status: 'overdue',
    dept: 'legal',
    assignedTo: 'Козлова М.В.',
    deadline: new Date('2026-03-12T10:00:00'),
    created:  new Date('2026-03-05T09:30:00'),
    file: { name: 'Договор_17А.docx', size: '188 КБ' },
    messages: [
      { author: 'Козлова М.В.', avatar: 'КМ', color: 'red',  time: '06 мар, 11:00', text: 'Приступила. Выявила несколько спорных пунктов.' },
      { author: 'Сорокин Е.Д.', avatar: 'СЕ', color: 'blue', time: '08 мар, 14:30', text: 'Протокол разногласий направлен поставщику.' },
    ],
    members: [
      { name: 'Козлова М.В.', role: 'Юрист',         avatar: 'КМ', color: 'red',  online: false },
      { name: 'Сорокин Е.Д.', role: 'Старший юрист', avatar: 'СЕ', color: 'blue', online: true  },
    ],
  },
  {
    id: 6,
    title: 'Разработка плана корпоративного мероприятия',
    desc: 'Разработать план мероприятия ко Дню компании (25 апреля). Площадка, программа, бюджет, подрядчики, тайм-план.',
    status: 'active',
    dept: 'hr',
    assignedTo: null,
    deadline: new Date('2026-03-30T18:00:00'),
    created:  new Date('2026-03-15T10:00:00'),
    file: { name: 'ТЗ_Корпоратив.docx', size: '95 КБ' },
    messages: [],
    members: [
      { name: 'Лебедева О.П.', role: 'HR-менеджер', avatar: 'ЛО', color: 'green', online: true },
    ],
  },
];

const NOTIFICATIONS = [
  { icon: '⛔', title: 'Просрочена: Финансовый отчёт Q1',     text: 'Финансовый отдел не сдал задачу. Дедлайн: 15 марта.',         time: '16 мар',  unread: true  },
  { icon: '⛔', title: 'Просрочена: Договор №17-А',           text: 'Козлова М.В. не выполнила задачу. Просрочка 4 дня.',          time: '16 мар',  unread: true  },
  { icon: '✅', title: 'Выполнена: Подбор персонала',          text: 'HR-отдел сдал задачу в срок. Финальный список прикреплён.',   time: '10 мар',  unread: true  },
  { icon: '💬', title: 'Новое сообщение: IT-безопасность',     text: 'Новикова С.А. добавила комментарий к задаче.',               time: '10 мар',  unread: true  },
  { icon: '⚡', title: 'Задача назначена: Анализ B2B',         text: 'Задача доставлена Петрову С.А.',                              time: '12 мар',  unread: false },
  { icon: '🔔', title: 'Напоминание: Анализ B2B',              text: 'До дедлайна "Анализ рынка конкурентов" осталось 24 часа.',   time: '17 мар',  unread: false },
];

/* ══════════════════════════════════════════
   СОСТОЯНИЕ
══════════════════════════════════════════ */

const state = {
  currentUser:   null,  // { name, role, email, dept }
  currentScreen: 'dashboard',
  currentTaskId: null,
  timerInterval: null,
  tasks: TASKS.map(t => ({ ...t, messages: [...t.messages] })),
};

/* Демо-аккаунты */
const DEMO_USERS = {
  'director@company.ru': { pass: 'demo123', role: 'director', name: 'Алексей Иванов',  position: 'Директор',       dept: null       },
  'employee@company.ru': { pass: 'demo123', role: 'employee', name: 'Смирнова А.К.',   position: 'Вед. финансист', dept: 'finance'  },
};

/* Хранилище зарегистрированных (in-memory) */
const registeredUsers = { ...DEMO_USERS };

/* ══════════════════════════════════════════
   УТИЛИТЫ
══════════════════════════════════════════ */

function fmtDate(d) {
  const m = ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
  return `${d.getDate()} ${m[d.getMonth()]} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
}

function fmtDiff(ms) {
  const a = Math.abs(ms);
  const d = Math.floor(a/86400000), h = Math.floor((a%86400000)/3600000),
        m = Math.floor((a%3600000)/60000), s = Math.floor((a%60000)/1000);
  const p = n => String(n).padStart(2,'0');
  return d > 0 ? `${d}д ${p(h)}:${p(m)}:${p(s)}` : `${p(h)}:${p(m)}:${p(s)}`;
}

function showToast(msg, type = 'info') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast ${type} show`;
  setTimeout(() => t.classList.remove('show'), 3500);
}

function getTask(id) { return state.tasks.find(t => t.id === id); }

function statusLabel(s) {
  return { active: '⚡ В работе', done: '✅ Выполнено', overdue: '⛔ Просрочено', pending: '🕐 Ожидает' }[s] || s;
}

function statusChipClass(s) {
  return { active: 'chip-active', done: 'chip-done', overdue: 'chip-overdue', pending: 'chip-pending' }[s] || '';
}

function deadlineSub(task) {
  const diff = task.deadline.getTime() - Date.now();
  if (task.status === 'done')   return 'Сдано в срок';
  if (diff < 0)                 return `Просрочено ${fmtDiff(diff)}`;
  return `Осталось ${fmtDiff(diff)}`;
}

/* ══════════════════════════════════════════
   AUTH
══════════════════════════════════════════ */

/* Показать нужный экран авторизации */
function showAuth(id) {
  document.querySelectorAll('.auth-screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

/* Выбор роли */
function selectRole(role) {
  showAuth(role === 'director' ? 'authDirectorLogin' : 'authEmployeeLogin');
}

/* Переключение видимости пароля */
function togglePass(inputId, btn) {
  const inp = document.getElementById(inputId);
  if (inp.type === 'password') { inp.type = 'text'; btn.textContent = '🙈'; }
  else { inp.type = 'password'; btn.textContent = '👁'; }
}

/* Сила пароля */
function checkPassStrength(pass, containerId) {
  const c = document.getElementById(containerId);
  if (!c) return;
  c.innerHTML = '';
  if (!pass) return;
  let score = 0;
  if (pass.length >= 8) score++;
  if (/[A-Z]/.test(pass) || /[А-Я]/.test(pass)) score++;
  if (/[0-9]/.test(pass)) score++;
  if (/[^a-zA-Zа-яА-Я0-9]/.test(pass)) score++;
  const cls = score <= 1 ? 'weak' : score <= 2 ? 'medium' : 'strong';
  for (let i = 0; i < 4; i++) {
    const bar = document.createElement('div');
    bar.className = `strength-bar ${i < score ? cls : ''}`;
    c.appendChild(bar);
  }
}

/* Войти как директор */
function loginDirector() {
  const email = document.getElementById('dirLoginEmail').value.trim();
  const pass  = document.getElementById('dirLoginPass').value;
  if (!email || !pass) { showToast('Заполните все поля', 'error'); return; }
  const user = registeredUsers[email];
  if (!user || user.pass !== pass || user.role !== 'director') {
    showToast('Неверный email или пароль', 'error'); return;
  }
  enterApp({ name: user.name, role: 'director', email, position: user.position, dept: null });
}

/* Войти как сотрудник */
function loginEmployee() {
  const email = document.getElementById('empLoginEmail').value.trim();
  const pass  = document.getElementById('empLoginPass').value;
  if (!email || !pass) { showToast('Заполните все поля', 'error'); return; }
  const user = registeredUsers[email];
  if (!user || user.pass !== pass || user.role !== 'employee') {
    showToast('Неверный email или пароль', 'error'); return;
  }
  enterApp({ name: user.name, role: 'employee', email, position: user.position, dept: user.dept });
}

/* Регистрация директора */
function registerDirector() {
  const first   = document.getElementById('dirRegFirst').value.trim();
  const last    = document.getElementById('dirRegLast').value.trim();
  const company = document.getElementById('dirRegCompany').value.trim();
  const pos     = document.getElementById('dirRegPosition').value.trim();
  const email   = document.getElementById('dirRegEmail').value.trim();
  const pass    = document.getElementById('dirRegPass').value;
  const pass2   = document.getElementById('dirRegPass2').value;
  const agree   = document.getElementById('dirAgree').checked;

  if (!first || !last || !company || !email || !pass) { showToast('Заполните обязательные поля', 'error'); return; }
  if (pass.length < 8) { showToast('Пароль минимум 8 символов', 'error'); return; }
  if (pass !== pass2)  { showToast('Пароли не совпадают', 'error'); return; }
  if (!agree)          { showToast('Примите условия использования', 'error'); return; }
  if (registeredUsers[email]) { showToast('Аккаунт с таким email уже существует', 'error'); return; }

  registeredUsers[email] = { pass, role: 'director', name: `${first} ${last}`, position: pos || 'Директор', dept: null };
  showToast(`✅ Аккаунт создан! Войдите с вашими данными.`, 'success');
  setTimeout(() => showAuth('authDirectorLogin'), 1000);
}

/* Регистрация сотрудника */
function registerEmployee() {
  const first = document.getElementById('empRegFirst').value.trim();
  const last  = document.getElementById('empRegLast').value.trim();
  const email = document.getElementById('empRegEmail').value.trim();
  const dept  = document.getElementById('empRegDept').value;
  const role  = document.getElementById('empRegRole').value.trim();
  const pass  = document.getElementById('empRegPass').value;
  const pass2 = document.getElementById('empRegPass2').value;
  const agree = document.getElementById('empAgree').checked;

  if (!first || !last || !email || !pass) { showToast('Заполните обязательные поля', 'error'); return; }
  if (pass.length < 8) { showToast('Пароль минимум 8 символов', 'error'); return; }
  if (pass !== pass2)  { showToast('Пароли не совпадают', 'error'); return; }
  if (!agree)          { showToast('Примите условия использования', 'error'); return; }
  if (registeredUsers[email]) { showToast('Аккаунт с таким email уже существует', 'error'); return; }

  registeredUsers[email] = { pass, role: 'employee', name: `${first} ${last}`, position: role || 'Сотрудник', dept: dept || 'finance' };
  showToast(`✅ Аккаунт создан! Войдите с вашими данными.`, 'success');
  setTimeout(() => showAuth('authEmployeeLogin'), 1000);
}

/* Войти в приложение */
function enterApp(user) {
  state.currentUser = user;
  document.getElementById('authWrapper').style.display = 'none';
  document.getElementById('appWrapper').classList.remove('hidden');
  buildNav(user.role);
  fillSidebarUser(user);
  fillSettings(user);
  showScreen('dashboard');
  showToast(`Добро пожаловать, ${user.name.split(' ')[0]}! 👋`, 'success');
}

/* Выйти из системы */
function logout() {
  state.currentUser = null;
  if (state.timerInterval) clearInterval(state.timerInterval);
  document.getElementById('appWrapper').classList.add('hidden');
  document.getElementById('authWrapper').style.display = '';
  showAuth('authRoleSelect');
  showToast('Вы вышли из системы', 'info');
}

/* ── Навигация в зависимости от роли ── */
function buildNav(role) {
  const nav = document.getElementById('sidebarNav');
  const ic = {
    dashboard:     `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
    tasks:         `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
    create:        `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
    departments:   `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    employees:     `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    notifications: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    settings:      `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    mytasks:       `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
  };

  if (role === 'director') {
    nav.innerHTML = `
      <div class="nav-section-label">Главное</div>
      <div class="nav-item" data-screen="dashboard"><span class="nav-icon">${ic.dashboard}</span>Дашборд</div>
      <div class="nav-item" data-screen="tasks"><span class="nav-icon">${ic.tasks}</span>Задачи<span class="nav-badge" id="tasksBadge">3</span></div>
      <div class="nav-item" data-screen="create"><span class="nav-icon">${ic.create}</span>Новая задача</div>
      <div class="nav-section-label">Структура</div>
      <div class="nav-item" data-screen="departments"><span class="nav-icon">${ic.departments}</span>Департаменты</div>
      <div class="nav-item" data-screen="employees"><span class="nav-icon">${ic.employees}</span>Сотрудники</div>
      <div class="nav-section-label">Система</div>
      <div class="nav-item" data-screen="notifications"><span class="nav-icon">${ic.notifications}</span>Уведомления<span class="nav-badge" id="notifBadge">5</span></div>
      <div class="nav-item" data-screen="settings"><span class="nav-icon">${ic.settings}</span>Настройки</div>
    `;
  } else {
    nav.innerHTML = `
      <div class="nav-section-label">Мои задачи</div>
      <div class="nav-item" data-screen="dashboard"><span class="nav-icon">${ic.dashboard}</span>Дашборд</div>
      <div class="nav-item" data-screen="mytasks"><span class="nav-icon">${ic.mytasks}</span>Мои задачи<span class="nav-badge" id="tasksBadge">2</span></div>
      <div class="nav-section-label">Система</div>
      <div class="nav-item" data-screen="notifications"><span class="nav-icon">${ic.notifications}</span>Уведомления<span class="nav-badge" id="notifBadge">2</span></div>
      <div class="nav-item" data-screen="settings"><span class="nav-icon">${ic.settings}</span>Настройки</div>
    `;
  }
  /* Навесить обработчики на новые пункты */
  nav.querySelectorAll('.nav-item[data-screen]').forEach(item => {
    item.addEventListener('click', () => showScreen(item.dataset.screen));
  });
}

function fillSidebarUser(user) {
  const el = document.getElementById('sidebarUser');
  const initials = user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const avatarColor = user.role === 'director' ? 'amber' : 'green';
  el.innerHTML = `
    <div class="avatar ${avatarColor}" style="width:36px;height:36px;font-size:13px;">${initials}</div>
    <div class="user-info">
      <div style="font-size:13px;font-weight:600;color:rgba(255,255,255,0.88);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:120px;">${user.name}</div>
      <div style="font-size:11px;color:rgba(255,255,255,0.4);font-weight:400;">${user.position}</div>
    </div>
    <button class="btn-icon" title="Выйти" onclick="logout()">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
    </button>
  `;
}

function fillSettings(user) {
  const nameEl  = document.getElementById('settingName');
  const roleEl  = document.getElementById('settingRole');
  const emailEl = document.getElementById('settingEmail');
  if (nameEl)  nameEl.value  = user.name;
  if (roleEl)  roleEl.value  = user.position;
  if (emailEl) emailEl.value = user.email;
}

function saveSettings() { showToast('✅ Настройки сохранены', 'success'); }

/* ══════════════════════════════════════════
   НАВИГАЦИЯ МЕЖДУ ЭКРАНАМИ
══════════════════════════════════════════ */

function showScreen(name, taskId = null) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(`screen-${name}`);
  if (!el) return;
  el.classList.add('active');
  state.currentScreen = name;

  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('active', n.dataset.screen === name);
  });

  const titles = {
    dashboard:'Дашборд', tasks:'Задачи', taskdetail:'Детали задачи',
    create:'Новая задача', departments:'Департаменты', employees:'Сотрудники',
    mytasks:'Мои задачи', notifications:'Уведомления', settings:'Настройки',
  };
  document.getElementById('topbarTitle').textContent = titles[name] || 'TaskFlow';

  const actions = document.getElementById('topbarActions');
  const isDir = state.currentUser?.role === 'director';
  const svgPlus   = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
  const svgBack   = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`;
  const svgChart  = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`;
  const svgUser   = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>`;

  if (name === 'dashboard' && isDir) {
    actions.innerHTML = `
      <button class="btn btn-ghost btn-sm">${svgChart} Отчёт</button>
      <button class="btn btn-primary btn-sm" data-screen-btn="create">${svgPlus} Новая задача</button>
    `;
  } else if (name === 'taskdetail') {
    actions.innerHTML = `<button class="btn btn-ghost btn-sm" data-screen-btn="${isDir ? 'tasks' : 'mytasks'}">${svgBack} Назад</button>`;
  } else if (name === 'tasks' && isDir) {
    actions.innerHTML = `<button class="btn btn-primary btn-sm" data-screen-btn="create">${svgPlus} Новая задача</button>`;
  } else if (name === 'departments' && isDir) {
    actions.innerHTML = `<button class="btn btn-ghost btn-sm">${svgUser} Добавить сотрудника</button>`;
  } else {
    actions.innerHTML = '';
  }

  switch (name) {
    case 'dashboard':     renderDashboard(); break;
    case 'tasks':         renderTasksList('allTasksList', 'all'); break;
    case 'taskdetail':    renderTaskDetail(taskId || state.currentTaskId); break;
    case 'departments':   renderDepartments(); break;
    case 'employees':     renderEmployees(); break;
    case 'mytasks':       renderMyTasks(); break;
    case 'notifications': renderNotifications(); break;
    case 'create':        initCreateForm(); break;
  }

  document.getElementById('sidebar').classList.remove('open');
}

/* ══════════════════════════════════════════
   РЕНДЕРЫ
══════════════════════════════════════════ */

function renderDashboard() {
  const isDir = state.currentUser?.role === 'director';
  renderTasksList('dashTasksList', 'all');

  if (isDir) {
    const ov = state.tasks.filter(t => t.status === 'overdue').length;
    const el = document.getElementById('overdueCount');
    if (el) el.textContent = ov;
  }

  const filters = document.getElementById('dashFilters');
  if (filters) {
    filters.querySelectorAll('.filter-btn').forEach(btn => {
      btn.onclick = () => {
        filters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderTasksList('dashTasksList', btn.dataset.filter);
      };
    });
  }
}

function renderMyTasks() {
  const user = state.currentUser;
  if (!user) return;
  // Показываем задачи где сотрудник — исполнитель (по имени или по отделу)
  const myTasks = state.tasks.filter(t =>
    t.assignedTo === user.name || (!t.assignedTo && t.dept === user.dept)
  );
  const container = document.getElementById('myTasksList');
  if (!container) return;
  if (myTasks.length === 0) {
    container.innerHTML = `<div style="text-align:center;padding:48px;color:var(--text3);font-size:14px;">У вас пока нет назначенных задач</div>`;
    return;
  }
  renderTasksInto(container, myTasks);
}

function renderTasksList(containerId, filter) {
  const container = document.getElementById(containerId);
  if (!container) return;
  let tasks = state.tasks;
  if (filter && filter !== 'all') tasks = tasks.filter(t => t.status === filter);
  if (tasks.length === 0) {
    container.innerHTML = `<div style="text-align:center;padding:48px;color:var(--text3);font-size:14px;">Задач не найдено</div>`;
    return;
  }
  renderTasksInto(container, tasks);

  const tf = document.getElementById('tasksFilters');
  if (tf && containerId === 'allTasksList') {
    tf.querySelectorAll('.filter-btn').forEach(btn => {
      btn.onclick = () => {
        tf.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderTasksList('allTasksList', btn.dataset.filter);
      };
    });
  }
}

function renderTasksInto(container, tasks) {
  container.innerHTML = tasks.map((task, i) => {
    const dept = DEPARTMENTS.find(d => d.id === task.dept);
    const assignee = task.assignedTo ? `👤 ${task.assignedTo}` : `🏢 ${dept?.name || task.dept}`;
    const isUrgent = task.status === 'overdue' || (task.deadline.getTime() - Date.now() < 86400000 && task.status === 'active');
    return `
      <div class="task-row status-${task.status}" data-task-id="${task.id}" style="animation-delay:${i*0.05}s;">
        <div>
          <div class="task-title">${task.title}</div>
          <div class="task-meta"><span>${assignee}</span><span>💬 ${task.messages.length}</span><span>📎 1 файл</span></div>
        </div>
        <div class="chip chip-dept">${dept?.name || task.dept}</div>
        <div class="chip ${statusChipClass(task.status)}">${statusLabel(task.status)}</div>
        <div class="deadline-block">
          <div class="deadline-val ${isUrgent?'urgent':''}">${fmtDate(task.deadline)}</div>
          <div class="deadline-label">${deadlineSub(task)}</div>
        </div>
        <div class="task-arrow">›</div>
      </div>`;
  }).join('');

  container.querySelectorAll('.task-row').forEach(row => {
    row.addEventListener('click', () => {
      state.currentTaskId = parseInt(row.dataset.taskId);
      showScreen('taskdetail', state.currentTaskId);
    });
  });
}

/* ── ДЕТАЛИ ЗАДАЧИ ── */
function renderTaskDetail(taskId) {
  const task = getTask(taskId);
  if (!task) return;
  state.currentTaskId = task.id;

  document.getElementById('bcCurrent').textContent = task.title.slice(0, 42) + (task.title.length > 42 ? '…' : '');

  const isOverdue = task.status === 'overdue';
  document.getElementById('taskStatusBar').innerHTML = `
    <div class="chip ${statusChipClass(task.status)}" style="font-size:12px;padding:5px 13px;">${statusLabel(task.status)}</div>
    ${isOverdue ? '<div class="overdue-tag">⚠ Требуется объяснительная</div>' : ''}
  `;

  document.getElementById('taskHeadline').textContent  = task.title;
  document.getElementById('taskDesc').textContent      = task.desc;
  document.getElementById('taskFileName').textContent  = task.file.name;
  document.getElementById('taskFileSize').textContent  = `${task.file.size} · Прикреплено`;

  renderChat(task);

  const submitCard  = document.getElementById('submitCard');
  const submitTitle = document.getElementById('submitTitle');
  const submitDesc  = document.getElementById('submitDesc');
  const submitBtn   = document.getElementById('submitMainBtn');

  if (task.status === 'done') {
    submitCard.classList.add('in-time');
    submitTitle.classList.add('in-time');
    submitTitle.textContent = '✅ Задача выполнена';
    submitDesc.textContent  = 'Задача успешно сдана в срок.';
    submitBtn.className = 'btn btn-success'; submitBtn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Выполнено`; submitBtn.disabled = true;
  } else if (isOverdue) {
    submitCard.classList.remove('in-time');
    submitTitle.classList.remove('in-time');
    submitTitle.textContent = 'Сдача просроченной задачи';
    submitDesc.innerHTML = `Срок истёк <strong style="color:var(--red)">${fmtDate(task.deadline)}</strong>. Необходима объяснительная.`;
    submitBtn.className = 'btn btn-danger'; submitBtn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Сдать с объяснительной`; submitBtn.disabled = false;
    submitBtn.onclick = () => openModal();
  } else {
    submitCard.classList.add('in-time');
    submitTitle.classList.add('in-time');
    submitTitle.textContent = 'Сдать задачу';
    submitDesc.textContent  = 'Прикрепите результат и отправьте на проверку директору.';
    submitBtn.className = 'btn btn-success'; submitBtn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Сдать выполненную задачу`; submitBtn.disabled = false;
    submitBtn.onclick = () => submitTask(task.id);
  }

  renderTimer(task);

  const dept = DEPARTMENTS.find(d => d.id === task.dept);
  const assignee = task.assignedTo || (dept?.name + ' (весь отдел)') || task.dept;

  document.getElementById('taskInfoList').innerHTML = [
    ['Автор',       `<span style="display:flex;align-items:center;gap:6px;justify-content:flex-end;"><span class="avatar amber" style="width:20px;height:20px;font-size:8px;flex-shrink:0;">${state.currentUser?.name?.slice(0,2).toUpperCase()||'АИ'}</span>${state.currentUser?.name?.split(' ')[0]||'Директор'}</span>`],
    ['Назначено',   assignee],
    ['Создана',     fmtDate(task.created)],
    ['Дедлайн',     `<span class="${isOverdue?'info-val red':''}">${fmtDate(task.deadline)}</span>`],
    ['Сообщений',   task.messages.length],
    ['Исполнители', task.members.length + ' чел.'],
  ].map(([k,v]) => `<div class="info-row"><span class="info-key">${k}</span><span class="info-val">${v}</span></div>`).join('');

  document.getElementById('taskMembersList').innerHTML = task.members.map(m => `
    <div class="member-row">
      <div class="avatar ${m.color}" style="width:34px;height:34px;font-size:11px;">${m.avatar}</div>
      <div class="member-details">
        <div class="member-name">${m.name}</div>
        <div class="member-role">${m.role}</div>
      </div>
      <div class="online-dot ${m.online?'online':'offline'}" title="${m.online?'Онлайн':'Офлайн'}"></div>
    </div>`
  ).join('');
}

/* ── ЧАТ ── */
function renderChat(task) {
  const container = document.getElementById('chatMessages');
  if (!container) return;
  if (task.messages.length === 0) {
    container.innerHTML = `<div style="text-align:center;padding:20px;color:var(--text3);font-size:13.5px;">Сообщений пока нет</div>`;
  } else {
    container.innerHTML = task.messages.map(msg => `
      <div class="msg ${msg.own?'own':''}">
        <div class="avatar ${msg.color}" style="width:30px;height:30px;font-size:10px;flex-shrink:0;">${msg.avatar}</div>
        <div class="msg-body">
          <div class="msg-header">
            <span class="msg-name" style="${msg.own?'color:var(--blue)':''}">${msg.author}${msg.own?' (Директор)':''}</span>
            <span class="msg-time">${msg.time}</span>
          </div>
          <div class="msg-text">${msg.text}</div>
        </div>
      </div>`
    ).join('');
  }
  container.scrollTop = container.scrollHeight;

  const inp = document.getElementById('chatInput');
  const btn = document.getElementById('chatSendBtn');
  const newBtn = btn.cloneNode(true); btn.parentNode.replaceChild(newBtn, btn);
  const newInp = inp.cloneNode(true); inp.parentNode.replaceChild(newInp, inp);

  function send() {
    const text = newInp.value.trim(); if (!text) return;
    const now = new Date();
    const user = state.currentUser;
    const av = user ? user.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase() : 'АИ';
    const role = user?.role === 'director' ? 'amber' : 'green';
    task.messages.push({ author: user?.name || 'Директор', avatar: av, color: role, time: `${now.getDate()} мар, ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`, text, own: user?.role === 'director' });
    newInp.value = '';
    renderChat(task);
  }

  newBtn.addEventListener('click', send);
  newInp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
}

/* ── ТАЙМЕР ── */
function renderTimer(task) {
  if (state.timerInterval) clearInterval(state.timerInterval);
  const timerCard  = document.getElementById('timerCard');
  const timerBig   = document.getElementById('timerBig');
  const timerSub   = document.getElementById('timerSub');
  const timerFill  = document.getElementById('timerFill');
  const submitBtn  = document.getElementById('timerSubmitBtn');
  const deadline = task.deadline.getTime();
  const created  = task.created.getTime();
  const total    = deadline - created;

  function update() {
    const now = Date.now(), diff = deadline - now, elapsed = Math.max(0, now - created);
    if (task.status === 'done') {
      timerCard.classList.remove('overdue');
      timerBig.className = 'timer-big'; timerBig.textContent = 'СДАНО';
      timerSub.textContent = 'Задача выполнена'; timerSub.className = 'timer-sub';
      timerFill.style.width = '100%'; timerFill.className = 'timer-fill';
      submitBtn.className = 'btn btn-success full-btn'; submitBtn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Выполнено`; submitBtn.disabled = true;
      clearInterval(state.timerInterval); return;
    }
    if (diff <= 0) {
      timerCard.classList.add('overdue');
      timerBig.className = 'timer-big overdue-text'; timerBig.textContent = 'ПРОСРОЧЕНО';
      timerSub.textContent = `+${fmtDiff(diff)} сверх срока`; timerSub.className = 'timer-sub red';
      timerFill.style.width = '100%'; timerFill.className = 'timer-fill red-fill';
      submitBtn.className = 'btn btn-danger full-btn'; submitBtn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Сдать с объяснительной`; submitBtn.onclick = () => openModal();
    } else {
      timerCard.classList.remove('overdue');
      const urgent = diff < 3600000;
      timerBig.className = `timer-big ${urgent?'urgent':''}`;
      timerBig.textContent = fmtDiff(diff);
      timerSub.textContent = `Дедлайн: ${fmtDate(task.deadline)}`; timerSub.className = 'timer-sub';
      timerFill.className = `timer-fill ${urgent?'red-fill':''}`;
      timerFill.style.width = `${Math.min(100,(elapsed/total)*100)}%`;
      submitBtn.className = 'btn btn-success full-btn'; submitBtn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Сдать задачу`; submitBtn.onclick = () => submitTask(task.id);
    }
  }
  update();
  state.timerInterval = setInterval(update, 1000);
}

/* ── СДАЧА ── */
function submitTask(taskId) {
  const task = getTask(taskId); if (!task) return;
  task.status = 'done';
  renderTaskDetail(taskId);
  showToast(`✅ Задача "${task.title.slice(0,30)}…" сдана!`, 'success');
  const badge = document.getElementById('tasksBadge');
  if (badge) badge.textContent = state.tasks.filter(t => t.status === 'overdue' || t.status === 'active').length;
}

/* ── ДЕПАРТАМЕНТЫ ── */
function renderDepartments() {
  const grid = document.getElementById('deptGrid'); if (!grid) return;
  grid.innerHTML = DEPARTMENTS.map((dept, i) => {
    if (dept.empty) return `
      <div class="dept-card empty" style="animation-delay:${i*0.06}s;border-top:3px dashed ${dept.color};">
        <div class="dept-card-header">
          <div class="dept-name" style="color:${dept.color};">${dept.icon} ${dept.name}</div>
          <div class="dept-count">0 сотр.</div>
        </div>
        <div style="text-align:center;padding:16px 0;font-size:13px;color:var(--text3);">Нет сотрудников</div>
        <button class="btn btn-outline btn-sm" style="width:100%;">Добавить</button>
      </div>`;
    const members   = EMPLOYEES.filter(e => e.dept === dept.id);
    const deptTasks = state.tasks.filter(t => t.dept === dept.id);
    const active  = deptTasks.filter(t => t.status === 'active').length;
    const overdue = deptTasks.filter(t => t.status === 'overdue').length;
    const done    = deptTasks.filter(t => t.status === 'done').length;
    return `
      <div class="dept-card" style="animation-delay:${i*0.06}s;border-top:3px solid ${dept.color};">
        <div class="dept-card-header">
          <div class="dept-name" style="color:${dept.color};">${dept.icon} ${dept.name}</div>
          <div class="dept-count">${members.length} сотр.</div>
        </div>
        <div class="dept-members-list">
          ${members.slice(0,4).map(m=>`<div class="dept-member-row"><div class="online-dot ${m.online?'online':'offline'}"></div><span>${m.name}</span></div>`).join('')}
          ${members.length>4?`<div class="dept-member-row" style="color:var(--text3);">+${members.length-4} ещё</div>`:''}
        </div>
        <div class="dept-task-stats">
          <div class="dept-task-stat"><div class="n" style="color:var(--blue);">${active}</div><div class="l">В работе</div></div>
          <div class="dept-task-stat"><div class="n" style="color:var(--red);">${overdue}</div><div class="l">Просрочено</div></div>
          <div class="dept-task-stat"><div class="n" style="color:var(--green);">${done}</div><div class="l">Выполнено</div></div>
        </div>
      </div>`;
  }).join('');
}

/* ── СОТРУДНИКИ ── */
function renderEmployees(filterDept = 'all', search = '') {
  const grid = document.getElementById('employeesGrid'); if (!grid) return;
  let emps = EMPLOYEES;
  if (filterDept !== 'all') emps = emps.filter(e => e.dept === filterDept);
  if (search) emps = emps.filter(e => e.name.toLowerCase().includes(search.toLowerCase()));
  if (emps.length === 0) { grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text3);">Не найдено</div>`; return; }
  grid.innerHTML = emps.map((emp, i) => {
    const dept = DEPARTMENTS.find(d => d.id === emp.dept);
    return `
      <div class="employee-card" style="animation-delay:${i*0.04}s;">
        <div class="emp-avatar avatar ${emp.color}">${emp.avatar}</div>
        <div class="emp-name">${emp.name}</div>
        <div class="emp-role">${emp.role}</div>
        <div class="emp-dept-chip">${dept?.name||emp.dept}</div>
        <div class="emp-status"><div class="online-dot ${emp.online?'online':'offline'}"></div>${emp.online?'Онлайн':'Офлайн'}</div>
      </div>`;
  }).join('');
}

/* ── УВЕДОМЛЕНИЯ ── */
function renderNotifications() {
  const list = document.getElementById('notifList'); if (!list) return;
  list.innerHTML = NOTIFICATIONS.map((n, i) => `
    <div class="notif-item ${n.unread?'unread':''}" style="animation-delay:${i*0.05}s;">
      <div class="notif-icon">${n.icon}</div>
      <div class="notif-body">
        <div class="notif-title">${n.title}</div>
        <div class="notif-text">${n.text}</div>
        <div class="notif-time">${n.time}</div>
      </div>
      ${n.unread?'<div style="width:8px;height:8px;background:var(--blue);border-radius:50%;flex-shrink:0;margin-top:4px;"></div>':''}
    </div>`
  ).join('');
  const badge = document.getElementById('notifBadge');
  if (badge) badge.textContent = '0';
}

/* ── ФОРМА СОЗДАНИЯ ── */
function initCreateForm() {
  const dl = document.getElementById('newTaskDeadline');
  if (dl && !dl.value) { dl.value = new Date(Date.now()+86400000).toISOString().slice(0,16); }

  document.querySelectorAll('.assign-type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.assign-type-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const type = btn.dataset.type;
      document.getElementById('deptSelectBlock').classList.toggle('hidden', type !== 'dept');
      document.getElementById('personSelectBlock').classList.toggle('hidden', type !== 'person');
    });
  });

  document.querySelectorAll('.dept-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.dept-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
    });
  });

  const zone  = document.getElementById('uploadZone');
  const input = document.getElementById('fileInput');
  if (zone && input) {
    zone.onclick = () => input.click();
    zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('drag-over'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
    zone.addEventListener('drop', e => { e.preventDefault(); zone.classList.remove('drag-over'); handleFiles(e.dataTransfer.files); });
    input.onchange = () => handleFiles(input.files);
  }

  const createBtn = document.getElementById('createTaskBtn');
  if (createBtn) createBtn.onclick = createTask;
}

function handleFiles(files) {
  const container = document.getElementById('attachedFiles');
  Array.from(files).forEach(file => {
    const row = document.createElement('div');
    row.className = 'attached-file';
    row.innerHTML = `<span>📄</span><span class="attached-file-name">${file.name}</span><span style="font-size:11.5px;color:var(--text3);">${(file.size/1024).toFixed(0)} КБ</span><button class="remove-file">✕</button>`;
    row.querySelector('.remove-file').onclick = () => row.remove();
    container.appendChild(row);
  });
}

function createTask() {
  const title    = document.getElementById('newTaskTitle').value.trim();
  const desc     = document.getElementById('newTaskDesc').value.trim();
  const deadline = document.getElementById('newTaskDeadline').value;
  if (!title)    { showToast('Введите заголовок', 'error'); return; }
  if (!desc)     { showToast('Введите описание', 'error'); return; }
  if (!deadline) { showToast('Укажите дедлайн', 'error'); return; }

  const typeBtn  = document.querySelector('.assign-type-btn.active');
  const type     = typeBtn?.dataset.type || 'dept';
  let assignedTo = null, dept = 'finance';
  if (type === 'dept') {
    dept = document.querySelector('.dept-option.selected')?.dataset.dept || 'finance';
  } else {
    const person = document.getElementById('personSelect').value;
    if (!person) { showToast('Выберите сотрудника', 'error'); return; }
    assignedTo = person;
  }

  const newTask = {
    id: state.tasks.length + 1, title, desc, status: 'active', dept, assignedTo,
    deadline: new Date(deadline), created: new Date(),
    file: { name: 'Нет файла', size: '' }, messages: [], members: [],
  };

  state.tasks.unshift(newTask);
  ['newTaskTitle','newTaskDesc','newTaskDeadline'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  document.getElementById('attachedFiles').innerHTML = '';
  showToast(`✅ Задача "${title.slice(0,30)}" создана!`, 'success');
  const badge = document.getElementById('tasksBadge');
  if (badge) badge.textContent = state.tasks.filter(t => t.status==='overdue'||t.status==='active').length;
  setTimeout(() => showScreen('dashboard'), 700);
}

/* ══════════════════════════════════════════
   МОДАЛКА
══════════════════════════════════════════ */

function openModal()  { document.getElementById('modalOverlay').classList.add('open'); }
function closeModal() { document.getElementById('modalOverlay').classList.remove('open'); }

/* ══════════════════════════════════════════
   DOMContentLoaded — инициализация
══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* Делегированные переходы по data-screen-btn */
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-screen-btn]');
    if (btn) showScreen(btn.dataset.screenBtn);
  });

  /* Гамбургер */
  document.getElementById('sidebarToggle').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });

  /* Закрыть сайдбар кликом вне */
  document.addEventListener('click', e => {
    const sb = document.getElementById('sidebar');
    if (sb.classList.contains('open') && !sb.contains(e.target) && !e.target.closest('#sidebarToggle')) sb.classList.remove('open');
  });

  /* Модалка */
  document.getElementById('modalCancel').addEventListener('click', closeModal);
  document.getElementById('modalSubmit').addEventListener('click', () => {
    closeModal();
    if (state.currentTaskId) submitTask(state.currentTaskId);
  });
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* Поиск сотрудников */
  const empSearch = document.getElementById('empSearch');
  const empFilter = document.getElementById('empDeptFilter');
  if (empSearch) empSearch.addEventListener('input',  () => renderEmployees(empFilter.value, empSearch.value));
  if (empFilter) empFilter.addEventListener('change', () => renderEmployees(empFilter.value, empSearch?.value||''));

  /* Сила пароля в реальном времени */
  const dirPass = document.getElementById('dirRegPass');
  const empPass = document.getElementById('empRegPass');
  if (dirPass) dirPass.addEventListener('input', () => checkPassStrength(dirPass.value, 'dirPassStrength'));
  if (empPass) empPass.addEventListener('input', () => checkPassStrength(empPass.value, 'empPassStrength'));

  /* Enter в полях логина */
  ['dirLoginPass','empLoginPass'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        if (id === 'dirLoginPass') loginDirector();
        else loginEmployee();
      }
    });
  });

  /* Показать экран выбора роли по умолчанию */
  showAuth('authRoleSelect');
});
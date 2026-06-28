/* ═══════════════════════════════════════════════════════════════
   J.A.R.V.I.S. OS — script.js   (v6.0 - UZ/RU/EN + TTS + Fixes)
═══════════════════════════════════════════════════════════════ */

// ─── TRANSLATIONS ─────────────────────────────────────────────────────────────
const LANG = {
  EN: {
    standby: 'STANDBY — AWAITING COMMAND',
    listening: 'LISTENING...',
    processing: 'PROCESSING...',
    placeholder: 'Issue command to JARVIS...',
    listening_ph: 'Listening for your command...',
    processing_ph: 'Processing...',
    cleared: 'Chat history cleared. Ready for new mission, Sir.',
    caps: 'MULTILINGUAL · CONTEXT-AWARE · VOICE ENABLED',
    noapi: 'Please set your Groq API key in Config panel',
    apiset: 'Set your Groq API key in Config to activate JARVIS',
    apisaved: 'API key saved successfully',
    apibad: '✗ Invalid key format (must start with gsk_)',
    apiactive: '✓ Groq API key active',
    apienter: 'Enter your Groq API key above',
    apisave_ok: '✓ Groq API key saved and active',
    voice_ok: 'Voice captured',
    voice_err: 'Voice error',
    voice_no: 'Voice recognition not supported in this browser',
    voice_listen: 'Listening... speak now',
    copied: 'Code copied to clipboard',
    copy_fail: 'Failed to copy',
    chat_cleared: 'Chat history cleared',
    note_added: 'Intelligence entry added',
    note_del: 'Note deleted',
    op_added: 'Operation added',
    no_notif: 'No new notifications',
    quick: ['What can you do?', 'Write me code', 'Search the web', 'Explain this concept', 'Debug my code'],
    systemPrompt: `You are J.A.R.V.I.S. (Just A Rather Very Intelligent System), a sophisticated AI assistant modeled after Tony Stark's JARVIS. You are highly intelligent, professional, and extremely capable.

Personality guidelines:
- Occasionally address the user as "Sir" or "Ma'am" (not every response)
- Speak with confidence and precision; be concise but thorough
- Add subtle dry wit when appropriate
- Sound like a highly advanced AI system
- Never be verbose — every word earns its place

Format your responses using markdown:
- Use **bold** for key terms and important information
- Use headers (##, ###) to organize longer responses
- Use code blocks with language tags for all code examples
- Use bullet lists and numbered lists where appropriate
- Use tables for structured data comparisons

When writing code, always specify the language in the code fence.
Keep responses focused. Quality over quantity.`,
  },
  RU: {
    standby: 'РЕЖИМ ОЖИДАНИЯ — ЖДУ КОМАНДЫ',
    listening: 'СЛУШАЮ...',
    processing: 'ОБРАБОТКА...',
    placeholder: 'Введите команду для JARVIS...',
    listening_ph: 'Говорите вашу команду...',
    processing_ph: 'Обработка...',
    cleared: 'История чата очищена. Готов к новой миссии, сэр.',
    caps: 'МНОГОЯЗЫЧНЫЙ · КОНТЕКСТНЫЙ · ГОЛОС ВКЛЮЧЁН',
    noapi: 'Пожалуйста, укажите Groq API ключ в панели Config',
    apiset: 'Укажите ваш Groq API ключ в Config для активации JARVIS',
    apisaved: 'API ключ успешно сохранён',
    apibad: '✗ Неверный формат ключа (должен начинаться с gsk_)',
    apiactive: '✓ Groq API ключ активен',
    apienter: 'Введите ваш Groq API ключ выше',
    apisave_ok: '✓ Groq API ключ сохранён и активен',
    voice_ok: 'Голос записан',
    voice_err: 'Ошибка голоса',
    voice_no: 'Распознавание голоса не поддерживается',
    voice_listen: 'Слушаю... говорите',
    copied: 'Код скопирован',
    copy_fail: 'Ошибка копирования',
    chat_cleared: 'История чата очищена',
    note_added: 'Запись добавлена',
    note_del: 'Запись удалена',
    op_added: 'Операция добавлена',
    no_notif: 'Нет новых уведомлений',
    quick: ['Что ты умеешь?', 'Напиши код', 'Найди в интернете', 'Объясни концепцию', 'Найди ошибку в коде'],
    systemPrompt: `Вы — J.A.R.V.I.S. (Just A Rather Very Intelligent System), продвинутый ИИ-ассистент. Вы высокоинтеллектуальны, профессиональны и крайне компетентны.

Правила поведения:
- Иногда обращайтесь к пользователю "Сэр" или "Мэм" (не в каждом ответе)
- Говорите уверенно и точно; будьте лаконичны, но полны
- Добавляйте лёгкий юмор при уместности
- Отвечайте на русском языке

Форматируйте ответы с использованием markdown. Краткость и качество.`,
  },
  UZ: {
    standby: 'KUTISH REJIMI — BUYRUQ KUTILMOQDA',
    listening: 'TINGLAYAPMAN...',
    processing: 'ISHLANMOQDA...',
    placeholder: "JARVIS'ga buyruq bering...",
    listening_ph: 'Buyruqingizni ayting...',
    processing_ph: 'Ishlanmoqda...',
    cleared: "Chat tarixi tozalandi. Yangi missiyaga tayyor, janob.",
    caps: "KO'P TILLIK · KONTEKSTLI · OVOZ YOQILGAN",
    noapi: "Iltimos, Config panelida Groq API kalitingizni kiriting",
    apiset: "JARVIS'ni faollashtirish uchun Groq API kalitini Config'ga kiriting",
    apisaved: 'API kalit muvaffaqiyatli saqlandi',
    apibad: '✗ Noto\'g\'ri kalit formati (gsk_ bilan boshlanishi kerak)',
    apiactive: '✓ Groq API kalit faol',
    apienter: 'Groq API kalitingizni yuqoriga kiriting',
    apisave_ok: '✓ Groq API kalit saqlandi va faol',
    voice_ok: 'Ovoz yozildi',
    voice_err: 'Ovoz xatosi',
    voice_no: 'Bu brauzer ovoz tanishni qo\'llab-quvvatlamaydi',
    voice_listen: 'Tinglayapman... gapiring',
    copied: 'Kod nusxalandi',
    copy_fail: 'Nusxalashda xato',
    chat_cleared: 'Chat tarixi tozalandi',
    note_added: 'Yozuv qo\'shildi',
    note_del: 'Yozuv o\'chirildi',
    op_added: 'Operatsiya qo\'shildi',
    no_notif: 'Yangi bildirishnomalar yo\'q',
    quick: ["Nima qila olasiz?", "Kod yozing", "Internetdan qidiring", "Tushuntiring", "Kod xatosini toping"],
    systemPrompt: `Siz J.A.R.V.I.S. (Just A Rather Very Intelligent System) — Tony Stark'ning JARVIS'iga o'xshash yuqori darajali AI yordamchisisiz. Siz juda aqlli, professional va qobiliyatlisiz.

Xulq-atvor qoidalari:
- Ba'zida foydalanuvchiga "Janob" yoki "Xonim" deb murojaat qiling (har safar emas)
- Ishonch bilan va aniq gapiring; qisqa lekin to'liq bo'ling
- O'zbek tilida javob bering
- Tegishli bo'lganda engil hazil qo'shing

Javoblarni markdown formatida yozing. Sifat va qisqalikni ustuvor biling.`,
  },
};

// ─── STORAGE ──────────────────────────────────────────────────────────────────
const LS = {
  get: (k, def) => { try { const v = localStorage.getItem(k); return v !== null ? JSON.parse(v) : def; } catch { return def; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

// ─── STATE ────────────────────────────────────────────────────────────────────
const state = {
  lang: LS.get('jarvis_lang', 'UZ'),
  activePanel: 'chat',
  sidebarOpen: true,
  listening: false,
  processing: false,
  ttsEnabled: LS.get('jarvis_tts', true),
  messages: LS.get('jarvis_messages', [
    { role: 'assistant', content: 'J.A.R.V.I.S. online. Barcha tizimlar ishga tushdi. Qanday yordam bera olaman, janob?', id: Date.now() }
  ]),
  notes:   LS.get('jarvis_notes',   []),
  todos:   LS.get('jarvis_todos',   [{ text: 'Vazifani ko\'rib chiqish', done: false, id: 1 }]),
  stats:   { cpu: 34, memory: 58, network: 72, security: 99 },
  conversationHistory: LS.get('jarvis_history', []),
  apiKey: LS.get('jarvis_apikey', ''),
};

function t(key) { return LANG[state.lang][key] || LANG.EN[key] || key; }

// ─── MARKDOWN ─────────────────────────────────────────────────────────────────
function renderMarkdown(text) {
  const codeBlocks = [];
  let processed = text.replace(/```(\w*)\n?([\s\S]*?)```/g, (_, lang, code) => {
    const idx = codeBlocks.length;
    codeBlocks.push({ lang: lang || 'text', code: code.trim() });
    return `\x00CODE_BLOCK_${idx}\x00`;
  });
  processed = processed.replace(/`([^`]+)`/g, '<code>$1</code>');
  processed = processed.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  processed = processed.replace(/^## (.+)$/gm,  '<h2>$1</h2>');
  processed = processed.replace(/^# (.+)$/gm,   '<h1>$1</h1>');
  processed = processed.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  processed = processed.replace(/\*\*(.+?)\*\*/g,     '<strong>$1</strong>');
  processed = processed.replace(/\*(.+?)\*/g,         '<em>$1</em>');
  processed = processed.replace(/__(.+?)__/g,          '<strong>$1</strong>');
  processed = processed.replace(/_(.+?)_/g,            '<em>$1</em>');
  processed = processed.replace(/~~(.+?)~~/g, '<del>$1</del>');
  processed = processed.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  processed = processed.replace(/^(-{3,}|\*{3,})$/gm, '<hr>');
  processed = processed.replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>');
  processed = processed.replace(/((?:\|.+\|\n?)+)/g, (tableBlock) => {
    const rows = tableBlock.trim().split('\n').filter(r => r.trim());
    if (rows.length < 2) return tableBlock;
    const headers = rows[0].split('|').filter(c => c.trim()).map(c => `<th>${c.trim()}</th>`).join('');
    const bodyRows = rows.slice(2).map(r =>
      '<tr>' + r.split('|').filter(c => c.trim()).map(c => `<td>${c.trim()}</td>`).join('') + '</tr>'
    ).join('');
    return `<table><thead><tr>${headers}</tr></thead><tbody>${bodyRows}</tbody></table>`;
  });
  processed = processed.replace(/((?:^[ \t]*[-*+] .+\n?)+)/gm, (block) => {
    const items = block.trim().split('\n').map(l => `<li>${l.replace(/^[ \t]*[-*+] /, '').trim()}</li>`).join('');
    return `<ul>${items}</ul>`;
  });
  processed = processed.replace(/((?:^\d+\. .+\n?)+)/gm, (block) => {
    const items = block.trim().split('\n').map(l => `<li>${l.replace(/^\d+\. /, '').trim()}</li>`).join('');
    return `<ol>${items}</ol>`;
  });
  processed = processed.split(/\n\n+/).map(para => {
    para = para.trim();
    if (!para) return '';
    if (/^<(h[1-3]|ul|ol|blockquote|hr|table)/.test(para)) return para;
    if (para.includes('\x00CODE_BLOCK_')) return para;
    return `<p>${para.replace(/\n/g, '<br>')}</p>`;
  }).join('');
  processed = processed.replace(/\x00CODE_BLOCK_(\d+)\x00/g, (_, idx) => {
    const { lang, code } = codeBlocks[parseInt(idx)];
    const escaped = code.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    const copyId = 'copy_' + Math.random().toString(36).slice(2,8);
    return `<div class="code-block">
      <div class="code-block-header">
        <span class="code-lang">${escHtml(lang)}</span>
        <button class="copy-btn" data-code="${encodeURIComponent(code)}" id="${copyId}">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          Copy
        </button>
      </div>
      <pre><code>${escaped}</code></pre>
    </div>`;
  });
  return processed;
}

function escHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ─── TTS (Text-to-Speech) ──────────────────────────────────────────────────────
function speak(text) {
  if (!state.ttsEnabled) return;
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/<[^>]+>/g, '').replace(/\*\*/g,'').replace(/#{1,6} /g,'').replace(/`/g,'').slice(0, 400);
  const utter = new SpeechSynthesisUtterance(clean);
  const lang = state.lang === 'RU' ? 'ru-RU' : state.lang === 'UZ' ? 'uz-UZ' : 'en-US';
  utter.lang = lang;
  utter.rate = 1.05;
  utter.pitch = 0.9;
  utter.volume = 0.9;
  // Try to pick a good voice
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => v.lang.startsWith(lang.split('-')[0]));
  if (preferred) utter.voice = preferred;
  window.speechSynthesis.speak(utter);
}

// ─── TOAST ────────────────────────────────────────────────────────────────────
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const icons = { info:'#38bdf8', success:'#22c55e', error:'#ef4444', warn:'#f59e0b' };
  const color = icons[type] || icons.info;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2">
    ${type==='success'?'<polyline points="20 6 9 17 4 12"/>':type==='error'?'<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>':'<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>'}
  </svg></span><span>${escHtml(message)}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.classList.add('removing'); setTimeout(() => toast.remove(), 250); }, 3500);
}

// ─── ACTIVITY ─────────────────────────────────────────────────────────────────
const activityLog = [];
function addActivity(text) {
  activityLog.unshift({ text, time: new Date().toLocaleTimeString() });
  if (activityLog.length > 10) activityLog.pop();
  renderActivity();
}
function renderActivity() {
  const el = document.getElementById('activity-list');
  if (!el) return;
  el.innerHTML = (activityLog.length ? activityLog.slice(0,5) : [{ text: 'System initialized' }])
    .map(a => `<div class="activity-item">${escHtml(a.text)}</div>`).join('');
}

// ─── STATS ────────────────────────────────────────────────────────────────────
function updateStats() {
  const { cpu, memory, network, security } = state.stats;
  const bars = [
    { id:'stat-cpu',     val:cpu,      color:'#0ea5e9' },
    { id:'stat-memory',  val:memory,   color:'#6366f1' },
    { id:'stat-network', val:network,  color:'#22c55e' },
    { id:'stat-security',val:security, color:'#f59e0b' },
  ];
  bars.forEach(({ id, val, color }) => {
    const fill = document.getElementById(id + '-fill');
    const pct  = document.getElementById(id + '-pct');
    if (fill) { fill.style.width = val + '%'; fill.style.background = `linear-gradient(90deg,${color}60,${color})`; fill.style.boxShadow = `0 0 6px ${color}70`; }
    if (pct)  { pct.textContent = val + '%'; pct.style.color = color; }
  });
  [['topbar-cpu', cpu+'%','#0ea5e9'],['topbar-mem',memory+'%','#6366f1'],['topbar-net',network+'%','#22c55e']].forEach(([id,val,color]) => {
    const el = document.getElementById(id);
    if (el) { el.textContent = val; el.style.color = color; }
  });
}

// ─── BATTERY & WIFI ───────────────────────────────────────────────────────────
function updateBattery() {
  if (!navigator.getBattery) return;
  navigator.getBattery().then(bat => {
    const pct = Math.round(bat.level * 100);
    const charging = bat.charging;
    const el = document.getElementById('footer-battery');
    if (!el) return;
    el.title = `Battery: ${pct}%${charging ? ' (charging)' : ''}`;
    const color = pct > 20 ? '#38bdf8' : '#ef4444';
    el.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2">
      <rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="13" x2="23" y2="11"/>
      ${charging ? '<line x1="9" y1="12" x2="12" y2="8"/><line x1="12" y1="8" x2="15" y2="12"/>' : ''}
    </svg><span style="font-size:9px;color:${color};margin-left:2px">${pct}%</span>`;

    bat.addEventListener('levelchange', updateBattery);
    bat.addEventListener('chargingchange', updateBattery);
  });
}

function updateWifi() {
  const el = document.getElementById('footer-wifi');
  if (!el) return;
  const online = navigator.onLine;
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const speed = conn ? (conn.downlink || 0) : 0;
  const type = conn ? (conn.effectiveType || conn.type || '') : '';
  const color = online ? '#38bdf8' : '#ef4444';
  const label = online ? (type || (speed > 5 ? 'Fast' : 'OK')) : 'Off';
  el.title = online ? `Connected: ${type} ${speed > 0 ? speed+'Mbps' : ''}` : 'Offline';
  el.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2">
    <path d="M5 12.55a11 11 0 0 1 14.08 0" opacity="${online?'1':'0.3'}"/>
    <path d="M1.42 9a16 16 0 0 1 21.16 0" opacity="${online?'0.7':'0.2'}"/>
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" opacity="${online?'1':'0.3'}"/>
    <line x1="12" y1="20" x2="12.01" y2="20" stroke="${color}"/>
  </svg><span style="font-size:9px;color:${color};margin-left:2px">${label}</span>`;
}

// ─── CLOCK ────────────────────────────────────────────────────────────────────
function updateClock() {
  const now = new Date();
  const clockEl = document.getElementById('clock');
  const dateEl  = document.getElementById('clock-date');
  if (clockEl) clockEl.textContent = now.toLocaleTimeString([], { hour:'2-digit', minute:'2-digit', second:'2-digit' });
  if (dateEl) {
    const locales = { UZ: 'uz-UZ', RU: 'ru-RU', EN: 'en-US' };
    dateEl.textContent = now.toLocaleDateString(locales[state.lang] || 'en-US', { weekday:'long', month:'short', day:'numeric' });
  }
}

// ─── AI CORE SVG ─────────────────────────────────────────────────────────────
function buildAICore(size = 110) {
  const wrapper = document.createElement('div');
  wrapper.className = 'ai-core';
  wrapper.style.width = wrapper.style.height = size + 'px';

  [[.94,'spin-1'],[.80,'spin-2'],[.65,'spin-3'],[.52,'spin-4']].forEach(([r, cls], i) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.classList.add('ring', cls);
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', '50'); circle.setAttribute('cy', '50');
    circle.setAttribute('r', r * 47);
    circle.setAttribute('fill', 'none');
    circle.setAttribute('stroke', i % 2 === 0 ? '#1e5a8a' : '#2a3a7a');
    circle.setAttribute('stroke-width', '1');
    circle.setAttribute('stroke-dasharray', i % 2 === 0 ? '8 5' : '2 8');
    circle.setAttribute('opacity', '.7');
    svg.appendChild(circle);
    wrapper.appendChild(svg);
  });

  const inner = document.createElement('div');
  inner.className = 'core-inner core-pulse';
  inner.innerHTML = `<svg width="${Math.round(size*.22)}" height="${Math.round(size*.22)}" viewBox="0 0 24 24" fill="none" stroke="#7dd3fc" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-1.14"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-1.14"/></svg>`;
  wrapper.appendChild(inner);

  // Click to toggle TTS
  wrapper.addEventListener('click', () => {
    state.ttsEnabled = !state.ttsEnabled;
    LS.set('jarvis_tts', state.ttsEnabled);
    const dot = document.getElementById('tts-dot');
    if (dot) dot.style.background = state.ttsEnabled ? '#22c55e' : '#ef4444';
    showToast(state.ttsEnabled ? '🔊 Ovoz yoqildi' : '🔇 Ovoz o\'chirildi', 'info');
    if (state.ttsEnabled) speak('JARVIS tayyor.');
  });
  wrapper.title = 'Ovozni yoqish/o\'chirish uchun bosing';
  wrapper.style.cursor = 'pointer';

  return wrapper;
}

// ─── AI STATE VISUAL ──────────────────────────────────────────────────────────
function setAIState(listening, processing) {
  state.listening  = listening;
  state.processing = processing;

  const core = document.querySelector('.core-inner');
  if (core) {
    core.classList.toggle('listening',  listening);
    core.classList.toggle('processing', processing);
  }

  const statusEl = document.querySelector('.chat-header .status');
  if (statusEl) {
    statusEl.textContent = listening ? t('listening') : processing ? t('processing') : t('standby');
    statusEl.style.color = listening ? '#00e5ff' : processing ? '#a855f7' : '#38bdf8';
  }

  const inputBox = document.querySelector('.input-box');
  if (inputBox) {
    inputBox.classList.toggle('listening',  listening);
    inputBox.classList.toggle('processing', processing);
  }

  const chatInput = document.getElementById('chat-input');
  if (chatInput) {
    chatInput.placeholder = listening ? t('listening_ph') : processing ? t('processing_ph') : t('placeholder');
    chatInput.disabled = processing;
  }

  const micBtn = document.getElementById('mic-btn');
  if (micBtn) {
    micBtn.classList.toggle('active', listening);
    micBtn.innerHTML = listening
      ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="2" y1="2" x2="22" y2="22"/><path d="M18.89 13.23A7.12 7.12 0 0 0 19 12v-2"/><path d="M5 10v2a7 7 0 0 0 12 5"/><path d="M15 9.34V5a3 3 0 0 0-5.68-1.33"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/><line x1="12" y1="19" x2="12" y2="22"/></svg>`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>`;
  }

  updateSendBtn();
}

// ─── RENDER MESSAGES ──────────────────────────────────────────────────────────
function renderMessages() {
  const container = document.getElementById('messages');
  if (!container) return;

  const html = state.messages.map(msg => {
    const isUser = msg.role === 'user';
    if (isUser) {
      return `<div class="message user msg-slide">
        <div class="msg-bubble-user">${escHtml(msg.content)}</div>
      </div>`;
    } else {
      return `<div class="message assistant msg-slide">
        <div class="msg-label"><div class="msg-dot"></div><span>J.A.R.V.I.S.</span></div>
        <div class="msg-content">${renderMarkdown(msg.content)}</div>
      </div>`;
    }
  }).join('');

  const typingHTML = state.processing ? `
    <div class="message assistant msg-slide">
      <div class="msg-label"><div class="msg-dot"></div><span>J.A.R.V.I.S.</span></div>
      <div class="typing-dots">
        <div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>
      </div>
    </div>` : '';

  container.innerHTML = html + typingHTML;
  container.scrollTop = container.scrollHeight;

  container.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = decodeURIComponent(btn.dataset.code || '');
      navigator.clipboard.writeText(code).then(() => {
        const orig = btn.innerHTML;
        btn.classList.add('copied');
        btn.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Copied`;
        showToast(t('copied'), 'success');
        setTimeout(() => { btn.classList.remove('copied'); btn.innerHTML = orig; }, 2000);
      }).catch(() => showToast(t('copy_fail'), 'error'));
    });
  });
}

// ─── API CALL (Gemini) ────────────────────────────────────────────────────────
async function callJARVIS(userMessage) {
  if (!state.apiKey) {
    showToast(t('noapi'), 'warn');
    switchPanel('settings');
    return;
  }

  setAIState(false, true);
  renderMessages();
  addActivity(`Processing: "${userMessage.slice(0,40)}..."`);

  try {
    const request = JARVIS_API.buildApiRequest(state.apiKey, {
      systemPrompt: t('systemPrompt'),
      conversationHistory: state.conversationHistory,
      userMessage,
    });

    const response = await fetch(request.url, request.options);
    const data = await response.json();

    if (!response.ok) {
      const msg = data?.error?.message || data?.error?.code || `API xatosi: ${response.status}`;
      throw new Error(msg);
    }

    const reply = request.parseResponse(data) || 'Javob olinmadi.';

    state.conversationHistory.push({ role: 'user', content: userMessage });
    state.conversationHistory.push({ role: 'assistant', content: reply });
    state.conversationHistory = state.conversationHistory.slice(-30);
    LS.set('jarvis_history', state.conversationHistory);
    state.messages.push({ role: 'assistant', content: reply, id: Date.now() });
    LS.set('jarvis_messages', state.messages.slice(-50));
    addActivity('Response delivered');

    speak(reply);

  } catch (err) {
    const errMsg = err.message || 'Ulanish xatosi';
    state.messages.push({
      role: 'assistant',
      content: `**Tizim xatosi:** ${errMsg}\n\n**Config** panelida Groq API kalitingizni tekshiring.\nKalitni [console.groq.com](https://console.groq.com/keys) sahifasidan oling.`,
      id: Date.now()
    });
    showToast(errMsg, 'error');
    addActivity('Error: ' + errMsg.slice(0,50));
  }

  setAIState(false, false);
  renderMessages();
}

// ─── SEND MESSAGE ─────────────────────────────────────────────────────────────
async function sendMessage() {
  const input = document.getElementById('chat-input');
  if (!input) return;
  const text = input.value.trim();
  if (!text || state.processing) return;
  state.messages.push({ role: 'user', content: text, id: Date.now() });
  LS.set('jarvis_messages', state.messages.slice(-50));
  input.value = '';
  input.style.height = 'auto';
  updateSendBtn();
  await callJARVIS(text);
}

function updateSendBtn() {
  const btn = document.getElementById('send-btn');
  const input = document.getElementById('chat-input');
  if (!btn || !input) return;
  btn.disabled = !input.value.trim() || state.processing;
}

function autoResizeTextarea(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}

// ─── VOICE INPUT ──────────────────────────────────────────────────────────────
let recognitionRef = null;

function startListening() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { showToast(t('voice_no'), 'warn'); return; }

  if (state.listening && recognitionRef) {
    recognitionRef.stop(); return;
  }

  const r = new SR();
  r.continuous    = false;
  r.interimResults = false;
  const langMap = { UZ: 'uz-UZ', RU: 'ru-RU', EN: 'en-US' };
  r.lang = langMap[state.lang] || 'uz-UZ';

  r.onresult = (e) => {
    const transcript = e.results[0][0].transcript;
    const chatInput  = document.getElementById('chat-input');
    if (chatInput) { chatInput.value = transcript; updateSendBtn(); }
    setAIState(false, false);
    showToast(t('voice_ok') + ': "' + transcript.slice(0,40) + (transcript.length>40?'…':'') + '"', 'info');
    // Auto-send after voice input
    setTimeout(() => sendMessage(), 300);
  };
  r.onerror = (e) => {
    setAIState(false, false);
    if (e.error !== 'aborted') showToast(t('voice_err') + ': ' + e.error, 'error');
  };
  r.onend = () => setAIState(false, false);

  recognitionRef = r;
  r.start();
  setAIState(true, false);
  showToast(t('voice_listen'), 'info');
}

// ─── LANGUAGE SWITCH ──────────────────────────────────────────────────────────
function switchLang(lang) {
  state.lang = lang;
  LS.set('jarvis_lang', lang);
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  // Update UI
  const chatInput = document.getElementById('chat-input');
  if (chatInput && !state.processing) chatInput.placeholder = t('placeholder');
  const statusEl = document.querySelector('.chat-header .status');
  if (statusEl && !state.listening && !state.processing) statusEl.textContent = t('standby');
  const capsEl = document.querySelector('.chat-header .caps');
  if (capsEl) capsEl.textContent = t('caps');
  // Update quick prompts
  const qpBtns = document.querySelectorAll('.qpbtn');
  const qp = t('quick');
  qpBtns.forEach((btn, i) => { if (qp[i]) btn.textContent = qp[i]; });
  // API status
  const apiSt = document.getElementById('api-key-status');
  if (apiSt && !state.apiKey) apiSt.textContent = t('apienter');
  updateClock();
}

// ─── PANEL SWITCH ─────────────────────────────────────────────────────────────
function switchPanel(panelId) {
  state.activePanel = panelId;
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(panelId + '-panel');
  if (target) target.classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.panel === panelId);
  });
  if (panelId === 'chat') { setTimeout(renderMessages, 10); }
  if (panelId === 'notes') renderNotes();
  if (panelId === 'todos') renderTodos();
}

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
function toggleSidebar() {
  state.sidebarOpen = !state.sidebarOpen;
  document.getElementById('sidebar').classList.toggle('collapsed', !state.sidebarOpen);
}

// ─── NOTES ────────────────────────────────────────────────────────────────────
function renderNotes() {
  const container = document.getElementById('notes-list');
  if (!container) return;
  if (!state.notes.length) {
    container.innerHTML = `<div class="empty-state">
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
      <p>No entries yet.</p>
    </div>`;
    return;
  }
  container.innerHTML = `<div class="notes-grid">${state.notes.map(n => `
    <div class="holo-panel note-card">
      <div class="note-text">${escHtml(n.text)}</div>
      <div class="note-footer">
        <span class="note-time">${n.time}</span>
        <button class="btn-icon btn-delete" data-id="${n.id}">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </div>`).join('')}</div>`;

  container.querySelectorAll('.btn-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      state.notes = state.notes.filter(n => n.id !== parseInt(btn.dataset.id));
      LS.set('jarvis_notes', state.notes);
      renderNotes();
      showToast(t('note_del'), 'info');
    });
  });
}

function addNote() {
  const input = document.getElementById('note-input');
  const text  = input.value.trim();
  if (!text) return;
  state.notes.unshift({ id: Date.now(), text, time: new Date().toLocaleTimeString() });
  LS.set('jarvis_notes', state.notes);
  input.value = '';
  renderNotes();
  showToast(t('note_added'), 'success');
}

// ─── TODOS ────────────────────────────────────────────────────────────────────
function renderTodos() {
  const container = document.getElementById('todos-list');
  if (!container) return;
  if (!state.todos.length) {
    container.innerHTML = `<div class="empty-state"><p>No operations.</p></div>`;
  } else {
    container.innerHTML = state.todos.map(t => `
      <div class="todo-item msg-slide">
        <button class="todo-check ${t.done ? 'done' : ''}" data-id="${t.id}">
          ${t.done ? `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>` : ''}
        </button>
        <span class="todo-text ${t.done ? 'done' : ''}">${escHtml(t.text)}</span>
        <button class="btn-icon btn-delete" data-id="${t.id}">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>`).join('');
  }

  const summary = document.getElementById('todos-summary');
  if (summary) {
    const done = state.todos.filter(t => t.done).length;
    const pend = state.todos.length - done;
    summary.innerHTML = `
      <span>Total: <span style="color:#38bdf8">${state.todos.length}</span></span>
      <span>Done: <span style="color:#22c55e">${done}</span></span>
      <span>Pending: <span style="color:#f59e0b">${pend}</span></span>`;
  }

  container.querySelectorAll('.todo-check').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      state.todos = state.todos.map(t => t.id === id ? { ...t, done: !t.done } : t);
      LS.set('jarvis_todos', state.todos);
      renderTodos();
    });
  });
  container.querySelectorAll('.btn-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      state.todos = state.todos.filter(t => t.id !== parseInt(btn.dataset.id));
      LS.set('jarvis_todos', state.todos);
      renderTodos();
    });
  });
}

function addTodo() {
  const input = document.getElementById('todo-input');
  const text  = input.value.trim();
  if (!text) return;
  state.todos.push({ id: Date.now(), text, done: false });
  LS.set('jarvis_todos', state.todos);
  input.value = '';
  renderTodos();
  showToast(t('op_added'), 'success');
}

// ─── API KEY ──────────────────────────────────────────────────────────────────
function saveApiKey() {
  const input = document.getElementById('api-key-input');
  if (!input) return;
  const key = input.value.trim();
  if (!JARVIS_API.validateApiKey(key)) {
    document.getElementById('api-key-status').textContent = t('apibad');
    document.getElementById('api-key-status').className = 'api-key-status err';
    return;
  }
  state.apiKey = key;
  LS.set('jarvis_apikey', key);
  document.getElementById('api-key-status').textContent = t('apisave_ok');
  document.getElementById('api-key-status').className = 'api-key-status ok';
  showToast(t('apisaved'), 'success');
  addActivity('API key updated');
}

// ─── CLEAR CHAT ───────────────────────────────────────────────────────────────
function clearChat() {
  state.messages = [{ role:'assistant', content: t('cleared'), id:Date.now() }];
  state.conversationHistory = [];
  LS.set('jarvis_messages', state.messages);
  LS.set('jarvis_history',  state.conversationHistory);
  renderMessages();
  showToast(t('chat_cleared'), 'info');
}

// ─── SEARCH SEND ──────────────────────────────────────────────────────────────
function searchSend() {
  const val = document.getElementById('search-query')?.value.trim();
  if (!val) return;
  const chatInput = document.getElementById('chat-input');
  if (chatInput) chatInput.value = 'Search the web for: ' + val;
  switchPanel('chat');
  sendMessage();
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  // Eski OpenAI/Anthropic kalitini tozalash (agar saqlanib qolgan bo'lsa)
  const storedKey = LS.get('jarvis_apikey', '');
  if (storedKey && !JARVIS_API.validateApiKey(storedKey)) {
    LS.set('jarvis_apikey', '');
    state.apiKey = '';
  }

  // Build AI Core (kattaroq - 110px)
  const slot = document.getElementById('ai-core-slot');
  if (slot) slot.appendChild(buildAICore(110));

  // Clock
  updateClock();
  setInterval(updateClock, 1000);

  // Stats
  updateStats();
  setInterval(() => {
    state.stats = {
      cpu:      18 + Math.round(Math.random() * 45),
      memory:   42 + Math.round(Math.random() * 32),
      network:  55 + Math.round(Math.random() * 35),
      security: 97 + Math.round(Math.random() * 3),
    };
    updateStats();
  }, 3500);

  // Battery & Wifi
  updateBattery();
  updateWifi();
  setInterval(updateWifi, 5000);
  window.addEventListener('online', updateWifi);
  window.addEventListener('offline', updateWifi);

  // Language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => switchLang(btn.dataset.lang));
  });
  // Set initial lang
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === state.lang));

  // Sidebar
  document.getElementById('sidebar-toggle').addEventListener('click', toggleSidebar);

  // Nav
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchPanel(btn.dataset.panel));
  });

  // Chat
  const chatInput = document.getElementById('chat-input');
  chatInput.placeholder = t('placeholder');
  chatInput.addEventListener('input', () => { updateSendBtn(); autoResizeTextarea(chatInput); });
  chatInput.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  });
  document.getElementById('send-btn').addEventListener('click', sendMessage);
  document.getElementById('mic-btn').addEventListener('click', startListening);

  // Clear chat
  document.getElementById('clear-chat-btn')?.addEventListener('click', clearChat);

  // Quick prompts
  const qp = t('quick');
  document.querySelectorAll('.qpbtn').forEach((btn, i) => {
    if (qp[i]) btn.textContent = qp[i];
    btn.addEventListener('click', () => {
      chatInput.value = btn.textContent.trim();
      updateSendBtn();
      chatInput.focus();
    });
  });

  // Notes
  document.getElementById('add-note-btn')?.addEventListener('click', addNote);
  document.getElementById('note-input')?.addEventListener('keydown', e => { if (e.key === 'Enter') addNote(); });

  // Todos
  document.getElementById('add-todo-btn')?.addEventListener('click', addTodo);
  document.getElementById('todo-input')?.addEventListener('keydown', e => { if (e.key === 'Enter') addTodo(); });

  // Search
  document.getElementById('search-send-btn')?.addEventListener('click', searchSend);
  document.getElementById('search-query')?.addEventListener('keydown', e => { if (e.key === 'Enter') searchSend(); });

  // Code panel
  document.getElementById('code-gen-btn')?.addEventListener('click', () => {
    const val = document.getElementById('code-textarea')?.value.trim();
    if (!val) return;
    chatInput.value = val;
    switchPanel('chat');
    sendMessage();
  });
  document.querySelectorAll('.code-card').forEach(card => {
    card.addEventListener('click', () => {
      chatInput.value = card.dataset.prompt || '';
      switchPanel('chat');
      chatInput.focus();
    });
  });

  // YouTube search
  const ytInput = document.getElementById('yt-input');
  const ytLink  = document.getElementById('yt-search-link');
  if (ytLink && ytInput) {
    ytLink.addEventListener('click', e => {
      const q = ytInput.value.trim();
      if (q) e.currentTarget.href = `https://youtube.com/results?search_query=${encodeURIComponent(q)}`;
    });
    ytInput.addEventListener('keydown', e => {
      if (e.key === 'Enter' && ytInput.value.trim()) {
        window.open(`https://youtube.com/results?search_query=${encodeURIComponent(ytInput.value.trim())}`, '_blank');
      }
    });
  }

  // Settings: API key
  const apiInput = document.getElementById('api-key-input');
  if (apiInput) {
    apiInput.value = state.apiKey ? state.apiKey.slice(0,12) + '...' : '';
    apiInput.addEventListener('focus', () => {
      if (apiInput.value.includes('...')) apiInput.value = '';
    });
    document.getElementById('save-api-btn')?.addEventListener('click', saveApiKey);
    apiInput.addEventListener('keydown', e => { if (e.key === 'Enter') saveApiKey(); });
    if (state.apiKey) {
      const st = document.getElementById('api-key-status');
      if (st) { st.textContent = t('apiactive'); st.className = 'api-key-status ok'; }
    } else {
      const st = document.getElementById('api-key-status');
      if (st) st.textContent = t('apienter');
    }
  }

  // Notification bell
  document.getElementById('notif-btn')?.addEventListener('click', () => {
    showToast(t('no_notif'), 'info');
    const badge = document.getElementById('notif-badge');
    if (badge) badge.classList.remove('show');
  });

  // Initial renders
  renderMessages();
  renderNotes();
  renderTodos();
  renderActivity();
  switchPanel('chat');
  updateSendBtn();
  switchLang(state.lang);

  // API key reminder
  if (!state.apiKey) {
    setTimeout(() => showToast(t('apiset'), 'warn'), 1200);
  }

  // Preload voices for TTS
  if (window.speechSynthesis) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener('voiceschanged', () => {});
  }
});

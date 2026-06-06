/**
 * Shared sidebar & layout builder
 * Each page calls buildLayout(config) to construct the app shell
 */

'use strict';

const COLORS = {
  paciente:   { primary: '#5B3FA8', soft: '#EDE8F8', label: 'Paciente', avatar_bg: '#5B3FA8' },
  estudante:  { primary: '#2B85D4', soft: '#EAF3FD', label: 'Estudante', avatar_bg: '#2B85D4' },
  supervisor: { primary: '#1BA87A', soft: '#EAFAF4', label: 'Supervisor', avatar_bg: '#1BA87A' },
  tecnico:    { primary: '#E8A020', soft: '#FEF5E7', label: 'Técnico', avatar_bg: '#E8A020' },
};

function icon(name, size=16) {
  const icons = {
    home: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    user: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    users: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    calendar: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    file: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    bell: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    message: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    history: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="12 8 12 12 14 14"/><path d="M3.05 11a9 9 0 1 1 .5 4M3 20v-5h5"/></svg>`,
    settings: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    edit: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
    clipboard: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>`,
    eye: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    send: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
    paperclip: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`,
    plus: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    search: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    x: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    menu: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    shield: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    activity: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    chart: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    user_plus: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>`,
    book: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    arrow_left: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    brain: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.44-4.66z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.44-4.66z"/></svg>`,
    check: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    filter: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`,
    download: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    log_out: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  };
  return icons[name] || '';
}

/**
 * Build the full app shell layout
 * @param {Object} config
 * @param {string} config.role - 'paciente' | 'estudante' | 'supervisor' | 'tecnico'
 * @param {string} config.userName - Display name
 * @param {string} config.pageTitle - Current page title
 * @param {Array}  config.navItems - [{icon, label, href, badge?}]
 * @param {string} config.contentHtml - Inner page HTML
 * @param {string} [config.backPath] - Path to index.html
 */
function buildLayout(config) {
  const colors = COLORS[config.role];
  const backPath = config.backPath || '../../index.html';
  const initial = (config.userName || '').charAt(0).toUpperCase();

  document.documentElement.style.setProperty('--clr-primary', colors.primary);
  document.documentElement.style.setProperty('--clr-primary-pale', colors.soft);

  const navHtml = config.navItems.map(item => `
    <a href="${item.href}" class="nav-item${item.active ? ' active' : ''}">
      ${icon(item.icon)}
      <span>${item.label}</span>
      ${item.badge ? `<span class="badge">${item.badge}</span>` : ''}
    </a>
  `).join('');

  document.body.innerHTML = `
    <div class="sidebar-overlay"></div>
    <div class="app-shell">
      <aside class="sidebar">
        <div class="sidebar-logo">
          <div class="logo-mark">
            <div class="logo-icon">${icon('brain', 20)}</div>
            <div class="logo-text">
              <strong>Prontuário</strong>
              <span>Eletrônico</span>
            </div>
          </div>
        </div>

        <a href="${backPath}" class="back-home">
          ${icon('arrow_left', 13)}
          Trocar perfil
        </a>

        <div class="sidebar-section">
          <div class="sidebar-section-label">Menu</div>
          ${navHtml}
        </div>

        <div class="sidebar-footer">
          <div class="user-chip">
            <div class="user-avatar" style="background:${colors.primary}">${initial}</div>
            <div class="user-info">
              <strong>${config.userName}</strong>
              <span>${colors.label}</span>
            </div>
          </div>
        </div>
      </aside>

      <header class="topbar">
        <div class="topbar-left">
          <button class="menu-toggle" aria-label="Menu">${icon('menu', 20)}</button>
          <div>
            <div class="page-title">${config.pageTitle}</div>
          </div>
        </div>
        <div class="topbar-right">
          <button class="btn-icon" title="Notificações" onclick="window.location.href='notificacoes.html'">
            ${icon('bell', 18)}
            <span class="notif-dot"></span>
          </button>
          <button class="btn-icon" title="Mensagens" onclick="window.location.href='mensagens.html'">
            ${icon('message', 18)}
          </button>
          <div class="user-avatar avatar-md" style="background:${colors.primary};cursor:pointer" title="${config.userName}">${initial}</div>
        </div>
      </header>

      <main class="main-content fade-in" id="main-content">
        ${config.contentHtml}
      </main>
    </div>
  `;

  const toggle = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  if (toggle && sidebar && overlay) {
    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay.classList.toggle('open');
    });
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
    });
  }

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      const wrapper = btn.closest('.tabs-wrapper');
      (wrapper || document).querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      (wrapper || document).querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = (wrapper || document).querySelector(`[data-panel="${target}"]`);
      if (panel) panel.classList.add('active');
    });
  });

  document.querySelectorAll('[data-modal-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      const m = document.getElementById(btn.dataset.modalOpen);
      if (m) m.classList.add('open');
    });
  });
  document.querySelectorAll('[data-modal-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      const m = document.getElementById(btn.dataset.modalClose);
      if (m) m.classList.remove('open');
    });
  });
  document.querySelectorAll('.modal-backdrop').forEach(b => {
    b.addEventListener('click', e => { if (e.target === b) b.classList.remove('open'); });
  });
}

// Toast
function showToast(msg, type = 'success') {
  let c = document.getElementById('toast-c');
  if (!c) {
    c = document.createElement('div');
    c.id = 'toast-c';
    c.style.cssText = 'position:fixed;top:20px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:8px;';
    document.body.appendChild(c);
  }
  const colors = { success: '#1BA87A', danger: '#D63B3B', warning: '#E8A020', info: '#2B85D4' };
  const t = document.createElement('div');
  t.style.cssText = `background:${colors[type]||colors.success};color:#fff;padding:12px 20px;border-radius:10px;font-size:13.5px;font-weight:600;font-family:var(--font-sans);box-shadow:0 4px 20px rgba(0,0,0,0.2);animation:fadeIn 0.3s ease;max-width:320px;`;
  t.textContent = msg;
  c.appendChild(t);
  setTimeout(() => { t.style.opacity='0'; t.style.transition='opacity 0.3s'; setTimeout(()=>t.remove(),300); }, 3500);
}

// Calendar
function renderCalendar(el, opts={}) {
  if (!el) return;
  const now = new Date();
  let year = opts.year || now.getFullYear();
  let month = opts.month !== undefined ? opts.month : now.getMonth();
  const events = opts.events || [];
  const today = now.getDate();
  const months = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
  const days = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
  const first = new Date(year, month, 1).getDay();
  const dim = new Date(year, month+1, 0).getDate();
  const dip = new Date(year, month, 0).getDate();

  el.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
      <button class="btn btn-ghost btn-sm" id="cal-prev" style="padding:6px 8px;">${icon('arrow_left',16)}</button>
      <span style="font-size:14px;font-weight:700;color:var(--clr-text)">${months[month]} ${year}</span>
      <button class="btn btn-ghost btn-sm" id="cal-next" style="padding:6px 8px;transform:scaleX(-1);">${icon('arrow_left',16)}</button>
    </div>
    <div class="cal-grid">
      ${days.map(d=>`<div class="cal-day-name">${d}</div>`).join('')}
      ${Array.from({length:first},(_,i)=>`<div class="cal-day other-month">${dip-first+i+1}</div>`).join('')}
      ${Array.from({length:dim},(_,i)=>{
        const d=i+1, isT=d===today&&month===now.getMonth()&&year===now.getFullYear(), hasE=events.includes(d);
        return `<div class="cal-day${isT?' today':''}${hasE?' has-event':''}" data-day="${d}">${d}</div>`;
      }).join('')}
      ${Array.from({length:42-first-dim},(_,i)=>`<div class="cal-day other-month">${i+1}</div>`).join('')}
    </div>`;

  el.querySelector('#cal-prev').onclick = () => { month--; if(month<0){month=11;year--;} renderCalendar(el,{...opts,year,month}); };
  el.querySelector('#cal-next').onclick = () => { month++; if(month>11){month=0;year++;} renderCalendar(el,{...opts,year,month}); };
  el.querySelectorAll('.cal-day:not(.other-month)').forEach(d => {
    d.onclick = () => {
      el.querySelectorAll('.cal-day').forEach(x=>x.classList.remove('selected'));
      d.classList.add('selected');
      if(opts.onSelect) opts.onSelect(+d.dataset.day, month, year);
    };
  });
}

async function loadJSON(path) {
  const r = await fetch(path);
  return r.json();
}

function formatDate(s) {
  return new Date(s).toLocaleDateString('pt-BR');
}
function timeAgo(s) {
  const diff = (Date.now() - new Date(s)) / 1000;
  if(diff<3600) return `Há ${Math.floor(diff/60)} min`;
  if(diff<86400) return `Há ${Math.floor(diff/3600)}h`;
  return `Há ${Math.floor(diff/86400)} dia(s)`;
}
function statusBadge(status) {
  const map = {
    'ativo':'success','triagem':'warning','aguardando':'info','encerrado':'muted',
    'agendada':'info','realizada':'success','cancelada':'danger',
    'pendente':'warning','aprovada':'success','revisao':'info',
    'baixo':'success','médio':'warning','alto':'danger',
    'normal':'muted','alta':'warning','urgente':'danger',
  };
  const labels = {
    'ativo':'Ativo','triagem':'Em Triagem','aguardando':'Aguardando','encerrado':'Encerrado',
    'agendada':'Agendada','realizada':'Realizada','cancelada':'Cancelada',
    'pendente':'Pendente','aprovada':'Aprovada','revisao':'Em Revisão',
    'baixo':'Baixo','médio':'Médio','alto':'Alto',
    'normal':'Normal','alta':'Alta','urgente':'Urgente',
  };
  return `<span class="badge badge-${map[status]||'muted'}">${labels[status]||status}</span>`;
}

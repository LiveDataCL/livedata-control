/* ── Formatters ───────────────────────────────────────────── */
function formatCLP(n) {
  if (n == null) return '—';
  return '$' + Number(n).toLocaleString('es-CL');
}

function formatDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('es-CL', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
  });
}

function renderBadge(role) {
  const map = {
    owner:  ['badge-owner',  'Propietario'],
    admin:  ['badge-admin',  'Administrador'],
    barber: ['badge-barber', 'Colaborador'],
    staff:  ['badge-staff',  'Colaborador'],
  };
  const [cls, label] = map[role] || ['badge-staff', role];
  return `<span class="badge ${cls}">${label}</span>`;
}

function renderPriceTypeBadge(pt) {
  const map = {
    fixed:    ['badge-fixed',    'Fijo'],
    from:     ['badge-from',     'Desde'],
    variable: ['badge-variable', 'Variable'],
  };
  const [cls, label] = map[pt] || ['badge-fixed', pt || 'Fijo'];
  return `<span class="badge ${cls}">${label}</span>`;
}

/* ── Toast ────────────────────────────────────────────────── */
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(100%)';
    el.style.transition = 'opacity 0.3s, transform 0.3s';
    setTimeout(() => el.remove(), 300);
  }, 3500);
}

/* ── Modal ────────────────────────────────────────────────── */
function showModal(title, body, onConfirm, confirmLabel = 'Confirmar', danger = false) {
  const overlay = document.getElementById('modal-overlay');
  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-title">${title}</div>
      <div class="modal-body">${body}</div>
      <div class="modal-actions">
        <button class="btn btn-ghost" id="modal-cancel">Cancelar</button>
        <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" id="modal-confirm">
          ${confirmLabel}
        </button>
      </div>
    </div>`;
  overlay.classList.add('open');
  overlay.querySelector('#modal-cancel').onclick = () => overlay.classList.remove('open');
  overlay.querySelector('#modal-confirm').onclick = () => {
    overlay.classList.remove('open');
    onConfirm();
  };
}

/* ── Tenant colors ────────────────────────────────────────── */
function applyTenantColors(tenant) {
  if (!tenant) return;
  const r = document.documentElement;
  if (tenant.primary_color) r.style.setProperty('--color-primary', tenant.primary_color);
  if (tenant.accent_color)  r.style.setProperty('--color-accent',  tenant.accent_color);
}

/* ── Nav ──────────────────────────────────────────────────── */
const NAV_ITEMS = [
  { href: 'dashboard.html',    label: 'Dashboard',   icon: '⊞', roles: ['owner','admin','barber','staff'] },
  { href: 'services.html',     label: 'Servicios',   icon: '✦', roles: ['owner','admin'] },
  { href: 'team.html',         label: 'Equipo',       icon: '◉', roles: ['owner','admin'] },
  { href: 'commissions.html',  label: 'Comisiones',  icon: '◈', roles: ['owner'] },
  { href: 'reports.html',      label: 'Reportes',    icon: '▤', roles: ['owner','admin'] },
];

function buildNav() {
  const session    = getSession();
  const role       = session.role || 'staff';
  const page       = window.location.pathname.split('/').pop() || 'dashboard.html';
  const tenantName = sessionStorage.getItem('ld_tenant_name') || 'LiveData';
  const visible    = NAV_ITEMS.filter(i => i.roles.includes(role));

  /* sidebar */
  const sidebar = document.getElementById('sidebar');
  if (sidebar) {
    sidebar.innerHTML = `
      <div class="sidebar-logo">
        <div class="logo-mark">LiveData<span style="color:var(--color-accent)">.</span></div>
        <div class="logo-sub">${tenantName}</div>
      </div>
      <nav class="nav-section">
        ${visible.map(i => `
          <a href="${i.href}" class="nav-item${page === i.href ? ' active' : ''}">
            <span class="nav-icon">${i.icon}</span>
            ${i.label}
          </a>`).join('')}
      </nav>
      <div class="sidebar-footer">Control Panel v2</div>`;
  }

  /* topbar */
  const topbar = document.getElementById('topbar');
  if (topbar) {
    topbar.innerHTML = `
      <div class="topbar-left">${tenantName}</div>
      <div class="topbar-right">
        <div class="user-info">
          <span>${session.name || ''}</span>
          ${renderBadge(role)}
        </div>
        <button class="btn btn-ghost btn-sm" onclick="logout()">Salir</button>
      </div>`;
  }

  /* bottom nav */
  const bnav = document.getElementById('bottom-nav');
  if (bnav) {
    bnav.innerHTML = `
      <div class="bottom-nav-items">
        ${visible.map(i => `
          <a href="${i.href}" class="bottom-nav-item${page === i.href ? ' active' : ''}">
            <span class="bnav-icon">${i.icon}</span>
            <span>${i.label}</span>
          </a>`).join('')}
      </div>`;
  }
}

/* ── Init page (call from every authenticated page) ───────── */
async function initPage(requiredRoles = []) {
  if (!checkAuth(requiredRoles)) return false;
  try {
    const res = await API.getTenant();
    if (res.ok) {
      applyTenantColors(res.tenant);
      sessionStorage.setItem('ld_tenant_name', res.tenant.name);
    }
  } catch (_) {}
  buildNav();
  return true;
}

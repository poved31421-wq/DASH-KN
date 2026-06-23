/* ══════════════════════════════════════════════════════
   APP.JS — Controlador principal y rankings
   ══════════════════════════════════════════════════════ */

/* ════════════════════════════════════
   RENDER COMPLETO (llamado tras cada cambio de filtro)
   ════════════════════════════════════ */
function renderAll() {
  renderKPIs();
  renderCharts();
  renderRankings();
  renderTable();
  renderInsights();
}

/* ════════════════════════════════════
   RANKINGS
   ════════════════════════════════════ */
function renderRankings() {
  rkList('rk-clientes',    countBy(C.cliente));
  rkList('rk-conductores', countBy(C.conductor));
  rkList('rk-ciudades',    countBy(C.ciudad));
  rkList('rk-remitentes',  countBy(C.remitente));
}

function rkList(containerId, counts) {
  const el = document.getElementById(containerId);
  if (!el) return;

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const max    = sorted[0]?.[1] || 1;
  const medals = ['g', 's', 'b'];

  if (!sorted.length) {
    el.innerHTML = '<div class="empty"><i class="fa-solid fa-inbox"></i>Sin datos</div>';
    return;
  }

  el.innerHTML = sorted.map(([name, val], i) => `
    <div class="rki">
      <div class="rkn ${medals[i] || ''}">${i + 1}</div>
      <div class="rkname" title="${name}">${name || '—'}</div>
      <div class="rkbar-wrap">
        <div class="rkbar-bg">
          <div class="rkbar" style="width:${Math.round((val / max) * 100)}%"></div>
        </div>
        <div class="rkval">${val}</div>
      </div>
    </div>`).join('');
}

/* ════════════════════════════════════
   NAVEGACIÓN SIDEBAR
   ════════════════════════════════════ */
document.querySelectorAll('.ni').forEach(el => {
  el.addEventListener('click', () => {
    document.querySelectorAll('.ni').forEach(n => n.classList.remove('active'));
    el.classList.add('active');
    document.querySelectorAll('.pg').forEach(p => p.classList.remove('active'));
    document.getElementById('pg-' + el.dataset.pg).classList.add('active');
  });
});

document.getElementById('btn-toggle').addEventListener('click', () => {
  document.getElementById('sb').classList.toggle('col');
});

/* ════════════════════════════════════
   INICIALIZACIÓN
   ════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  // Fechas por defecto: últimos 90 días
  const today = new Date();
  const ago90 = new Date();
  ago90.setDate(ago90.getDate() - 90);
  document.getElementById('f-to').value   = today.toISOString().split('T')[0];
  document.getElementById('f-from').value = ago90.toISOString().split('T')[0];

  showLoader(false);

  // Si ya tiene URL guardada de sesiones anteriores → conectar directo
  if (appsScriptUrl) {
    document.getElementById('setup-modal').classList.add('hidden');
    loadFromAppsScript();
  }
  // Si no hay URL → el modal de configuración ya está visible en el HTML
});

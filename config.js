/* ══════════════════════════════════════════════════════
   INSIGHTS.JS — Hallazgos automáticos ejecutivos
   ══════════════════════════════════════════════════════ */

function renderInsights() {
  const d = filteredData;
  const n = d.length;

  if (!n) {
    document.getElementById('igrid').innerHTML =
      '<div class="empty"><i class="fa-solid fa-inbox"></i>Sin datos para analizar</div>';
    return;
  }

  // ── Métricas base ──
  const fin    = d.filter(r => /finaliz/i.test(g(r, C.estado))).length;
  const can    = d.filter(r => /cancel/i.test(g(r, C.estado))).length;
  const pen    = d.filter(r => /pendient/i.test(g(r, C.estado))).length;
  const proc   = d.filter(r => /proceso|curso/i.test(g(r, C.estado))).length;
  const snov   = d.filter(r => /sin novedad/i.test(g(r, C.novedad))).length;
  const tEntrg = d.filter(r => /entrega/i.test(g(r, C.tipo))).length;
  const tRec   = d.filter(r => /recoger/i.test(g(r, C.tipo))).length;
  const cum    = n > 0 ? Math.round((fin / n) * 100) : 0;

  // ── Tendencia (primera mitad vs segunda mitad) ──
  const sorted = [...d].sort((a, b) =>
    (parseFecha(g(a, C.fecha)) || 0) - (parseFecha(g(b, C.fecha)) || 0)
  );
  const half  = Math.floor(sorted.length / 2);
  const trend = half > 0
    ? Math.round(((sorted.slice(half).length - half) / half) * 100)
    : 0;

  // ── Rankings ──
  const topCli = topN(countBy(C.cliente),   3);
  const topCon = topN(countBy(C.conductor), 3);
  const topCiu = topN(countBy(C.ciudad),    3);
  const topNov = Object.entries(countBy(C.novedad))
    .filter(([k]) => !/sin novedad/i.test(k))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  // ── Tarjetas de insight ──
  const cards = [
    {
      ico: 'bl', fa: 'fa-gauge-high', ttl: 'Desempeño General',
      body: `<strong>${n}</strong> diligencias · Cumplimiento <strong>${cum}%</strong><br>
             Finalizadas: <strong>${fin}</strong> · Pendientes: <strong>${pen}</strong> ·
             En proceso: <strong>${proc}</strong> · Canceladas: <strong>${can}</strong>`
    },
    {
      ico: 'bl', fa: 'fa-truck-fast', ttl: 'Tipos de Servicio',
      body: `<strong>${tEntrg}</strong> entregas
             (${n > 0 ? Math.round((tEntrg / n) * 100) : 0}%) y
             <strong>${tRec}</strong> recogidas
             (${n > 0 ? Math.round((tRec / n) * 100) : 0}%) del total.`
    },
    {
      ico: 'gr', fa: 'fa-building', ttl: 'Top 3 Clientes',
      list: topCli.map(([name, val]) =>
        `<li><i class="fa-solid fa-chevron-right"></i><strong>${name}</strong>: ${val} diligencias</li>`)
    },
    {
      ico: 'gr', fa: 'fa-motorcycle', ttl: 'Top 3 Conductores',
      list: topCon.map(([name, val]) =>
        `<li><i class="fa-solid fa-chevron-right"></i><strong>${name}</strong>: ${val} diligencias</li>`)
    },
    {
      ico: 'bl', fa: 'fa-location-dot', ttl: 'Top 3 Ciudades',
      list: topCiu.map(([name, val]) =>
        `<li><i class="fa-solid fa-chevron-right"></i><strong>${name}</strong>: ${val} diligencias</li>`)
    },
    {
      ico: topNov.length > 0 ? 'ye' : 'gr',
      fa: 'fa-triangle-exclamation',
      ttl: 'Novedades',
      body: topNov.length > 0
        ? `<strong>${n - snov}</strong> diligencias con novedad
           (${Math.round(((n - snov) / n) * 100)}%):<br>`
          + topNov.map(([k, v]) => `• ${k}: <strong>${v}</strong>`).join('<br>')
        : `✅ <strong>${snov}</strong> de ${n} diligencias sin novedad
           (${Math.round((snov / n) * 100)}%).`
    },
    {
      ico: trend >= 0 ? 'gr' : 'ye',
      fa: 'fa-arrow-trend-up',
      ttl: 'Tendencia de Crecimiento',
      body: `Tendencia <strong>${trend >= 0 ? 'positiva ↑' : 'negativa ↓'}</strong>
             de <strong>${Math.abs(trend)}%</strong> comparando primera vs segunda
             mitad del período filtrado.`
    },
    {
      ico: can > n * 0.1 ? 're' : 'gr',
      fa: 'fa-bell',
      ttl: 'Alerta Operativa',
      body: can > n * 0.1
        ? `⚠️ Tasa de cancelación <strong>${Math.round((can / n) * 100)}%</strong>
           supera el umbral recomendado del 10%. Se recomienda revisar causas.`
        : `✅ Tasa de cancelación dentro del rango aceptable:
           <strong>${Math.round((can / n) * 100)}%</strong>.`
    },
  ];

  document.getElementById('igrid').innerHTML = cards.map(c => `
    <div class="ic">
      <div class="ic-hdr">
        <div class="ic-ico ${c.ico}"><i class="fa-solid ${c.fa}"></i></div>
        <div class="ic-ttl">${c.ttl}</div>
      </div>
      ${c.body ? `<div class="ic-body">${c.body}</div>` : ''}
      ${c.list ? `<ul class="ic-list">${c.list.join('')}</ul>` : ''}
    </div>`).join('');
}

/* ════════════════════════════════════
   KPI CARDS
   ════════════════════════════════════ */
function renderKPIs() {
  const d = filteredData, n = d.length;
  const fin  = d.filter(r => /finaliz/i.test(g(r, C.estado))).length;
  const pen  = d.filter(r => /pendient/i.test(g(r, C.estado))).length;
  const can  = d.filter(r => /cancel/i.test(g(r, C.estado))).length;
  const proc = d.filter(r => /proceso|curso/i.test(g(r, C.estado))).length;
  const clis = new Set(d.map(r => g(r, C.cliente)).filter(Boolean)).size;
  const cons = new Set(d.map(r => g(r, C.conductor)).filter(Boolean)).size;
  const cius = new Set(d.map(r => g(r, C.ciudad)).filter(Boolean)).size;
  const cum  = n > 0 ? Math.round((fin / n) * 100) : 0;

  const kpis = [
    { v: n,      l: 'Total Diligencias',    ico: 'fa-clipboard-list', cls: '',    sem: '',  tr: 'fl' },
    { v: fin,    l: 'Finalizadas',          ico: 'fa-circle-check',   cls: 'suc', sem: '',  tr: 'up' },
    { v: pen,    l: 'Pendientes',           ico: 'fa-clock',          cls: 'war', sem: pen > n * 0.2 ? 'y' : '', tr: 'fl' },
    { v: can,    l: 'Canceladas',           ico: 'fa-circle-xmark',   cls: 'dan', sem: can > 0 ? 'r' : '',      tr: 'dn' },
    { v: proc,   l: 'En Proceso',           ico: 'fa-spinner',        cls: 'acc', sem: '',  tr: 'fl' },
    { v: clis,   l: 'Clientes Activos',     ico: 'fa-building',       cls: '',    sem: '',  tr: 'up' },
    { v: cons,   l: 'Conductores Activos',  ico: 'fa-motorcycle',     cls: 'suc', sem: '',  tr: 'up' },
    { v: cius,   l: 'Ciudades Cubiertas',   ico: 'fa-location-dot',   cls: 'acc', sem: '',  tr: 'up' },
    {
      v: cum + '%', l: 'Cumplimiento',
      ico: 'fa-chart-line',
      cls: cum >= 80 ? 'suc' : cum >= 50 ? 'war' : 'dan',
      sem: cum >= 80 ? '' : cum >= 50 ? 'y' : 'r',
      tr:  cum >= 80 ? 'up' : 'dn'
    },
  ];

  document.getElementById('kpi-grid').innerHTML = kpis.map(k => `
    <div class="kc ${k.cls}">
      <div class="kc-hdr">
        <div class="kc-ico"><i class="fa-solid ${k.ico}"></i></div>
        <div class="kc-sem ${k.sem}"></div>
      </div>
      <div class="kc-val">${k.v}</div>
      <div class="kc-lbl">${k.l}</div>
      <div class="kc-tr ${k.tr}">
        <i class="fa-solid fa-arrow-${k.tr === 'up' ? 'trend-up' : k.tr === 'dn' ? 'trend-down' : 'right'}"></i>
        <span>${k.tr === 'up' ? 'Al alza' : k.tr === 'dn' ? 'A la baja' : 'Estable'}</span>
      </div>
    </div>`).join('');
}

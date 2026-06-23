/* ══════════════════════════════════════════════════════
   CHARTS.JS — Todas las visualizaciones con Chart.js
   ══════════════════════════════════════════════════════ */

let charts    = {};   // instancias activas de Chart.js
let timeScale = 'month'; // 'day' | 'week' | 'month'

/* ════════════════════════════════════
   RENDER PRINCIPAL
   ════════════════════════════════════ */
function renderCharts() {
  renderEvol();
  renderDonut('ch-estado',    countBy(C.estado));
  renderBar  ('ch-tipo',      countBy(C.tipo),      false, 8);
  renderDonut('ch-novedad',   countBy(C.novedad),   8);
  renderBar  ('ch-cliente',   countBy(C.cliente),   false, 12);
  renderBar  ('ch-conductor', countBy(C.conductor), true,  12);
  renderBar  ('ch-ciudad',    countBy(C.ciudad),    false, 12);
  renderBar  ('ch-depto',     countBy(C.depto),     false, 10);
  renderBar  ('ch-remitente', countBy(C.remitente), false, 10);
}

/* ════════════════════════════════════
   EVOLUCIÓN TEMPORAL
   ════════════════════════════════════ */
function renderEvol() {
  destroyChart('ch-evol');

  const grouped = {};
  filteredData.forEach(row => {
    const d = parseFecha(g(row, C.fecha));
    if (!d) return;
    let key;
    if (timeScale === 'day')        key = d.toLocaleDateString('es-CO');
    else if (timeScale === 'week')  { const w = getWeek(d); key = `S${w.w}-${w.y}`; }
    else                            key = d.toLocaleString('es-CO', { month: 'short', year: '2-digit' });
    grouped[key] = (grouped[key] || 0) + 1;
  });

  const labels = Object.keys(grouped).sort();
  const ctx    = document.getElementById('ch-evol').getContext('2d');

  charts['ch-evol'] = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Diligencias',
        data: labels.map(l => grouped[l]),
        borderColor: PAL[0],
        backgroundColor: 'rgba(26,86,219,.07)',
        fill: true, tension: .4,
        pointBackgroundColor: PAL[0],
        pointRadius: 3, pointHoverRadius: 5,
      }]
    },
    options: {
      ...baseChartOpts(),
      plugins: {
        legend: { display: false },
        tooltip: { backgroundColor: '#0F172A', padding: 10, cornerRadius: 6 }
      }
    }
  });
}

/** Cambia la escala temporal y re-renderiza la evolución */
function setScale(s) {
  timeScale = s;
  ['day', 'week', 'month'].forEach(k => {
    document.getElementById('btn-' + k).classList.toggle('active', k === s);
  });
  renderEvol();
}

/* ════════════════════════════════════
   GRÁFICO DE BARRAS
   ════════════════════════════════════ */
function renderBar(canvasId, counts, horizontal = false, limit = 12) {
  destroyChart(canvasId);
  const ctx = document.getElementById(canvasId)?.getContext('2d');
  if (!ctx) return;

  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, limit);

  charts[canvasId] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: entries.map(e => e[0]),
      datasets: [{
        label: 'Diligencias',
        data: entries.map(e => e[1]),
        backgroundColor: PAL,
        borderRadius: 4,
      }]
    },
    options: baseChartOpts(horizontal),
  });
}

/* ════════════════════════════════════
   GRÁFICO DONUT
   ════════════════════════════════════ */
function renderDonut(canvasId, counts, limit = 8) {
  destroyChart(canvasId);
  const ctx = document.getElementById(canvasId)?.getContext('2d');
  if (!ctx) return;

  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, limit);

  charts[canvasId] = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: entries.map(e => e[0]),
      datasets: [{
        data: entries.map(e => e[1]),
        backgroundColor: PAL,
        borderWidth: 2,
        borderColor: '#fff',
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      cutout: '58%',
      plugins: {
        legend: { position: 'bottom', labels: { font: { size: 10 }, padding: 8 } },
        tooltip: { backgroundColor: '#0F172A', padding: 10, cornerRadius: 6 }
      }
    }
  });
}

/* ════════════════════════════════════
   OPCIONES BASE
   ════════════════════════════════════ */
function baseChartOpts(horizontal = false) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: '#0F172A', padding: 10, cornerRadius: 6 }
    },
    scales: {
      x: {
        grid: { color: 'rgba(0,0,0,.04)' },
        ticks: { font: { size: 10 }, maxRotation: 30 }
      },
      y: {
        grid: { color: 'rgba(0,0,0,.04)' },
        ticks: { font: { size: 10 } },
        beginAtZero: true
      }
    },
    indexAxis: horizontal ? 'y' : 'x',
  };
}

/** Destruye una instancia de Chart.js antes de recrearla */
function destroyChart(id) {
  if (charts[id]) { charts[id].destroy(); delete charts[id]; }
}

/* ══════════════════════════════════════════════════════
   DATA.JS — Carga de datos desde Google Sheets
   ══════════════════════════════════════════════════════

   Arquitectura:
   - El dashboard NO puede llamar directamente a Google Sheets
     desde un archivo local (file://) por restricciones CORS.
   - Solución: Google Apps Script actúa como proxy.
   - El usuario configura su URL de Apps Script una sola vez.
   - La URL se guarda en localStorage para sesiones futuras.
*/

/* ── Estado global ── */
let rawData      = [];   // Todos los registros cargados
let filteredData = [];   // Registros después de aplicar filtros
let isDemoMode   = false;

/* ── URL del proxy (Apps Script) guardada en localStorage ── */
let appsScriptUrl = localStorage.getItem('falck_apps_script_url') || '';

/* ════════════════════════════════════
   MODAL DE CONFIGURACIÓN
   ════════════════════════════════════ */
function openSetup() {
  document.getElementById('setup-modal').classList.remove('hidden');
  if (appsScriptUrl) {
    document.getElementById('apps-script-url').value = appsScriptUrl;
  }
}

function closeModal() {
  document.getElementById('setup-modal').classList.add('hidden');
}

/** Intenta conectar con la URL de Apps Script ingresada por el usuario */
async function connectAppsScript() {
  const url = document.getElementById('apps-script-url').value.trim();

  if (!url || !url.startsWith('https://script.google.com')) {
    setSmStatus('error', 'La URL debe empezar con https://script.google.com/macros/s/...');
    return;
  }

  setSmStatus('loading', 'Probando conexión…');

  try {
    const res = await fetch(url, { mode: 'cors', cache: 'no-store' });
    const txt = await res.text();

    if (!txt || txt.length < 10 || txt.trim().startsWith('<')) {
      throw new Error('La respuesta no es un CSV válido');
    }
    if (!txt.toLowerCase().includes('estado') && !txt.toLowerCase().includes('cliente')) {
      throw new Error('El CSV no contiene las columnas esperadas (Estado, Cliente)');
    }

    // Guardar URL para próximas sesiones
    localStorage.setItem('falck_apps_script_url', url);
    appsScriptUrl = url;

    setSmStatus('ok', '✓ Conexión exitosa. Cargando datos…');
    setTimeout(() => {
      closeModal();
      loadFromAppsScript();
    }, 800);

  } catch (e) {
    setSmStatus('error',
      '✗ ' + e.message +
      '. Verifica que la implementación sea pública (Cualquier usuario).'
    );
  }
}

function closeModalAndDemo() {
  closeModal();
  isDemoMode = true;
  loadDemo();
  setConnStatus(false, 'Modo demo');
}

function setSmStatus(type, msg) {
  const el = document.getElementById('sm-status');
  el.className = 'sm-status' + (type === 'error' ? ' err' : type === 'ok' ? ' ok' : '');
  el.innerHTML = type === 'loading'
    ? '<i class="fa-solid fa-spinner" style="animation:spin .8s linear infinite"></i> ' + msg
    : msg;
}

/* ════════════════════════════════════
   CARGA DE DATOS (Apps Script proxy)
   ════════════════════════════════════ */
function reloadData() {
  if (isDemoMode) return;
  if (appsScriptUrl) loadFromAppsScript();
  else openSetup();
}

function loadFromAppsScript() {
  showLoader(true, 'Conectando con Google Sheets…');
  const btn = document.getElementById('btn-ref');
  btn.classList.add('loading');

  const url = appsScriptUrl + '?_=' + Date.now(); // cache-bust

  Papa.parse(url, {
    download:        true,
    header:          true,   // accede a cada campo por nombre de columna
    skipEmptyLines:  true,
    withCredentials: false,
    complete(res) {
      btn.classList.remove('loading');
      if (res.data && res.data.length > 0 && Object.keys(res.data[0]).length > 3) {
        isDemoMode = false;
        onDataLoaded(res.data, 'Google Sheets en vivo ✓');
        setConnStatus(true, 'En vivo');
      } else {
        showLoader(false);
        alert('Se conectó pero los datos parecen vacíos. Revisa la hoja.');
      }
    },
    error(err) {
      btn.classList.remove('loading');
      showLoader(false);
      alert('Error al cargar datos: ' + err.message);
    }
  });
}

/** Callback cuando los datos se cargaron correctamente */
function onDataLoaded(data, source) {
  rawData = data;
  document.getElementById('total-badge').textContent = rawData.length + ' registros';
  document.getElementById('last-upd').textContent =
    new Date().toLocaleTimeString('es-CO') + ' · ' + source;
  populateFilters();
  applyFilters();
  showLoader(false);
}

/* ════════════════════════════════════
   DATOS DE DEMOSTRACIÓN
   ════════════════════════════════════ */
function loadDemo() {
  showLoader(true, 'Generando datos de demostración…');

  const estados    = ['Finalizado', 'Pendiente', 'Cancelado', 'En proceso'];
  const clientes   = ['KUEHNE + NAGEL', 'DHL Express', 'FedEx Colombia', 'Avianca Cargo', 'Bancolombia', 'Compensar', 'Ecopetrol', 'Bavaria'];
  const conductores= ['ERICK ALBERTO VALLE SUAREZ', 'LEONARDO ZARTA HERNANDEZ', 'CARLOS ANDRES PEREZ', 'ANA MARIA GOMEZ', 'JORGE IVAN DIAZ', 'PEDRO SANCHEZ'];
  const ciudades   = ['BOGOTÁ', 'CALI', 'BARRANQUILLA', 'MEDELLÍN', 'BUCARAMANGA', 'CARTAGENA', 'PEREIRA'];
  const deptos     = ['CUNDINAMARCA', 'Valle del Cauca', 'ATLANTICO', 'ANTIOQUIA', 'SANTANDER', 'BOLIVAR', 'RISARALDA'];
  const tipos      = ['ENTREGA', 'RECOGER'];
  const novedades  = ['Sin Novedad', 'Sin Novedad', 'Sin Novedad', 'Sin Novedad', 'Dirección errada', 'No encontrado', 'Cliente ausente'];
  const remitentes = ['LUIS CARLOS', 'JEIMY MARTINEZ', 'JOSE MONTENEGRO', 'ALEJANDRO RUIZ', 'MARIA FERNANDA'];

  const rows = [];
  const today = new Date();

  for (let i = 0; i < 500; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - Math.floor(Math.random() * 180));
    const ci = Math.floor(Math.random() * ciudades.length);

    rows.push({
      [C.guia]:      'KUE-' + (19000 + i),
      [C.estado]:    estados[Math.floor(Math.random() * estados.length)],
      [C.cliente]:   clientes[Math.floor(Math.random() * clientes.length)],
      [C.conductor]: conductores[Math.floor(Math.random() * conductores.length)],
      [C.ciudad]:    ciudades[ci],
      [C.depto]:     deptos[ci],
      [C.municipio]: ciudades[ci],
      [C.tipo]:      tipos[Math.floor(Math.random() * tipos.length)],
      [C.novedad]:   novedades[Math.floor(Math.random() * novedades.length)],
      [C.remitente]: remitentes[Math.floor(Math.random() * remitentes.length)],
      [C.fecha]:     d.toLocaleDateString('es-CO'),
      [C.obs]:       'Diligencia demo #' + (i + 1),
      [C.ruta]:      '127' + String(Math.floor(Math.random() * 999999)).padStart(6, '0'),
      [C.barrio]:    '',
      [C.aereo]:     Math.random() > 0.5 ? 'AEREO' : 'ADUANAS',
    });
  }

  onDataLoaded(rows, '⚠ DATOS DE DEMOSTRACIÓN');
}

/* ════════════════════════════════════
   UTILIDADES
   ════════════════════════════════════ */

/** Obtiene el valor de una columna de una fila, como string limpio */
function g(row, col) {
  return (row[col] || '').toString().trim();
}

/** Agrupa filteredData por una columna y cuenta ocurrencias */
function countBy(col) {
  const counts = {};
  filteredData.forEach(row => {
    const v = g(row, col) || '(Sin dato)';
    counts[v] = (counts[v] || 0) + 1;
  });
  return counts;
}

/** Retorna los N primeros entries de un objeto de conteos, ordenados desc */
function topN(counts, n) {
  return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, n);
}

/** Parsea una fecha en formato DD/MM/YYYY o YYYY-MM-DD → Date */
function parseFecha(str) {
  if (!str) return null;
  const s = str.trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return new Date(s.substring(0, 10));
  const m = s.match(/^(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{4})/);
  if (m) return new Date(`${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`);
  return null;
}

/** Retorna número de semana ISO y año para una fecha */
function getWeek(d) {
  const dt = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  dt.setUTCDate(dt.getUTCDate() + 4 - (dt.getUTCDay() || 7));
  const ys = new Date(Date.UTC(dt.getUTCFullYear(), 0, 1));
  return {
    w: Math.ceil((((dt - ys) / 86400000) + 1) / 7),
    y: dt.getUTCFullYear()
  };
}

/* ════════════════════════════════════
   UI HELPERS
   ════════════════════════════════════ */
function showLoader(show, msg = '') {
  document.getElementById('loader').classList.toggle('hidden', !show);
  if (msg) document.getElementById('lsub').textContent = msg;
}

function setConnStatus(live, label) {
  document.getElementById('conn-dot').style.color = live ? '#10B981' : '#F59E0B';
  document.getElementById('conn-label').textContent = label;
}

/**
 * PROXY.GS — Google Apps Script
 * ════════════════════════════════════════════════════════
 *
 * Este script actúa como puente entre el dashboard HTML y
 * Google Sheets. Es necesario porque los navegadores bloquean
 * las peticiones directas a Google Sheets desde archivos locales.
 *
 * INSTRUCCIONES DE INSTALACIÓN:
 * ─────────────────────────────
 * 1. Abre tu Google Sheets
 * 2. Ve a Extensiones → Apps Script
 * 3. Borra todo el contenido del editor
 * 4. Pega TODO este código
 * 5. Haz clic en "Implementar" → "Nueva implementación"
 * 6. Configura:
 *      - Tipo: Aplicación web
 *      - Ejecutar como: Yo
 *      - Acceso: Cualquier persona (anónimo)
 * 7. Haz clic en "Implementar"
 * 8. Copia la URL de la aplicación web (empieza con https://script.google.com/macros/s/...)
 * 9. Pégala en el modal de configuración del dashboard
 *
 * NOTA: Si actualizas la hoja (cambias columnas, renombras pestañas),
 * no necesitas cambiar nada aquí. El script siempre lee la hoja actualizada.
 */

// ── ID de la hoja publicada ──
// Puedes cambiarlo si apuntas a otra hoja en el futuro
var SHEET_PUBLISHED_ID = '2PACX-1vTCw0z4KyCiP7Wb673xvaIbWeNUp9SYf_q4Z5ZAx34AF8AXBASUG2yzve4NnkYs5zASlIWfbASlBTf7';

// ── GID de la pestaña (0 = primera hoja) ──
var SHEET_GID = '0';

/**
 * doGet: punto de entrada del Apps Script.
 * Se ejecuta cuando alguien accede a la URL de la aplicación web.
 */
function doGet(e) {
  try {
    var url = 'https://docs.google.com/spreadsheets/d/e/'
      + SHEET_PUBLISHED_ID
      + '/pub?gid=' + SHEET_GID
      + '&single=true&output=csv'
      + '&_=' + new Date().getTime(); // evita caché

    var response = UrlFetchApp.fetch(url, {
      muteHttpExceptions: true,
      headers: { 'Cache-Control': 'no-cache' }
    });

    var csv = response.getContentText('UTF-8');

    return ContentService
      .createTextOutput(csv)
      .setMimeType(ContentService.MimeType.TEXT);

  } catch (err) {
    // Retorna el error como texto para facilitar el diagnóstico
    return ContentService
      .createTextOutput('ERROR: ' + err.toString())
      .setMimeType(ContentService.MimeType.TEXT);
  }
}

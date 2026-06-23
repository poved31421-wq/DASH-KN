/* ══════════════════════════════════════════════════════
   EXPORT.JS — Exportación CSV, Excel, PDF, PNG
   ══════════════════════════════════════════════════════ */

/** Exporta los datos filtrados como CSV */
function exportCSV() {
  const rows = [
    TABLE_COLS,
    ...filteredData.map(r => TABLE_COLS.map(c => g(r, c)))
  ];
  const csv = rows
    .map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','))
    .join('\n');
  downloadFile('diligencias.csv', 'text/csv', csv);
}

/** Exporta los datos filtrados como Excel (.xlsx) */
function exportExcel() {
  const ws = XLSX.utils.json_to_sheet(
    filteredData.map(r => {
      const obj = {};
      TABLE_COLS.forEach(c => { obj[c] = g(r, c); });
      return obj;
    })
  );
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Diligencias');
  XLSX.writeFile(wb, 'diligencias.xlsx');
}

/** Exporta una tabla resumen en PDF (primeras 60 filas, primeras 8 columnas) */
async function exportPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

  // Encabezado
  doc.setFontSize(14);
  doc.setTextColor(26, 86, 219);
  doc.text('Dashboard Diligencias Operativas', 14, 14);

  doc.setFontSize(9);
  doc.setTextColor(100);
  doc.text(
    `Registros: ${filteredData.length} · Exportado: ${new Date().toLocaleString('es-CO')}`,
    14, 20
  );

  // Tabla
  const cols = TABLE_COLS.slice(0, 8);
  let y = 28;

  // Fila de encabezados
  doc.setFillColor(26, 86, 219);
  doc.setTextColor(255);
  doc.setFontSize(8);
  doc.rect(14, y, 270, 6, 'F');
  cols.forEach((c, i) => doc.text(c.substring(0, 16), 16 + i * 34, y + 4.2));

  doc.setTextColor(60);
  y += 7;

  // Filas de datos
  filteredData.slice(0, 60).forEach((row, ri) => {
    if (y > 195) { doc.addPage(); y = 20; }
    if (ri % 2 === 0) {
      doc.setFillColor(248, 250, 252);
      doc.rect(14, y, 270, 5.5, 'F');
    }
    cols.forEach((c, i) => doc.text(g(row, c).substring(0, 20), 16 + i * 34, y + 3.8));
    y += 6;
  });

  doc.save('diligencias.pdf');
}

/** Captura las KPI cards como imagen PNG */
async function exportPNG() {
  const canvas = await html2canvas(document.getElementById('kpi-grid'), {
    scale: 2,
    backgroundColor: '#fff',
  });
  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = 'kpis_dashboard.png';
  a.click();
}

/** Helper: dispara la descarga de un archivo en memoria */
function downloadFile(name, mime, content) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type: mime }));
  a.download = name;
  a.click();
}

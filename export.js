/* ══════════════════════════════════════════════════════
   FALCK OPS DASHBOARD — Estilos principales
   ══════════════════════════════════════════════════════ */

/* ── Tokens de diseño ── */
:root {
  --primary:       #1A56DB;
  --primary-dark:  #1340A8;
  --primary-light: #EBF0FF;
  --accent:        #0EA5E9;
  --success:       #10B981;
  --warning:       #F59E0B;
  --danger:        #EF4444;
  --n50:    #F8FAFC;
  --n100:   #F1F5F9;
  --n200:   #E2E8F0;
  --n300:   #CBD5E1;
  --n500:   #64748B;
  --n700:   #334155;
  --n900:   #0F172A;
  --white:  #fff;
  --sw:     240px;    /* sidebar width */
  --swc:    64px;     /* sidebar collapsed */
  --hh:     58px;     /* header height */
  --r:      10px;     /* border radius */
  --s1: 0 1px 3px rgba(0,0,0,.07), 0 1px 2px rgba(0,0,0,.05);
  --s2: 0 4px 12px rgba(0,0,0,.09), 0 2px 4px rgba(0,0,0,.04);
  --s3: 0 10px 28px rgba(0,0,0,.11);
  --tr: .2s cubic-bezier(.4, 0, .2, 1);
  --font: 'Inter', system-ui, sans-serif;
  --mono: 'IBM Plex Mono', monospace;
}

/* ── Reset ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { font-size: 14px; }
body {
  font-family: var(--font);
  background: var(--n100);
  color: var(--n900);
  display: flex;
  min-height: 100vh;
  overflow-x: hidden;
}

/* ════════════════════════════════════
   SIDEBAR
   ════════════════════════════════════ */
#sb {
  position: fixed; top: 0; left: 0;
  width: var(--sw); height: 100vh;
  background: var(--n900);
  display: flex; flex-direction: column;
  z-index: 200;
  transition: width var(--tr);
  overflow: hidden;
}
#sb.col { width: var(--swc); }

.sb-logo {
  display: flex; align-items: center; gap: 10px;
  padding: 16px;
  border-bottom: 1px solid rgba(255,255,255,.08);
  min-height: var(--hh);
  white-space: nowrap;
}
.sb-logo .icon {
  width: 30px; height: 30px;
  background: var(--primary); border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 14px; flex-shrink: 0;
}
.sb-logo .txt { color: #fff; font-weight: 700; font-size: 12px; line-height: 1.3; }
.sb-logo .txt span { color: var(--accent); }

.nav-sec { padding: 10px 0; flex: 1; overflow-y: auto; }
.nav-lbl {
  font-size: 10px; font-weight: 600; letter-spacing: .08em;
  color: var(--n500); text-transform: uppercase;
  padding: 8px 16px 4px; white-space: nowrap;
}
#sb.col .nav-lbl { opacity: 0; height: 0; padding: 0; }

.ni {
  display: flex; align-items: center; gap: 10px;
  padding: 9px 16px; cursor: pointer;
  color: var(--n300);
  border-left: 3px solid transparent;
  transition: background var(--tr), color var(--tr);
  white-space: nowrap;
}
.ni:hover  { background: rgba(255,255,255,.06); color: #fff; }
.ni.active { background: rgba(26,86,219,.3); color: #fff; border-left-color: var(--primary); }
.ni i      { width: 18px; text-align: center; font-size: 14px; flex-shrink: 0; }
.ni .nt    { font-size: 12px; font-weight: 500; }
#sb.col .nt { opacity: 0; width: 0; }

.sb-foot {
  padding: 12px 16px;
  border-top: 1px solid rgba(255,255,255,.08);
  display: flex; align-items: center; gap: 8px;
  white-space: nowrap;
}
.sb-foot .ver { font-size: 10px; color: var(--n500); }
#sb.col .ver  { opacity: 0; }

/* ════════════════════════════════════
   MAIN / HEADER
   ════════════════════════════════════ */
#main {
  margin-left: var(--sw);
  flex: 1; display: flex; flex-direction: column;
  min-height: 100vh;
  transition: margin-left var(--tr);
}
#sb.col ~ #main { margin-left: var(--swc); }

#hdr {
  position: sticky; top: 0; z-index: 100;
  height: var(--hh);
  background: var(--white);
  border-bottom: 1px solid var(--n200);
  display: flex; align-items: center;
  padding: 0 18px; gap: 10px;
  box-shadow: var(--s1);
}
#btn-toggle {
  background: none; border: none; cursor: pointer;
  color: var(--n700); font-size: 17px;
  padding: 6px; border-radius: 6px;
}
#btn-toggle:hover { background: var(--n100); }

.hdr-title { font-weight: 700; font-size: 15px; color: var(--n900); flex: 1; }
.hdr-title span { color: var(--primary); }

.hdr-right { display: flex; align-items: center; gap: 8px; }
.hdr-badge {
  font-size: 11px; font-weight: 600;
  padding: 3px 10px; border-radius: 20px;
  background: var(--primary-light); color: var(--primary);
}
#last-upd { font-size: 10px; color: var(--n500); font-family: var(--mono); }

.btn-ref {
  background: var(--primary); color: #fff; border: none;
  padding: 6px 14px; border-radius: 8px;
  cursor: pointer; font-size: 12px; font-weight: 600;
  display: flex; align-items: center; gap: 6px;
  transition: background var(--tr);
}
.btn-ref:hover { background: var(--primary-dark); }
.btn-ref.loading i { animation: spin .8s linear infinite; }

@keyframes spin { to { transform: rotate(360deg); } }

/* ════════════════════════════════════
   CONTENIDO / PÁGINAS
   ════════════════════════════════════ */
#cnt { padding: 18px; flex: 1; }

.pg { display: none; }
.pg.active { display: block; animation: fi .22s ease; }

@keyframes fi {
  from { opacity: 0; transform: translateY(5px); }
  to   { opacity: 1; transform: translateY(0); }
}

.shdr { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 14px; }
.shdr h2 { font-size: 17px; font-weight: 700; color: var(--n900); }
.shdr p  { font-size: 11px; color: var(--n500); margin-top: 2px; }

/* ════════════════════════════════════
   MODAL SETUP
   ════════════════════════════════════ */
#setup-modal {
  position: fixed; inset: 0;
  background: rgba(15,23,42,.7);
  display: flex; align-items: center; justify-content: center;
  z-index: 999; padding: 20px;
}
#setup-modal.hidden { display: none; }

.sm-box {
  background: var(--white); border-radius: 16px;
  padding: 32px; max-width: 620px; width: 100%;
  box-shadow: var(--s3);
}
.sm-box h2 { font-size: 18px; font-weight: 700; color: var(--n900); margin-bottom: 6px; }
.sm-sub    { font-size: 13px; color: var(--n500); margin-bottom: 24px; line-height: 1.6; }

.sm-steps { display: flex; flex-direction: column; gap: 12px; margin-bottom: 24px; }
.sm-step  { display: flex; gap: 12px; align-items: flex-start; }
.sm-num   {
  width: 26px; height: 26px; border-radius: 50%;
  background: var(--primary); color: #fff;
  font-size: 12px; font-weight: 700;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; margin-top: 1px;
}
.sm-step-txt { font-size: 12px; color: var(--n700); line-height: 1.6; }
.sm-step-txt strong { color: var(--n900); }
.sm-step-txt code {
  background: var(--n100); padding: 1px 6px; border-radius: 4px;
  font-family: var(--mono); font-size: 11px; color: var(--primary);
}

.sm-input-wrap { display: flex; flex-direction: column; gap: 6px; margin-bottom: 20px; }
.sm-input-wrap label { font-size: 12px; font-weight: 600; color: var(--n700); }
.sm-input-wrap input {
  padding: 10px 12px; border: 1px solid var(--n300); border-radius: 8px;
  font-size: 13px; font-family: var(--font); width: 100%; color: var(--n900);
}
.sm-input-wrap input:focus {
  outline: none; border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(26,86,219,.1);
}
.sm-hint { font-size: 11px; color: var(--n500); }

.sm-btns { display: flex; gap: 10px; flex-wrap: wrap; }
.sm-btn-main {
  background: var(--primary); color: #fff; border: none;
  padding: 10px 24px; border-radius: 8px; cursor: pointer;
  font-size: 13px; font-weight: 600; transition: background var(--tr);
}
.sm-btn-main:hover { background: var(--primary-dark); }
.sm-btn-demo {
  background: var(--n200); color: var(--n700); border: none;
  padding: 10px 20px; border-radius: 8px; cursor: pointer;
  font-size: 13px; font-weight: 600; transition: background var(--tr);
}
.sm-btn-demo:hover { background: var(--n300); }

.sm-status { font-size: 12px; color: var(--n500); display: flex; align-items: center; gap: 6px; margin-top: 10px; min-height: 20px; }
.sm-status.err { color: var(--danger); }
.sm-status.ok  { color: var(--success); }

/* ════════════════════════════════════
   FILTROS
   ════════════════════════════════════ */
.fbar {
  background: var(--white); border: 1px solid var(--n200);
  border-radius: var(--r); padding: 14px 16px;
  margin-bottom: 16px; box-shadow: var(--s1);
}
.fbar-title {
  font-size: 11px; font-weight: 700; color: var(--n500);
  text-transform: uppercase; letter-spacing: .07em;
  margin-bottom: 10px; display: flex; align-items: center; gap: 6px;
}
.fgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; }
.fg    { display: flex; flex-direction: column; gap: 3px; }
.fg label { font-size: 11px; font-weight: 600; color: var(--n700); }
.fg select, .fg input[type=date] {
  padding: 6px 8px; border: 1px solid var(--n300); border-radius: 6px;
  font-size: 12px; font-family: var(--font); color: var(--n900);
  background: var(--white); width: 100%;
}
.fg select:focus, .fg input[type=date]:focus {
  outline: none; border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(26,86,219,.1);
}
.fbtn       { padding: 7px 14px; border-radius: 6px; border: none; cursor: pointer; font-size: 12px; font-weight: 600; transition: all var(--tr); }
.fbtn-a     { background: var(--primary); color: #fff; }
.fbtn-a:hover { background: var(--primary-dark); }
.fbtn-c     { background: var(--n200); color: var(--n700); }
.fbtn-c:hover { background: var(--n300); }

/* ════════════════════════════════════
   KPI CARDS
   ════════════════════════════════════ */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px; margin-bottom: 18px;
}
.kc {
  background: var(--white); border: 1px solid var(--n200);
  border-radius: var(--r); padding: 15px;
  box-shadow: var(--s1);
  display: flex; flex-direction: column; gap: 7px;
  position: relative; overflow: hidden;
  transition: transform var(--tr), box-shadow var(--tr);
}
.kc::before {
  content: ''; position: absolute; top: 0; left: 0;
  width: 4px; height: 100%; background: var(--primary);
}
.kc:hover { transform: translateY(-2px); box-shadow: var(--s2); }

.kc.suc::before { background: var(--success); }
.kc.war::before { background: var(--warning); }
.kc.dan::before { background: var(--danger);  }
.kc.acc::before { background: var(--accent);  }

.kc-hdr { display: flex; align-items: center; justify-content: space-between; }
.kc-ico {
  width: 34px; height: 34px; border-radius: 8px;
  display: flex; align-items: center; justify-content: center; font-size: 14px;
}
.kc     .kc-ico { background: var(--primary-light); color: var(--primary); }
.kc.suc .kc-ico { background: #ECFDF5; color: var(--success); }
.kc.war .kc-ico { background: #FFFBEB; color: var(--warning); }
.kc.dan .kc-ico { background: #FEF2F2; color: var(--danger);  }
.kc.acc .kc-ico { background: #E0F2FE; color: var(--accent);  }

.kc-sem   { width: 9px; height: 9px; border-radius: 50%; background: var(--success); }
.kc-sem.y { background: var(--warning); }
.kc-sem.r { background: var(--danger);  }

.kc-val { font-size: 26px; font-weight: 700; font-family: var(--mono); line-height: 1; }
.kc-lbl { font-size: 11px; font-weight: 500; color: var(--n500); }
.kc-tr  { display: flex; align-items: center; gap: 4px; font-size: 10px; font-weight: 600; }
.kc-tr.up { color: var(--success); }
.kc-tr.dn { color: var(--danger);  }
.kc-tr.fl { color: var(--n500);    }

/* ════════════════════════════════════
   CHART GRID / CARDS
   ════════════════════════════════════ */
.cgrid {
  display: grid; grid-template-columns: repeat(12, 1fr);
  gap: 14px; margin-bottom: 18px;
}
.cc {
  background: var(--white); border: 1px solid var(--n200);
  border-radius: var(--r); padding: 16px; box-shadow: var(--s1);
}
.c4  { grid-column: span 4;  }
.c5  { grid-column: span 5;  }
.c6  { grid-column: span 6;  }
.c7  { grid-column: span 7;  }
.c8  { grid-column: span 8;  }
.c12 { grid-column: span 12; }

.cc-hdr {
  display: flex; align-items: flex-start;
  justify-content: space-between; margin-bottom: 12px; gap: 8px;
}
.cc-ttl { font-size: 13px; font-weight: 700; color: var(--n900); }
.cc-sub { font-size: 11px; color: var(--n500); margin-top: 2px; }
.cc-bdg {
  font-size: 10px; font-weight: 600; padding: 2px 8px;
  border-radius: 20px; background: var(--primary-light);
  color: var(--primary); white-space: nowrap;
}
.cc canvas { max-height: 230px; }

.tscale-btns { display: flex; gap: 4px; }
.tsbtn {
  padding: 4px 10px; border-radius: 5px;
  border: 1px solid var(--n200); cursor: pointer;
  font-size: 11px; font-weight: 600;
  background: var(--white); color: var(--n700);
  transition: all var(--tr);
}
.tsbtn.active { background: var(--primary); color: #fff; border-color: var(--primary); }

/* ════════════════════════════════════
   RANKING
   ════════════════════════════════════ */
.rklist {
  display: flex; flex-direction: column; gap: 6px;
  max-height: 320px; overflow-y: auto;
}
.rki {
  display: flex; align-items: center; gap: 8px;
  padding: 7px 0; border-bottom: 1px solid var(--n100);
}
.rki:last-child { border-bottom: none; }
.rkn {
  width: 20px; height: 20px; border-radius: 50%;
  background: var(--primary-light); color: var(--primary);
  font-size: 10px; font-weight: 700;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.rkn.g { background: #FEF3C7; color: #D97706; }
.rkn.s { background: #F1F5F9; color: #64748B; }
.rkn.b { background: #FFF7ED; color: #C2410C; }
.rkname {
  flex: 1; font-size: 12px; font-weight: 500; color: var(--n700);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 140px;
}
.rkbar-wrap { flex: 2; display: flex; align-items: center; gap: 6px; }
.rkbar-bg   { flex: 1; height: 6px; border-radius: 3px; background: var(--n100); }
.rkbar      { height: 100%; border-radius: 3px; background: var(--primary); transition: width .5s ease; }
.rkval      { font-size: 11px; font-weight: 700; font-family: var(--mono); color: var(--n900); min-width: 26px; text-align: right; }

/* ════════════════════════════════════
   TABLA DETALLADA
   ════════════════════════════════════ */
.tcard { background: var(--white); border: 1px solid var(--n200); border-radius: var(--r); box-shadow: var(--s1); overflow: hidden; }
.ttbar {
  display: flex; align-items: center; gap: 8px;
  padding: 12px 16px; border-bottom: 1px solid var(--n200); flex-wrap: wrap;
}
.tsearch {
  flex: 1; min-width: 160px;
  display: flex; align-items: center; gap: 6px;
  background: var(--n100); border: 1px solid var(--n200);
  border-radius: 6px; padding: 6px 10px;
}
.tsearch input {
  border: none; background: none;
  font-family: var(--font); font-size: 12px; color: var(--n900); width: 100%;
}
.tsearch input:focus { outline: none; }
.tsearch i { color: var(--n500); font-size: 12px; }

.exp-btns { display: flex; gap: 5px; }
.ebtn {
  padding: 5px 11px; border-radius: 6px; border: 1px solid var(--n200);
  cursor: pointer; font-size: 11px; font-weight: 600;
  background: var(--white); color: var(--n700);
  display: flex; align-items: center; gap: 4px;
  transition: all var(--tr);
}
.ebtn:hover { background: var(--primary); color: #fff; border-color: var(--primary); }

.twrap { overflow-x: auto; max-height: 460px; overflow-y: auto; }
table  { width: 100%; border-collapse: collapse; font-size: 12px; }
thead  { position: sticky; top: 0; z-index: 1; }
thead th {
  background: var(--n50); padding: 9px 12px;
  text-align: left; font-weight: 600; color: var(--n700);
  border-bottom: 1px solid var(--n200);
  white-space: nowrap; cursor: pointer; user-select: none;
}
thead th:hover { background: var(--n100); }
.si { margin-left: 3px; opacity: .35; font-size: 9px; }
th.asc .si, th.desc .si { opacity: 1; color: var(--primary); }

tbody tr { border-bottom: 1px solid var(--n100); }
tbody tr:hover { background: var(--primary-light); }
tbody td { padding: 8px 12px; color: var(--n700); white-space: nowrap; max-width: 200px; overflow: hidden; text-overflow: ellipsis; }

.pill { display: inline-block; padding: 2px 9px; border-radius: 20px; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .03em; }
.pill-fin { background: #ECFDF5; color: #065F46; }
.pill-pen { background: #FFFBEB; color: #92400E; }
.pill-can { background: #FEF2F2; color: #991B1B; }
.pill-pro { background: #EFF6FF; color: #1D4ED8; }
.pill-def { background: var(--n100); color: var(--n700); }

.tfoot {
  padding: 9px 16px;
  display: flex; align-items: center; justify-content: space-between;
  border-top: 1px solid var(--n200); font-size: 11px; color: var(--n500);
  flex-wrap: wrap; gap: 6px;
}
.pag  { display: flex; gap: 3px; }
.pbtn {
  padding: 3px 8px; border-radius: 5px; border: 1px solid var(--n200);
  cursor: pointer; background: var(--white); font-size: 11px; font-weight: 500;
  transition: all var(--tr);
}
.pbtn.active         { background: var(--primary); color: #fff; border-color: var(--primary); }
.pbtn:hover:not(.active) { background: var(--n100); }

/* ════════════════════════════════════
   INSIGHTS
   ════════════════════════════════════ */
.igrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 14px; }
.ic { background: var(--white); border: 1px solid var(--n200); border-radius: var(--r); padding: 16px; box-shadow: var(--s1); }
.ic-hdr { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
.ic-ico { width: 30px; height: 30px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 13px; }
.ic-ico.bl { background: var(--primary-light); color: var(--primary); }
.ic-ico.gr { background: #ECFDF5; color: var(--success); }
.ic-ico.ye { background: #FFFBEB; color: var(--warning); }
.ic-ico.re { background: #FEF2F2; color: var(--danger);  }
.ic-ttl  { font-size: 13px; font-weight: 700; color: var(--n900); }
.ic-body { font-size: 12px; color: var(--n500); line-height: 1.6; }
.ic-body strong { color: var(--n700); }
.ic-list { list-style: none; margin-top: 8px; display: flex; flex-direction: column; gap: 5px; }
.ic-list li { font-size: 12px; color: var(--n700); display: flex; align-items: flex-start; gap: 5px; padding: 4px 0; border-bottom: 1px solid var(--n100); }
.ic-list li:last-child { border-bottom: none; }
.ic-list li i { color: var(--primary); font-size: 9px; margin-top: 3px; flex-shrink: 0; }

/* ════════════════════════════════════
   LOADER
   ════════════════════════════════════ */
#loader {
  position: fixed; inset: 0;
  background: rgba(15,23,42,.55);
  display: flex; align-items: center; justify-content: center;
  z-index: 500;
}
#loader.hidden { display: none; }
.lbox {
  background: var(--white); border-radius: 14px;
  padding: 28px 44px;
  display: flex; flex-direction: column; align-items: center; gap: 14px;
  box-shadow: var(--s3);
}
.lspinner {
  width: 42px; height: 42px;
  border: 4px solid var(--n200); border-top-color: var(--primary);
  border-radius: 50%; animation: spin .8s linear infinite;
}
.ltxt { font-size: 14px; font-weight: 600; color: var(--n700); }
.lsub { font-size: 12px; color: var(--n500); text-align: center; max-width: 260px; }

/* ════════════════════════════════════
   UTILIDADES
   ════════════════════════════════════ */
.empty { text-align: center; padding: 36px 16px; color: var(--n500); font-size: 13px; }
.empty i { font-size: 32px; display: block; margin-bottom: 8px; opacity: .35; }

/* ════════════════════════════════════
   RESPONSIVE
   ════════════════════════════════════ */
@media (max-width: 960px) {
  :root { --sw: var(--swc); }
  .nt, .nav-lbl, .sb-logo .txt, .sb-foot .ver { display: none; }
  .c4, .c5, .c6, .c7, .c8 { grid-column: span 12; }
}
@media (max-width: 600px) {
  #cnt { padding: 10px; }
  .kpi-grid { grid-template-columns: repeat(2, 1fr); }
  .fgrid    { grid-template-columns: repeat(2, 1fr); }
  #last-upd, .hdr-badge { display: none; }
}

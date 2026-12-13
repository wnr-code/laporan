export const dashboardHtml = `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#111827">
  <title>WNR · Pusat Laporan</title>
  <style>
    :root{color-scheme:light;--ink:#172033;--muted:#758198;--line:#e7ebf2;--paper:#f5f7fb;--white:#fff;--blue:#465cf5;--blue-dark:#3548db;--mint:#dff7ec;--green:#147d52;--amber:#fff2d6;--shadow:0 12px 35px rgba(26,39,75,.07)}
    *{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:15px/1.5 Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}button,input,select{font:inherit}button{cursor:pointer}
    .shell{min-height:100vh;display:grid;grid-template-columns:250px minmax(0,1fr)}aside{background:#111827;color:#fff;padding:26px 18px;display:flex;flex-direction:column;gap:32px}.brand{display:flex;gap:12px;align-items:center;padding:0 8px}.brand-icon{width:39px;height:39px;border-radius:13px;background:linear-gradient(145deg,#8391ff,#5364f8);display:grid;place-items:center;font-weight:800;font-size:16px;box-shadow:0 7px 20px #465cf555}.brand strong{display:block;font-size:15px;letter-spacing:.01em}.brand small{color:#9ba6bb;font-size:12px}.nav{display:grid;gap:7px}.nav button{display:flex;align-items:center;gap:12px;width:100%;border:0;border-radius:11px;background:transparent;color:#aab4c7;text-align:left;padding:11px 12px;font-weight:550}.nav button:hover,.nav button.active{background:#252f42;color:#fff}.nav .ico{width:20px;text-align:center;font-size:17px}.aside-bottom{margin-top:auto;color:#929db2;font-size:12px;padding:0 9px}.main{min-width:0;padding:24px clamp(18px,4vw,48px) 48px}.topbar{display:flex;align-items:center;justify-content:space-between;gap:18px;margin-bottom:26px}.eyebrow{font-size:12px;color:var(--muted);font-weight:650;letter-spacing:.08em;text-transform:uppercase}.topbar h1{font-size:25px;line-height:1.2;margin:3px 0 0;letter-spacing:-.03em}.top-actions{display:flex;align-items:center;gap:12px}.identity{color:var(--muted);font-size:13px}.logout{color:#46536b;text-decoration:none;padding:9px 13px;border:1px solid var(--line);border-radius:10px;background:#fff;font-size:13px;font-weight:600}.logout:hover{border-color:#b9c3d6}.mobile-brand{display:none}.page{display:none}.page.active{display:block}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px}.card{background:var(--white);border:1px solid var(--line);border-radius:17px;box-shadow:var(--shadow)}.stat{padding:19px 20px}.stat-label{color:var(--muted);font-size:13px;font-weight:550}.stat-value{font-size:29px;font-weight:750;letter-spacing:-.04em;margin-top:8px}.stat-foot{font-size:12px;color:var(--muted);margin-top:4px}.section-head{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:27px 0 13px}.section-head h2{font-size:16px;margin:0;letter-spacing:-.02em}.section-head p{margin:3px 0 0;color:var(--muted);font-size:13px}.btn{border:0;border-radius:10px;background:var(--blue);color:#fff;font-weight:650;padding:10px 14px;box-shadow:0 4px 12px #465cf52e}.btn:hover{background:var(--blue-dark)}.btn.secondary{background:#fff;color:#34405a;border:1px solid var(--line);box-shadow:none}.btn.secondary:hover{background:#f8f9fc}.btn.small{padding:7px 10px;font-size:12px}.table-wrap{overflow:auto}.table{width:100%;border-collapse:collapse;min-width:620px}.table th{text-align:left;padding:12px 17px;color:var(--muted);font-size:11px;text-transform:uppercase;letter-spacing:.06em;font-weight:700;border-bottom:1px solid var(--line)}.table td{padding:14px 17px;border-bottom:1px solid #eef0f5;font-size:13px;vertical-align:middle}.table tr:last-child td{border-bottom:0}.table a{color:var(--blue);text-decoration:none;font-weight:600}.table a:hover{text-decoration:underline}.primary-cell{font-weight:650;color:#25304a}.sub-cell{color:var(--muted);font-size:12px;margin-top:3px}.badge{display:inline-flex;align-items:center;gap:6px;border-radius:99px;background:#edf0f7;color:#526078;padding:4px 9px;font-size:11px;font-weight:650;white-space:nowrap}.badge.ok{background:var(--mint);color:var(--green)}.badge.wait{background:var(--amber);color:#8e6410}.status-dot{height:6px;width:6px;border-radius:50%;background:currentColor}.empty{padding:38px 20px;text-align:center;color:var(--muted)}.empty strong{display:block;color:#34405a;margin-bottom:4px}.toolbar{display:flex;gap:9px;flex-wrap:wrap}.control{padding:9px 11px;background:#fff;border:1px solid var(--line);border-radius:10px;color:#37445e;min-width:150px}.cards-list{display:grid;gap:12px}.app-card{padding:17px 18px;display:flex;align-items:center;gap:14px}.app-symbol{width:43px;height:43px;border-radius:13px;background:#eef0ff;color:var(--blue);display:grid;place-items:center;font-weight:800;flex:none}.app-info{min-width:0;flex:1}.app-name{font-weight:700}.app-repo{font-size:12px;color:var(--muted);margin-top:2px}.app-actions{display:flex;gap:7px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.filters{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:13px}.report-title{max-width:330px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pager{display:flex;justify-content:space-between;align-items:center;padding:12px 17px;color:var(--muted);font-size:12px;border-top:1px solid var(--line)}.pager-controls{display:flex;gap:7px}.error-banner{display:none;padding:12px 14px;margin:0 0 17px;background:#fff0ee;border:1px solid #ffd1ca;color:#a63b31;border-radius:11px;font-size:13px}.error-banner.show{display:block}.modal-backdrop{position:fixed;inset:0;background:#11182788;display:none;align-items:center;justify-content:center;padding:18px;z-index:5}.modal-backdrop.open{display:flex}.modal{width:min(100%,480px);background:#fff;border-radius:18px;box-shadow:0 25px 80px #10172a55;padding:23px}.modal h2{margin:0;font-size:19px;letter-spacing:-.02em}.modal p{margin:6px 0 18px;color:var(--muted);font-size:13px}.form{display:grid;gap:12px}.form label{display:grid;gap:6px;color:#3b465c;font-size:12px;font-weight:650}.form input{width:100%;padding:11px 12px;border:1px solid #dfe4ed;border-radius:10px;outline:none}.form input:focus{border-color:#7481ff;box-shadow:0 0 0 3px #465cf51b}.modal-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:17px}.key-display{padding:13px;border-radius:10px;background:#f3f5fa;overflow-wrap:anywhere;font-family:ui-monospace,SFMono-Regular,monospace;font-size:12px;color:#24304a;user-select:all}.warning{padding:10px 12px;background:#fff6e2;color:#825d13;border-radius:9px;font-size:12px;margin-top:11px}.report-detail{white-space:pre-wrap;max-height:42vh;overflow:auto;background:#f7f8fb;padding:12px;border-radius:10px;font-size:13px}.detail-meta{font-size:12px;color:var(--muted);margin:10px 0}
    @media(max-width:980px){.shell{grid-template-columns:210px minmax(0,1fr)}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:680px){.shell{display:block;padding-bottom:72px}aside{position:fixed;z-index:4;bottom:0;left:0;right:0;height:65px;padding:6px 10px;display:block;border-top:1px solid #283247}.brand,.aside-bottom{display:none}.nav{height:100%;display:grid;grid-template-columns:repeat(3,1fr);gap:5px}.nav button{height:52px;justify-content:center;flex-direction:column;gap:1px;padding:4px;font-size:10px;border-radius:9px}.nav .ico{font-size:17px}.main{padding:17px 15px 26px}.topbar{margin-bottom:20px;align-items:flex-start}.topbar h1{font-size:22px}.eyebrow{font-size:10px}.top-actions{gap:7px}.identity{display:none}.logout{padding:7px 9px;font-size:11px}.grid{gap:10px}.stat{padding:14px}.stat-value{font-size:25px}.stat-label{font-size:11px}.stat-foot{font-size:10px}.section-head{margin:22px 0 11px}.section-head h2{font-size:15px}.section-head p{font-size:11px}.btn{padding:9px 11px;font-size:12px}.app-card{padding:13px;align-items:flex-start}.app-symbol{height:38px;width:38px}.app-name{font-size:13px}.app-repo{font-size:11px;overflow-wrap:anywhere}.app-actions{gap:5px}.app-actions .btn{font-size:10px;padding:7px}.toolbar{width:100%}.control{min-width:0;flex:1;font-size:12px}.filters{align-items:flex-start}.table{min-width:570px}.table th,.table td{padding:11px 12px}.table td{font-size:12px}.top-actions .logout{white-space:nowrap}}
    @media(prefers-reduced-motion:no-preference){button,.logout{transition:background .15s ease,border-color .15s ease,transform .15s ease}.btn:active{transform:translateY(1px)}}
    :focus-visible{outline:3px solid #8b96ff;outline-offset:2px}.nav button:focus-visible{outline-color:#b7beff}.modal-backdrop{overflow-y:auto}.modal{max-height:min(90vh,760px);overflow-y:auto}.table tbody tr:hover{background:#fafbff}.report-title[role=button]{cursor:pointer}.report-title[role=button]:focus-visible{border-radius:4px}.control:focus-visible,.form input:focus-visible{outline:3px solid #465cf533;outline-offset:1px}.btn:disabled{cursor:not-allowed;opacity:.5;box-shadow:none}.loading-row{color:var(--muted)}.metadata-wrap{margin-top:15px}.metadata-wrap h3{margin:0 0 7px;font-size:13px}.metadata-wrap pre{margin:0}
    @media(max-width:680px){.app-card{display:grid;grid-template-columns:38px minmax(0,1fr);gap:10px}.app-actions{grid-column:1/-1;justify-content:flex-start;padding-top:10px;border-top:1px solid var(--line)}.app-actions .badge{margin-right:auto}.filters .toolbar{display:grid;grid-template-columns:1fr;width:100%}.filters .control{width:100%}.pager{gap:10px;flex-wrap:wrap}.modal{padding:19px}.modal-actions{flex-wrap:wrap}.modal-actions>*{flex:1;text-align:center;justify-content:center}.report-title{max-width:220px}}
  </style>
</head>
<body>
  <div class="shell">
    <aside>
      <div class="brand"><div class="brand-icon">W</div><div><strong>WNR Central</strong><small>Pusat laporan aplikasi</small></div></div>
      <nav class="nav" aria-label="Navigasi">
        <button class="active" data-page="overview"><span class="ico">◫</span>Ringkasan</button>
        <button data-page="apps"><span class="ico">▦</span>Aplikasi</button>
        <button data-page="reports"><span class="ico">▤</span>Laporan</button>
      </nav>
      <div class="aside-bottom">Satu pusat. Semua proyek.</div>
    </aside>
    <main class="main">
      <header class="topbar">
        <div><div class="eyebrow">WNR-CODE · REPORT RELAY</div><h1 id="page-title">Ringkasan</h1></div>
        <div class="top-actions"><span class="identity" id="identity"></span><a class="logout" href="/cdn-cgi/access/logout">Keluar</a></div>
      </header>
      <div id="error" class="error-banner" role="alert"></div>
      <section id="page-overview" class="page active">
        <div class="grid" id="stats"></div>
        <div class="section-head"><div><h2>Laporan terbaru</h2><p>Aktivitas yang diterima semua aplikasi</p></div><button class="btn secondary small" data-go="reports">Lihat semua</button></div>
        <div class="card table-wrap"><table class="table"><thead><tr><th>Laporan</th><th>Aplikasi</th><th>Kategori</th><th>Status</th><th>Diterima</th></tr></thead><tbody id="recent"></tbody></table></div>
      </section>
      <section id="page-apps" class="page">
        <div class="section-head"><div><h2>Daftar aplikasi</h2><p>Atur tujuan repository dan kunci aplikasi</p></div><button id="new-app" class="btn">+ Daftarkan aplikasi</button></div>
        <div id="apps-list" class="cards-list"></div>
      </section>
      <section id="page-reports" class="page">
        <div class="section-head"><div><h2>Semua laporan</h2><p>Laporan yang masuk ke relay dan Issue GitHub</p></div></div>
        <div class="filters"><div class="toolbar"><select id="filter-app" class="control"><option value="">Semua aplikasi</option></select><select id="filter-type" class="control" aria-label="Filter kategori"><option value="">Semua kategori</option><option value="bug">Bug</option><option value="error">Error</option><option value="crash">Crash</option><option value="feature_request">Permintaan fitur</option><option value="security">Keamanan</option><option value="performance">Performa</option><option value="other">Lainnya</option></select><select id="filter-status" class="control" aria-label="Filter status"><option value="">Semua status</option><option value="complete">Terkirim</option><option value="pending">Diproses</option></select></div><button id="refresh-reports" class="btn secondary small">Muat ulang</button></div>
        <div class="card table-wrap"><table class="table"><thead><tr><th>Judul laporan</th><th>Aplikasi</th><th>Kategori</th><th>Versi / platform</th><th>Status</th><th>Waktu</th></tr></thead><tbody id="report-rows"></tbody></table><div class="pager"><span id="report-count"></span><div class="pager-controls"><button id="prev-page" class="btn secondary small">Sebelumnya</button><button id="next-page" class="btn secondary small">Berikutnya</button></div></div></div>
      </section>
    </main>
  </div>
  <div id="app-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="app-modal-title"><div class="modal"><h2 id="app-modal-title">Daftarkan aplikasi</h2><p>Repository tujuan selalu berada di organisasi wnr-code.</p><form id="app-form" class="form"><label>ID aplikasi<input name="app_id" required minlength="2" maxlength="64" pattern="[a-z0-9][a-z0-9_-]+" placeholder="contoh: toko-online"></label><label>Nama aplikasi<input name="name" required maxlength="120" placeholder="Nama yang tampil di dashboard"></label><label>Nama repository<input name="repository" required maxlength="100" pattern="[A-Za-z0-9._-]+" placeholder="contoh: toko-online"></label><div class="modal-actions"><button type="button" class="btn secondary" data-close="app-modal">Batal</button><button id="app-submit" class="btn" type="submit">Daftarkan</button></div></form></div></div>
  <div id="key-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="key-title"><div class="modal"><h2 id="key-title">Kunci aplikasi baru</h2><p>Simpan kunci ini sekarang. Kunci tidak akan ditampilkan lagi.</p><div id="key-value" class="key-display"></div><div class="warning">Mengganti kunci akan langsung menonaktifkan kunci sebelumnya. Perbarui secret di aplikasi sebelum mengirim laporan berikutnya.</div><div class="modal-actions"><button id="copy-key" class="btn secondary">Salin kunci</button><button class="btn" data-close="key-modal">Selesai</button></div></div></div>
  <div id="detail-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="detail-title"><div class="modal"><h2 id="detail-title"></h2><div id="detail-meta" class="detail-meta"></div><div id="detail-description" class="report-detail"></div><div id="detail-metadata-wrap" class="metadata-wrap"><h3>Metadata</h3><pre id="detail-metadata" class="report-detail"></pre></div><div class="modal-actions"><button class="btn secondary" data-close="detail-modal">Tutup</button><a id="detail-issue" class="btn" href="#" target="_blank" rel="noopener noreferrer">Buka GitHub Issue</a></div></div></div>
  <script>
    const $ = (selector) => document.querySelector(selector);
    const state = { apps: [], page: 1, total: 0, editingApp: "", reportsRequest: 0, modalReturnFocus: null };
    const pageNames = { overview: "Ringkasan", apps: "Aplikasi", reports: "Laporan" };
    const typeNames = { bug: "Bug", error: "Error", crash: "Crash", feature_request: "Permintaan fitur", security: "Keamanan", performance: "Performa", other: "Lainnya" };
    function showError(message) { const box = $("#error"); box.textContent = message; box.classList.add("show"); }
    function clearError() { $("#error").classList.remove("show"); }
    async function api(path, options = {}) {
      const requestPath = path.startsWith("/api/v1/admin/") ? \`/dashboard\${path}\` : path;
      let response;
      try {
        response = await fetch(requestPath, { credentials: "same-origin", ...options, headers: { ...(options.body ? { "content-type": "application/json" } : {}), ...options.headers } });
      } catch {
        throw new Error("Koneksi API dashboard gagal. Muat ulang halaman dan pastikan sesi Cloudflare Access Anda masih aktif.");
      }
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || \`Permintaan gagal (\${response.status})\`);
      return body;
    }
    function text(tag, value, className) { const node = document.createElement(tag); node.textContent = value || ""; if (className) node.className = className; return node; }
    function date(value) { if (!value) return "—"; const parsed = new Date(value); return Number.isNaN(parsed.getTime()) ? value : parsed.toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }); }
    function safeIssueUrl(value) {
      try { const url = new URL(value); return url.protocol === "https:" && url.hostname === "github.com" ? url.href : ""; }
      catch { return ""; }
    }
    function badge(status) { const node = text("span", "", \`badge \${status === "complete" ? "ok" : "wait"}\`); node.append(text("i", "", "status-dot")); node.append(document.createTextNode(status === "complete" ? "Terkirim" : "Diproses")); return node; }
    function emptyRow(tbody, columns, message) { const row = document.createElement("tr"); const cell = text("td", message); cell.colSpan = columns; cell.className = "empty"; row.append(cell); tbody.replaceChildren(row); }
    function go(page) {
      document.querySelectorAll(".page").forEach((item) => item.classList.toggle("active", item.id === \`page-\${page}\`));
      document.querySelectorAll(".nav button").forEach((item) => {
        const active = item.dataset.page === page;
        item.classList.toggle("active", active);
        if (active) item.setAttribute("aria-current", "page"); else item.removeAttribute("aria-current");
      });
      $("#page-title").textContent = pageNames[page];
      clearError();
      if (page === "overview") loadOverview();
      if (page === "apps") loadApps();
      if (page === "reports") loadReports();
    }
    document.querySelectorAll(".nav button").forEach((button) => button.addEventListener("click", () => go(button.dataset.page)));
    document.querySelectorAll("[data-go]").forEach((button) => button.addEventListener("click", () => go(button.dataset.go)));
    function openModal(id) {
      state.modalReturnFocus = document.activeElement;
      const modal = $(\`#\${id}\`);
      modal.classList.add("open");
      modal.querySelector("input,button,a,[tabindex='0']")?.focus();
    }
    function closeModal(id) {
      $(\`#\${id}\`).classList.remove("open");
      if (state.modalReturnFocus?.isConnected) state.modalReturnFocus.focus();
      state.modalReturnFocus = null;
    }
    document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => closeModal(button.dataset.close)));
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => backdrop.addEventListener("click", (event) => { if (event.target === backdrop) closeModal(backdrop.id); }));
    document.addEventListener("keydown", (event) => {
      const opened = document.querySelector(".modal-backdrop.open");
      if (!opened) return;
      if (event.key === "Escape") { closeModal(opened.id); return; }
      if (event.key === "Tab") {
        const focusable = [...opened.querySelectorAll("button:not([disabled]),a[href],input:not([disabled]),[tabindex='0']")];
        if (!focusable.length) { event.preventDefault(); return; }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
    function addTableReport(tbody, report, overview = false) {
      const row = document.createElement("tr");
      const titleCell = document.createElement("td");
      const title = text("div", report.title, "primary-cell report-title");
      const repo = text("div", report.repository, "sub-cell");
      titleCell.append(title, repo);
      if (report.description) {
        title.tabIndex = 0;
        title.setAttribute("role", "button");
        title.setAttribute("aria-label", \`Lihat detail: \${report.title}\`);
        title.title = "Buka detail laporan";
        title.addEventListener("click", () => showReport(report));
        title.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); showReport(report); }
        });
      }
      const issueUrl = safeIssueUrl(report.issue_url);
      if (issueUrl) {
        const issue = text("a", report.issue_number ? \`Buka Issue #\${report.issue_number}\` : "Buka GitHub Issue", "sub-cell");
        issue.href = issueUrl;
        issue.target = "_blank";
        issue.rel = "noopener noreferrer";
        titleCell.append(issue);
      }
      const app = document.createElement("td"); app.append(text("div", report.app_name, "primary-cell"), text("div", report.app_id, "sub-cell"));
      const category = document.createElement("td"); category.append(text("span", typeNames[report.type] || report.type || "—", "badge"));
      const status = document.createElement("td"); status.append(badge(report.status));
      const time = text("td", date(report.created_at));
      if (overview) row.append(titleCell, app, category, status, time);
      else {
        const version = text("td", [report.app_version, report.platform].filter(Boolean).join(" · ") || "—");
        row.append(titleCell, app, category, version, status, time);
      }
      tbody.append(row);
    }
    function showReport(report) {
      $("#detail-title").textContent = report.title;
      $("#detail-meta").textContent = \`\${report.app_name} · \${typeNames[report.type] || report.type} · \${date(report.created_at)}\${report.app_version ? \` · \${report.app_version}\` : ""}\${report.platform ? \` · \${report.platform}\` : ""}\`;
      $("#detail-description").textContent = report.description || "Deskripsi tidak tersimpan.";
      const metadata = report.metadata && Object.keys(report.metadata).length ? JSON.stringify(report.metadata, null, 2) : "";
      $("#detail-metadata").textContent = metadata;
      $("#detail-metadata-wrap").style.display = metadata ? "" : "none";
      const link = $("#detail-issue");
      const issueUrl = safeIssueUrl(report.issue_url);
      link.href = issueUrl || "#";
      link.style.display = issueUrl ? "" : "none";
      closeModal("detail-modal"); openModal("detail-modal");
    }
    async function loadOverview() {
      try {
        const data = await api("/api/v1/admin/overview");
        const stats = [
          ["Laporan 7 hari", data.stats.last_7_days, "Masuk ke seluruh aplikasi"],
          ["Semua laporan", data.stats.reports, \`\${data.stats.delivered} sudah dikirim ke GitHub\`],
          ["Aplikasi aktif", data.stats.enabled_apps, \`dari \${data.stats.apps} terdaftar\`],
          ["Sedang diproses", data.stats.pending, "Pengiriman ke GitHub"]
        ];
        const grid = $("#stats"); grid.replaceChildren();
        for (const [label, value, foot] of stats) { const card = document.createElement("div"); card.className = "card stat"; card.append(text("div", label, "stat-label"), text("div", value ?? 0, "stat-value"), text("div", foot, "stat-foot")); grid.append(card); }
        const body = $("#recent"); body.replaceChildren();
        if (!data.recent.length) emptyRow(body, 5, "Belum ada laporan masuk.");
        data.recent.forEach((report) => addTableReport(body, report, true));
      } catch (error) { showError(error.message); }
    }
    async function loadApps() {
      try {
        const data = await api("/api/v1/admin/apps"); state.apps = data.apps;
        const container = $("#apps-list"); container.replaceChildren();
        const appFilter = $("#filter-app"); const selected = appFilter.value;
        appFilter.replaceChildren(new Option("Semua aplikasi", ""));
        state.apps.forEach((app) => appFilter.add(new Option(app.name, app.app_id)));
        appFilter.value = selected;
        if (!state.apps.length) { const empty = document.createElement("div"); empty.className = "card empty"; empty.append(text("strong", "Belum ada aplikasi"), document.createTextNode("Daftarkan proyek pertama untuk mulai menerima laporan.")); container.append(empty); return; }
        for (const app of state.apps) {
          const card = document.createElement("article"); card.className = "card app-card";
          card.append(text("div", app.name.trim().charAt(0).toUpperCase() || "A", "app-symbol"));
          const info = document.createElement("div"); info.className = "app-info"; info.append(text("div", app.name, "app-name"), text("div", \`\${app.app_id} · \${app.repository}\`, "app-repo"));
          const actions = document.createElement("div"); actions.className = "app-actions";
          const enabled = document.createElement("span"); enabled.className = \`badge \${app.enabled ? "ok" : ""}\`; enabled.textContent = app.enabled ? "Aktif" : "Nonaktif";
          const toggle = text("button", app.enabled ? "Nonaktifkan" : "Aktifkan", "btn secondary small"); toggle.type = "button"; toggle.addEventListener("click", () => changeApp(app, { enabled: !app.enabled }));
          const edit = text("button", "Edit", "btn secondary small"); edit.type = "button"; edit.addEventListener("click", () => editApp(app));
          const key = text("button", "Buat app_key", "btn secondary small"); key.type = "button"; key.addEventListener("click", () => createKey(app));
          actions.append(enabled, toggle, edit, key); card.append(info, actions); container.append(card);
        }
      } catch (error) { showError(error.message); }
    }
    async function loadReports() {
      const requestId = ++state.reportsRequest;
      const refresh = $("#refresh-reports");
      refresh.disabled = true;
      refresh.textContent = "Memuat…";
      try {
        const params = new URLSearchParams({ page: String(state.page) });
        if ($("#filter-app").value) params.set("app_id", $("#filter-app").value);
        if ($("#filter-type").value) params.set("type", $("#filter-type").value);
        if ($("#filter-status").value) params.set("status", $("#filter-status").value);
        const data = await api(\`/api/v1/admin/reports?\${params}\`);
        if (requestId !== state.reportsRequest) return;
        state.total = data.total;
        const body = $("#report-rows"); body.replaceChildren();
        if (!data.reports.length) emptyRow(body, 6, "Belum ada laporan untuk filter ini.");
        data.reports.forEach((report) => addTableReport(body, report));
        $("#report-count").textContent = \`\${data.total} laporan · halaman \${data.page}\`;
        $("#prev-page").disabled = state.page <= 1;
        $("#next-page").disabled = state.page * data.per_page >= data.total;
      } catch (error) {
        if (requestId === state.reportsRequest) showError(error.message);
      } finally {
        if (requestId === state.reportsRequest) {
          refresh.disabled = false;
          refresh.textContent = "Muat ulang";
        }
      }
    }
    $("#new-app").addEventListener("click", () => {
      state.editingApp = "";
      $("#app-form").reset();
      $("#app-modal-title").textContent = "Daftarkan aplikasi";
      $("#app-submit").textContent = "Daftarkan";
      $("#app-form [name=app_id]").disabled = false;
      openModal("app-modal");
    });
    $("#app-form").addEventListener("submit", async (event) => {
      event.preventDefault(); const values = Object.fromEntries(new FormData(event.currentTarget).entries());
      try {
        if (state.editingApp) {
          await api(\`/api/v1/admin/apps/\${encodeURIComponent(state.editingApp)}\`, { method: "PATCH", body: JSON.stringify(values) });
          closeModal("app-modal");
          state.editingApp = "";
          await loadApps();
          return;
        }
        const result = await api("/api/v1/admin/apps", { method: "POST", body: JSON.stringify(values) });
        closeModal("app-modal");
        showKey(result.app_key);
        await loadApps();
      }
      catch (error) { showError(error.message); }
    });
    async function changeApp(app, changes) {
      try { await api(\`/api/v1/admin/apps/\${encodeURIComponent(app.app_id)}\`, { method: "PATCH", body: JSON.stringify({ name: app.name, repository: app.repository.split("/").pop(), ...changes }) }); await loadApps(); }
      catch (error) { showError(error.message); }
    }
    function editApp(app) {
      state.editingApp = app.app_id;
      $("#app-form [name=app_id]").value = app.app_id;
      $("#app-form [name=app_id]").disabled = true;
      $("#app-form [name=name]").value = app.name;
      $("#app-form [name=repository]").value = app.repository.split("/").pop();
      $("#app-modal-title").textContent = "Ubah aplikasi";
      $("#app-submit").textContent = "Simpan perubahan";
      openModal("app-modal");
    }
    async function createKey(app) {
      if (!window.confirm(\`Buat app_key baru untuk \${app.name}? Kunci lama akan langsung berhenti berfungsi.\`)) return;
      try { const result = await api(\`/api/v1/admin/apps/\${encodeURIComponent(app.app_id)}/key\`, { method: "POST" }); showKey(result.app_key); }
      catch (error) { showError(error.message); }
    }
    function showKey(value) { $("#key-value").textContent = value; openModal("key-modal"); }
    $("#copy-key").addEventListener("click", async () => { try { await navigator.clipboard.writeText($("#key-value").textContent); $("#copy-key").textContent = "Tersalin"; } catch { showError("Tidak dapat menyalin otomatis. Pilih kunci lalu salin secara manual."); } });
    $("#filter-app").addEventListener("change", () => { state.page = 1; loadReports(); });
    $("#filter-type").addEventListener("change", () => { state.page = 1; loadReports(); });
    $("#filter-status").addEventListener("change", () => { state.page = 1; loadReports(); });
    $("#refresh-reports").addEventListener("click", loadReports);
    $("#prev-page").addEventListener("click", () => { state.page = Math.max(1, state.page - 1); loadReports(); });
    $("#next-page").addEventListener("click", () => { state.page += 1; loadReports(); });
    async function start() {
      try { const session = await api("/api/v1/admin/session"); $("#identity").textContent = session.identity.email; await Promise.all([loadOverview(), loadApps()]); }
      catch (error) { showError(error.message === "Akses ditolak" ? "Silakan masuk melalui Cloudflare Access untuk membuka dashboard." : error.message); }
    }
    start();
  </script>
</body>
</html>`;

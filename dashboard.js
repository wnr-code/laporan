export const dashboardHtml = `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#111827">
  <title>WNR · Pusat Laporan</title>
  <style>
    :root{color-scheme:light;--ink:#15213a;--muted:#6d7890;--line:#e5eaf3;--paper:#f3f6fb;--white:#fff;--navy:#10182a;--navy-2:#18233a;--blue:#5d6cf5;--blue-dark:#4654df;--cyan:#54d8c6;--mint:#e0f8f0;--green:#137b54;--amber:#fff2d5;--red:#b33f42;--shadow:0 12px 32px rgba(23,39,75,.06);--soft-shadow:0 24px 70px rgba(23,39,75,.12)}
    *{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font:15px/1.55 Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}button,input,select{font:inherit}button{cursor:pointer}
    .shell{min-height:100vh;display:grid;grid-template-columns:258px minmax(0,1fr)}aside{position:sticky;top:0;height:100vh;background:radial-gradient(ellipse at 0 0,#26385b 0,transparent 46%),linear-gradient(165deg,var(--navy-2),var(--navy));color:#fff;padding:26px 17px 20px;display:flex;flex-direction:column;gap:34px}.brand{display:flex;gap:12px;align-items:center;padding:0 8px}.brand-icon{width:44px;height:44px;border-radius:15px;background:linear-gradient(145deg,#5269a9,#183a49);display:grid;place-items:center;box-shadow:0 8px 24px #06102266;border:1px solid #ffffff26}.brand-icon svg{width:28px;height:28px}.brand strong{display:block;font-size:15px;letter-spacing:.01em}.brand small{color:#a9b6cb;font-size:11px}.nav{display:grid;gap:7px}.nav button{display:flex;align-items:center;gap:12px;width:100%;border:1px solid transparent;border-radius:12px;background:transparent;color:#b4bfd1;text-align:left;padding:11px 12px;font-weight:620;font-size:13px}.nav button:hover{background:#ffffff0d;color:#fff}.nav button.active{background:linear-gradient(110deg,#6172ef35,#31bba622);border-color:#92a2ff24;color:#fff;box-shadow:inset 3px 0 0 var(--cyan)}.nav .ico{width:21px;height:21px;display:grid;place-items:center;color:#9ba9c4}.nav .ico svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.nav button.active .ico{color:var(--cyan)}.aside-bottom{margin-top:auto;color:#91a0b8;font-size:11px;padding:14px 9px 0;border-top:1px solid #ffffff12}.aside-bottom strong{display:block;color:#dbe5f6;font-size:12px;margin-bottom:3px}.main{min-width:0;padding:28px clamp(18px,4vw,52px) 54px;max-width:1600px;width:100%;margin:0 auto}.topbar{display:flex;align-items:center;justify-content:space-between;gap:18px;margin-bottom:30px}.mobile-brand{display:none}.eyebrow{font-size:10px;color:#7b88a0;font-weight:800;letter-spacing:.13em;text-transform:uppercase}.topbar h1{font-size:clamp(24px,3vw,30px);line-height:1.2;margin:4px 0 0;letter-spacing:-.04em}.top-actions{display:flex;align-items:center;gap:11px}.identity{color:var(--muted);font-size:12px;max-width:230px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.logout{display:inline-flex;align-items:center;gap:7px;color:#46536b;text-decoration:none;padding:9px 13px;border:1px solid var(--line);border-radius:11px;background:#fff;font-size:12px;font-weight:700}.logout:hover{border-color:#b9c3d6;background:#fbfcff}.page{display:none}.page.active{display:block;animation:fade-in .22s ease}@keyframes fade-in{from{opacity:.35;transform:translateY(4px)}to{opacity:1;transform:none}}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px}.card{background:var(--white);border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow)}.stat{position:relative;padding:18px 19px;overflow:hidden}.stat:after{content:"";position:absolute;right:-24px;top:-28px;width:80px;height:80px;border-radius:50%;background:#6677f20c}.stat-top{display:flex;align-items:center;justify-content:space-between;gap:10px}.stat-label{color:var(--muted);font-size:11px;font-weight:700}.stat-icon{width:35px;height:35px;border-radius:12px;display:grid;place-items:center;flex:none}.stat-icon svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.stat-icon.violet{background:#efedff;color:#7868df}.stat-icon.blue{background:#eaf0ff;color:#5468dc}.stat-icon.teal{background:#e4f8f2;color:#219579}.stat-icon.amber{background:#fff4df;color:#b98327}.stat-value{position:relative;font-size:30px;font-weight:790;letter-spacing:-.05em;margin-top:11px}.stat-foot{font-size:10px;color:var(--muted);margin-top:3px}.section-head{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:30px 0 14px}.section-head h2{font-size:17px;margin:0;letter-spacing:-.025em}.section-head p{margin:3px 0 0;color:var(--muted);font-size:12px}.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:11px;background:var(--blue);color:#fff;text-decoration:none;font-weight:700;padding:10px 15px;box-shadow:0 5px 14px #465cf52a}.btn:hover{background:var(--blue-dark)}.btn.secondary{background:#fff;color:#34405a;border:1px solid var(--line);box-shadow:none}.btn.secondary:hover{background:#f8f9fc;border-color:#cfd7e5}.btn.small{padding:8px 11px;font-size:11px}.table-wrap{overflow:auto}.table{width:100%;border-collapse:collapse;min-width:640px}.table th{text-align:left;padding:13px 17px;color:#8691a6;font-size:10px;text-transform:uppercase;letter-spacing:.08em;font-weight:800;border-bottom:1px solid var(--line);white-space:nowrap}.table td{padding:14px 17px;border-bottom:1px solid #eef1f6;font-size:12px;vertical-align:middle}.table tr:last-child td{border-bottom:0}.table tbody tr:hover{background:#fafbff}.table a{color:var(--blue);text-decoration:none;font-weight:650}.table a:hover{text-decoration:underline}.primary-cell{font-weight:700;color:#25304a}.sub-cell{color:var(--muted);font-size:11px;margin-top:3px}.badge{display:inline-flex;align-items:center;gap:6px;border-radius:99px;background:#edf0f7;color:#526078;padding:5px 9px;font-size:10px;font-weight:750;white-space:nowrap}.badge.ok{background:var(--mint);color:var(--green)}.badge.wait{background:var(--amber);color:#8e6410}.status-dot{height:6px;width:6px;border-radius:50%;background:currentColor}.empty{padding:38px 20px!important;text-align:center;color:var(--muted)}.empty strong{display:block;color:#34405a;margin-bottom:4px}.toolbar{display:flex;gap:9px;flex-wrap:wrap}.control{padding:10px 12px;background:#fff;border:1px solid var(--line);border-radius:11px;color:#37445e;min-width:155px;font-size:12px}.cards-list{display:grid;gap:12px}.app-card{padding:17px 18px;display:flex;align-items:center;gap:14px}.app-symbol{width:44px;height:44px;border-radius:14px;background:linear-gradient(145deg,#eff0ff,#e5fbf8);color:var(--blue);display:grid;place-items:center;font-weight:800;flex:none}.app-info{min-width:0;flex:1}.app-name{font-weight:750;font-size:14px}.app-repo{font-size:11px;color:var(--muted);margin-top:3px;overflow-wrap:anywhere}.app-actions{display:flex;gap:7px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.filters{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:13px}.report-title{max-width:340px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.report-title[role=button]{cursor:pointer}.pager{display:flex;justify-content:space-between;align-items:center;padding:12px 17px;color:var(--muted);font-size:11px;border-top:1px solid var(--line)}.pager-controls{display:flex;gap:7px}.error-banner{display:none;padding:13px 15px;margin:0 0 18px;background:#fff0ee;border:1px solid #ffd1ca;color:#a63b31;border-radius:12px;font-size:12px}.error-banner.show{display:block}.modal-backdrop{position:fixed;inset:0;background:#0c1425aa;backdrop-filter:blur(5px);display:none;align-items:center;justify-content:center;padding:18px;z-index:5;overflow-y:auto}.modal-backdrop.open{display:flex}.modal{width:min(100%,500px);background:#fff;border:1px solid #ffffffa8;border-radius:22px;box-shadow:0 25px 80px #10172a55;padding:25px;max-height:min(90vh,760px);overflow-y:auto}.modal h2{margin:0;font-size:20px;letter-spacing:-.03em}.modal p{margin:7px 0 18px;color:var(--muted);font-size:12px}.form{display:grid;gap:13px}.form label{display:grid;gap:6px;color:#3b465c;font-size:11px;font-weight:750}.form input{width:100%;padding:12px 13px;border:1px solid #dfe4ed;border-radius:11px;outline:none;background:#fff}.form input:focus{border-color:#7481ff;box-shadow:0 0 0 3px #465cf51b}.modal-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:18px}.key-display{padding:14px;border-radius:11px;background:#f3f5fa;overflow-wrap:anywhere;font-family:ui-monospace,SFMono-Regular,monospace;font-size:12px;color:#24304a;user-select:all}.warning{padding:11px 13px;background:#fff6e2;color:#825d13;border-radius:10px;font-size:11px;margin-top:12px}.report-detail{white-space:pre-wrap;max-height:42vh;overflow:auto;background:#f7f8fb;padding:14px;border-radius:11px;font-size:12px}.detail-meta{font-size:11px;color:var(--muted);margin:10px 0 14px}.metadata-wrap{margin-top:15px}.metadata-wrap h3{margin:0 0 7px;font-size:12px}.metadata-wrap pre{margin:0}
    .overview-hero{position:relative;display:grid;grid-template-columns:minmax(0,1fr) 250px;align-items:center;gap:20px;min-height:230px;padding:28px 34px;overflow:hidden;border-radius:23px;color:#fff;background:radial-gradient(circle at 75% 15%,#58dbc82b 0,transparent 30%),linear-gradient(112deg,#17294a,#273960 64%,#1d5557);box-shadow:var(--soft-shadow);margin-bottom:17px}.overview-copy{position:relative;z-index:1}.hero-status{display:inline-flex;align-items:center;gap:8px;color:#c7d8e7;font-size:10px;font-weight:700;letter-spacing:.02em}.live-dot{width:7px;height:7px;border-radius:50%;background:#6ce4bd;box-shadow:0 0 0 4px #6ce4bd20}.hero-status span:last-child{margin-left:9px;padding-left:10px;border-left:1px solid #ffffff33;color:#9eabc0;font-weight:500}.overview-hero h2{margin:15px 0 8px;font-size:clamp(24px,3vw,36px);line-height:1.12;letter-spacing:-.045em}.overview-hero h2 span{color:#83e5d5}.overview-hero p{max-width:570px;margin:0;color:#c5d0e0;font-size:12px}.hero-action{margin-top:17px;background:#7ce4d2;color:#0c2728;box-shadow:none;font-size:11px}.hero-action:hover{background:#a0f3e4;color:#0c2728}.overview-art{display:grid;place-items:center}.overview-art svg{width:min(100%,240px);overflow:visible;filter:drop-shadow(0 12px 26px #070c1b55)}
    .guide-hero{position:relative;overflow:hidden;padding:clamp(22px,4vw,38px);border-radius:23px;color:#fff;background:radial-gradient(circle at 90% 15%,#55d8c944 0,transparent 28%),linear-gradient(120deg,#17294a,#24375d 65%,#1f5257);box-shadow:var(--soft-shadow)}.guide-hero .eyebrow{color:#81edda}.guide-hero h2{font-size:clamp(24px,4vw,34px);line-height:1.15;letter-spacing:-.045em;margin:10px 0 8px}.guide-hero p{max-width:660px;color:#d1dbee;font-size:13px;margin:0}.guide-hero .btn{margin-top:20px;background:#7ce4d2;color:#0c2728;box-shadow:none}.guide-steps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-top:17px}.guide-step{padding:20px;min-width:0}.step-head{display:flex;align-items:center;gap:12px;margin-bottom:12px}.step-number{width:34px;height:34px;border-radius:12px;display:grid;place-items:center;background:#eef0ff;color:var(--blue);font-weight:850;font-size:13px;flex:none}.step-head h3{font-size:14px;margin:0;letter-spacing:-.02em}.guide-step p,.guide-step li{font-size:12px;color:#65718a}.guide-step p{margin:7px 0}.guide-step ol{margin:10px 0 0;padding-left:19px}.guide-step li{padding:3px 0}.inline-code{padding:3px 6px;background:#f0f2f8;border-radius:6px;color:#46536e;font:11px ui-monospace,SFMono-Regular,Menlo,monospace}.code-card{overflow:hidden;margin-top:13px;border:1px solid #263247;border-radius:14px;background:#101827}.code-toolbar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-bottom:1px solid #ffffff18;color:#b5c1d6;font-size:10px}.code-toolbar .btn{font-size:10px;padding:6px 9px;background:#ffffff12;color:#fff;box-shadow:none}.code-card pre{margin:0;padding:15px;overflow:auto;color:#dce7fb;font:11px/1.7 ui-monospace,SFMono-Regular,Menlo,monospace;tab-size:2}.guide-callout{display:flex;gap:11px;margin-top:14px;padding:14px 16px;border-radius:13px;background:#fff6e2;border:1px solid #f6e7c4;color:#765518;font-size:11px}.guide-callout strong{display:block;margin-bottom:2px}.guide-callout svg{width:18px;height:18px;flex:none}.guide-success{background:#e8f8f2;border-color:#cceee1;color:#176c51}.guide-foot{margin-top:17px;padding:18px 20px}.guide-foot h3{margin:0 0 8px;font-size:13px}.guide-foot-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.guide-foot-grid div{font-size:11px;color:var(--muted)}.guide-foot-grid strong{display:block;color:#34405a;margin-bottom:3px}
    :focus-visible{outline:3px solid #7888ff;outline-offset:3px}.nav button:focus-visible{outline-color:#8ee9dc}.control:focus-visible,.form input:focus-visible{outline:3px solid #465cf533;outline-offset:1px}.btn:disabled{cursor:not-allowed;opacity:.5;box-shadow:none}
    @media(max-width:1100px){.shell{grid-template-columns:220px minmax(0,1fr)}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.main{padding-left:26px;padding-right:26px}}
    @media(max-width:760px){.shell{display:block;padding-bottom:calc(78px + env(safe-area-inset-bottom))}aside{position:fixed;z-index:4;bottom:0;left:0;right:0;top:auto;height:calc(74px + env(safe-area-inset-bottom));padding:7px 10px calc(7px + env(safe-area-inset-bottom));display:block;border-top:1px solid #293247}.brand,.aside-bottom{display:none}.nav{height:100%;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}.nav button{height:58px;justify-content:center;flex-direction:column;gap:3px;padding:5px 2px;font-size:10px;border-radius:11px}.nav .ico{width:21px;height:21px}.nav .ico svg{width:19px;height:19px}.main{padding:19px 17px 25px}.topbar{margin-bottom:22px;align-items:center}.mobile-brand{display:flex;align-items:center;gap:8px;margin-bottom:7px;font-size:12px;font-weight:800}.mobile-brand .brand-icon{width:30px;height:30px;border-radius:10px;box-shadow:none}.mobile-brand .brand-icon svg{width:21px;height:21px}.topbar .eyebrow{display:none}.topbar h1{font-size:23px}.eyebrow{font-size:9px}.top-actions{gap:7px}.identity{display:none}.logout{padding:8px 10px;font-size:10px}.section-head{margin:23px 0 12px}.section-head h2{font-size:15px}.section-head p{font-size:11px}.btn{padding:9px 11px;font-size:11px}.app-card{display:grid;grid-template-columns:42px minmax(0,1fr);gap:11px;padding:14px}.app-symbol{height:42px;width:42px}.app-actions{grid-column:1/-1;justify-content:flex-start;padding-top:11px;border-top:1px solid var(--line)}.app-actions .badge{margin-right:auto}.app-actions .btn{font-size:10px;padding:7px 8px}.toolbar{width:100%}.filters .toolbar{display:grid;grid-template-columns:1fr 1fr;width:100%}.control{min-width:0;width:100%;font-size:11px}.filters{align-items:flex-start}.table{min-width:580px}.table th,.table td{padding:11px 12px}.pager{gap:10px;flex-wrap:wrap}.overview-hero{grid-template-columns:1fr;min-height:auto;padding:22px;border-radius:19px}.overview-art{display:none}.table-wrap{overflow:visible}.table{min-width:0;display:block}.table thead{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.table tbody{display:grid;gap:10px;padding:10px}.table tbody tr{display:grid;padding:5px 0;border:1px solid var(--line);border-radius:14px;background:#fff;box-shadow:var(--shadow)}.table tbody td{display:grid;grid-template-columns:88px minmax(0,1fr);gap:9px;padding:7px 12px;border:0;white-space:normal}.table tbody td:before{content:attr(data-label);color:#8792a7;font-size:9px;font-weight:800;text-transform:uppercase;letter-spacing:.05em}.table tbody td.empty{display:block;text-align:center}.table tbody td.empty:before{content:none}.report-title{max-width:none;white-space:normal;overflow:visible}.guide-steps{grid-template-columns:1fr}.guide-hero{border-radius:19px}.guide-step{padding:17px}.guide-foot-grid{grid-template-columns:1fr}.modal{padding:20px}.modal-actions{flex-wrap:wrap}.modal-actions>*{flex:1;text-align:center;justify-content:center}}
    @media(max-width:420px){.main{padding-left:13px;padding-right:13px}.grid{gap:9px}.stat{padding:14px}.stat-value{font-size:25px}.stat-label{font-size:10px}.stat-foot{font-size:9px}.filters .toolbar{grid-template-columns:1fr}.section-head{align-items:flex-start}.section-head>.btn{white-space:nowrap}.app-actions{gap:5px}.app-actions .badge{font-size:9px}.app-actions .btn{font-size:9px}.topbar h1{font-size:21px}.guide-hero{padding:21px}.guide-hero p{font-size:12px}}
    @media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;animation:none!important;transition:none!important}}
  </style>
</head>
<body>
  <div class="shell">
    <aside>
      <a class="brand" href="/dashboard" aria-label="WNR Relay dashboard">
        <span class="brand-icon"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M24 24 11 12m13 12 13-12M24 24v14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="24" r="5.7" fill="#80ead8"/><circle cx="10" cy="11" r="4.3" fill="#a5a7ff"/><circle cx="38" cy="11" r="4.3" fill="#a5a7ff"/><circle cx="24" cy="39" r="4.3" fill="#80ead8"/></svg></span>
        <span><strong>WNR Relay</strong><small>Central Report Hub</small></span>
      </a>
      <nav class="nav" aria-label="Navigasi utama">
        <button class="active" data-page="overview" aria-current="page"><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5m0 14h16M8 15l3-4 3 2 5-7"/><path d="M16 6h3v3"/></svg></span>Ringkasan</button>
        <button data-page="apps"><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg></span>Aplikasi</button>
        <button data-page="reports"><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.8h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.8a1 1 0 0 1 1-1Z"/><path d="M14 4v4h4m-9 4h6m-6 4h6"/></svg></span>Laporan</button>
        <button data-page="guide"><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5c3.4-.8 6.1-.2 8 1.5v13c-1.9-1.7-4.6-2.3-8-1.5v-13Zm16 0c-3.4-.8-6.1-.2-8 1.5v13c1.9-1.7 4.6-2.3 8-1.5v-13Z"/></svg></span>Panduan</button>
      </nav>
      <div class="aside-bottom"><strong>Satu jalur. Semua proyek.</strong>Relay aman untuk laporan aplikasi WNR-CODE.</div>
    </aside>
    <main class="main">
      <header class="topbar">
        <div class="title-group">
          <span class="mobile-brand"><span class="brand-icon"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M24 24 11 12m13 12 13-12M24 24v14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="24" r="5.7" fill="#80ead8"/><circle cx="10" cy="11" r="4.3" fill="#a5a7ff"/><circle cx="38" cy="11" r="4.3" fill="#a5a7ff"/><circle cx="24" cy="39" r="4.3" fill="#80ead8"/></svg></span><strong>WNR Relay</strong></span>
          <div class="eyebrow">WNR-CODE · REPORT RELAY</div><h1 id="page-title">Ringkasan</h1>
        </div>
        <div class="top-actions"><span class="identity" id="identity"></span><a class="logout" href="/cdn-cgi/access/logout">Keluar</a></div>
      </header>
      <div id="error" class="error-banner" role="alert"></div>
      <section id="page-overview" class="page active">
        <div class="overview-hero">
          <div class="overview-copy">
            <div class="hero-status"><span class="live-dot"></span>Relay beroperasi <span id="overview-date"></span></div>
            <h2>Semua laporan.<br><span>Satu pusat kendali.</span></h2>
            <p>Pantau kualitas aplikasi WNR-CODE dan arahkan setiap laporan ke tim yang tepat.</p>
            <button class="btn hero-action" type="button" data-go="guide">Hubungkan aplikasi baru <span aria-hidden="true">→</span></button>
          </div>
          <div class="overview-art" aria-hidden="true"><svg viewBox="0 0 260 220" fill="none"><circle cx="130" cy="108" r="86" stroke="white" stroke-opacity=".12"/><circle cx="130" cy="108" r="60" stroke="#86ebdc" stroke-opacity=".3"/><path d="M130 108 69 60m61 48 61-48m-61 48v70" stroke="#9aefe2" stroke-width="3" stroke-linecap="round"/><circle cx="130" cy="108" r="17" fill="#8debdc"/><circle cx="66" cy="57" r="12" fill="#a6a7ff"/><circle cx="194" cy="57" r="12" fill="#a6a7ff"/><circle cx="130" cy="181" r="12" fill="#8debdc"/><circle cx="130" cy="108" r="4" fill="#163b4b"/></svg></div>
        </div>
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
        <div class="filters"><div class="toolbar"><select id="filter-app" class="control" aria-label="Filter aplikasi"><option value="">Semua aplikasi</option></select><select id="filter-type" class="control" aria-label="Filter kategori"><option value="">Semua kategori</option><option value="bug">Bug</option><option value="error">Error</option><option value="crash">Crash</option><option value="feature_request">Permintaan fitur</option><option value="security">Keamanan</option><option value="performance">Performa</option><option value="other">Lainnya</option></select><select id="filter-status" class="control" aria-label="Filter status"><option value="">Semua status</option><option value="complete">Terkirim</option><option value="pending">Diproses</option></select></div><button id="refresh-reports" class="btn secondary small">Muat ulang</button></div>
        <div class="card table-wrap"><table class="table"><thead><tr><th>Judul laporan</th><th>Aplikasi</th><th>Kategori</th><th>Versi / platform</th><th>Status</th><th>Waktu</th></tr></thead><tbody id="report-rows"></tbody></table><div class="pager"><span id="report-count"></span><div class="pager-controls"><button id="prev-page" class="btn secondary small">Sebelumnya</button><button id="next-page" class="btn secondary small">Berikutnya</button></div></div></div>
      </section>
      <section id="page-guide" class="page">
        <div class="guide-hero">
          <div class="eyebrow">Panduan koneksi · 4 langkah</div>
          <h2>Hubungkan aplikasi baru ke WNR Relay</h2>
          <p>Daftarkan aplikasi, simpan kunci pada server, lalu kirim laporan dari backend. Setelah terhubung, laporan masuk ke dashboard dan repository GitHub yang Anda pilih.</p>
          <button class="btn" data-go="apps" type="button">Mulai dari Aplikasi <span aria-hidden="true">→</span></button>
        </div>
        <div class="guide-steps">
          <article class="card guide-step"><div class="step-head"><span class="step-number">01</span><h3>Daftarkan aplikasi</h3></div><p>Buka menu <strong>Aplikasi</strong> lalu tekan <strong>Daftarkan aplikasi</strong>.</p><ol><li>Tentukan ID unik huruf kecil, misalnya <span class="inline-code">toko-online</span>.</li><li>Isi nama tampilan dan nama repository GitHub dalam organisasi <span class="inline-code">wnr-code</span>.</li><li>Pastikan repository sudah ada dan GitHub Issues aktif.</li></ol></article>
          <article class="card guide-step"><div class="step-head"><span class="step-number">02</span><h3>Simpan app_key dengan aman</h3></div><p>Relay menampilkan kunci satu kali setelah aplikasi dibuat.</p><ol><li>Salin lalu simpan sebagai secret server, contohnya <span class="inline-code">LAPORAN_APP_KEY</span>.</li><li>Simpan juga ID aplikasi sebagai <span class="inline-code">LAPORAN_APP_ID</span>.</li><li>Jangan pernah menaruh kunci di browser, repositori, atau aplikasi mobile.</li></ol></article>
          <article class="card guide-step"><div class="step-head"><span class="step-number">03</span><h3>Kirim dari backend</h3></div><p>Panggil relay dari server atau Worker backend—bukan dari kode frontend.</p>
            <div class="code-card"><div class="code-toolbar"><span>Cloudflare Worker · URL relay: <strong id="integration-domain">memuat…</strong></span><button class="btn" id="copy-integration-example" type="button">Salin kode</button></div><pre><code id="integration-example">const RELAY_URL = window.location.origin;

const response = await fetch(RELAY_URL + "/api/v1/report", {
  method: "POST",
  headers: {
    "content-type": "application/json",
    "x-app-id": env.LAPORAN_APP_ID,
    "x-app-key": env.LAPORAN_APP_KEY,
    "idempotency-key": crypto.randomUUID()
  },
  body: JSON.stringify({
    type: "bug",
    title: "Gagal menyimpan data",
    description: "Data tidak tersimpan setelah tombol diklik.",
    app_version: "1.0.0",
    platform: "web",
    metadata: { route: "/checkout" }
  })
});

const result = await response.json();
if (!response.ok) throw new Error(result.error);</code></pre></div>
          </article>
          <article class="card guide-step"><div class="step-head"><span class="step-number">04</span><h3>Pastikan relay terhubung</h3></div><p>Respon <span class="inline-code">201</span> berarti Issue dibuat; <span class="inline-code">200</span> dengan <span class="inline-code">duplicate: true</span> berarti request yang sama sudah diproses.</p><ol><li>Buka menu <strong>Laporan</strong> untuk memastikan data tampil.</li><li>Periksa link Issue di kolom judul dan repository tujuannya.</li><li>Gunakan key idempotensi yang sama hanya saat mengulang kiriman identik.</li></ol><button class="btn secondary small" type="button" data-go="reports">Lihat laporan <span aria-hidden="true">→</span></button></article>
        </div>
        <div class="guide-callout"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 2.8 20h18.4L12 3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 9v5m0 3h.01" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg><div><strong>Jaga data dan kunci tetap aman</strong>Jangan kirim password, token, data pribadi, atau isi database pengguna di laporan. Jika app_key terlanjur terbuka, rotasi dari menu Aplikasi dan perbarui secret backend.</div></div>
        <div class="card guide-foot"><h3>Pemecahan masalah cepat</h3><div class="guide-foot-grid"><div><strong>401 · kredensial salah</strong>Periksa X-App-ID dan X-App-Key di environment server.</div><div><strong>403 · aplikasi ditolak</strong>Pastikan aplikasi terdaftar dan statusnya Aktif.</div><div><strong>409 · sedang diproses</strong>Ulangi request beberapa saat lagi dengan Idempotency-Key yang sama.</div></div></div>
      </section>
    </main>
  </div>
  <div id="app-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="app-modal-title"><div class="modal"><h2 id="app-modal-title">Daftarkan aplikasi</h2><p>Repository tujuan selalu berada di organisasi wnr-code.</p><form id="app-form" class="form"><label>ID aplikasi<input name="app_id" required minlength="2" maxlength="64" pattern="[a-z0-9][a-z0-9_-]+" placeholder="contoh: toko-online"></label><label>Nama aplikasi<input name="name" required maxlength="120" placeholder="Nama yang tampil di dashboard"></label><label>Nama repository<input name="repository" required maxlength="100" pattern="[A-Za-z0-9._-]+" placeholder="contoh: toko-online"></label><div class="modal-actions"><button type="button" class="btn secondary" data-close="app-modal">Batal</button><button id="app-submit" class="btn" type="submit">Daftarkan</button></div></form></div></div>
  <div id="key-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="key-title"><div class="modal"><h2 id="key-title">Kunci aplikasi baru</h2><p>Simpan kunci ini sekarang. Kunci tidak akan ditampilkan lagi.</p><div id="key-value" class="key-display"></div><div class="warning">Mengganti kunci akan langsung menonaktifkan kunci sebelumnya. Perbarui secret di aplikasi sebelum mengirim laporan berikutnya.</div><div class="modal-actions"><button id="copy-key" class="btn secondary">Salin kunci</button><button class="btn" data-close="key-modal">Selesai</button></div></div></div>
  <div id="detail-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="detail-title"><div class="modal"><h2 id="detail-title"></h2><div id="detail-meta" class="detail-meta"></div><div id="detail-description" class="report-detail"></div><div id="detail-metadata-wrap" class="metadata-wrap"><h3>Metadata</h3><pre id="detail-metadata" class="report-detail"></pre></div><div class="modal-actions"><button class="btn secondary" data-close="detail-modal">Tutup</button><a id="detail-issue" class="btn" href="#" target="_blank" rel="noopener noreferrer">Buka GitHub Issue</a></div></div></div>
  <script>
    const $ = (selector) => document.querySelector(selector);
    const state = { apps: [], page: 1, total: 0, editingApp: "", reportsRequest: 0, modalReturnFocus: null };
    const pageNames = { overview: "Ringkasan", apps: "Aplikasi", reports: "Laporan", guide: "Panduan" };
    const typeNames = { bug: "Bug", error: "Error", crash: "Crash", feature_request: "Permintaan fitur", security: "Keamanan", performance: "Performa", other: "Lainnya" };
    const relayUrl = window.location.origin;
    const statIcons = {
      activity: ["M3 12h4l3-7 4 14 3-7h4"],
      reports: ["M6 3h9l4 4v14H6z", "M15 3v5h5", "M9 13h7", "M9 17h7"],
      apps: ["M4 4h6v6H4z", "M14 4h6v6h-6z", "M4 14h6v6H4z", "M14 14h6v6h-6z"],
      pending: ["M12 3a9 9 0 1 0 9 9", "M12 7v5l3 2", "M16 3h5v5"]
    };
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
    function svgIcon(pathData) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("aria-hidden", "true");
      for (const d of pathData) {
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", d);
        svg.append(path);
      }
      return svg;
    }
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
      titleCell.dataset.label = "Laporan";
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
      const app = document.createElement("td"); app.dataset.label = "Aplikasi"; app.append(text("div", report.app_name, "primary-cell"), text("div", report.app_id, "sub-cell"));
      const category = document.createElement("td"); category.dataset.label = "Kategori"; category.append(text("span", typeNames[report.type] || report.type || "—", "badge"));
      const status = document.createElement("td"); status.dataset.label = "Status"; status.append(badge(report.status));
      const time = text("td", date(report.created_at)); time.dataset.label = "Diterima";
      if (overview) row.append(titleCell, app, category, status, time);
      else {
        const version = text("td", [report.app_version, report.platform].filter(Boolean).join(" · ") || "—");
        version.dataset.label = "Versi / platform";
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
        $("#overview-date").textContent = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(new Date());
        const stats = [
          ["Laporan 7 hari", data.stats.last_7_days, "Masuk ke seluruh aplikasi", "activity", "violet"],
          ["Semua laporan", data.stats.reports, \`\${data.stats.delivered} sudah dikirim ke GitHub\`, "reports", "blue"],
          ["Aplikasi aktif", data.stats.enabled_apps, \`dari \${data.stats.apps} terdaftar\`, "apps", "teal"],
          ["Sedang diproses", data.stats.pending, "Menunggu pengiriman ke GitHub", "pending", "amber"]
        ];
        const grid = $("#stats"); grid.replaceChildren();
        for (const [label, value, foot, icon, tone] of stats) {
          const card = document.createElement("div"); card.className = "card stat";
          const top = document.createElement("div"); top.className = "stat-top";
          top.append(text("div", label, "stat-label"));
          const symbol = document.createElement("span"); symbol.className = \`stat-icon \${tone}\`; symbol.append(svgIcon(statIcons[icon]));
          top.append(symbol);
          card.append(top, text("div", value ?? 0, "stat-value"), text("div", foot, "stat-foot"));
          grid.append(card);
        }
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
    $("#copy-integration-example").addEventListener("click", async () => {
      const button = $("#copy-integration-example");
      try { await navigator.clipboard.writeText($("#integration-example").textContent); button.textContent = "Kode tersalin"; }
      catch { showError("Tidak dapat menyalin kode otomatis. Pilih kode lalu salin secara manual."); }
    });
    $("#filter-app").addEventListener("change", () => { state.page = 1; loadReports(); });
    $("#filter-type").addEventListener("change", () => { state.page = 1; loadReports(); });
    $("#filter-status").addEventListener("change", () => { state.page = 1; loadReports(); });
    $("#refresh-reports").addEventListener("click", loadReports);
    $("#prev-page").addEventListener("click", () => { state.page = Math.max(1, state.page - 1); loadReports(); });
    $("#next-page").addEventListener("click", () => { state.page += 1; loadReports(); });
    async function start() {
      $("#integration-domain").textContent = relayUrl;
      $("#integration-example").textContent = $("#integration-example").textContent.replace("window.location.origin", JSON.stringify(relayUrl));
      try { const session = await api("/api/v1/admin/session"); $("#identity").textContent = session.identity.email; await Promise.all([loadOverview(), loadApps()]); }
      catch (error) { showError(error.message === "Akses ditolak" ? "Silakan masuk melalui Cloudflare Access untuk membuka dashboard." : error.message); }
    }
    start();
  </script>
</body>
</html>`;

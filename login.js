export const loginHtml = `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b1221">
  <title>Masuk · WNR Relay</title>
  <style>
    :root{color-scheme:dark;--ink:#f7f9ff;--muted:#a6b0c5;--cyan:#57e3ce;--violet:#8588ff;--line:#ffffff1b}
    *{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 78% 12%,#293776 0,transparent 38%),radial-gradient(ellipse at 12% 92%,#0a756d55 0,transparent 32%),#0b1221;color:var(--ink);font:16px/1.55 Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
    a{color:inherit}.wrap{width:min(1120px,100% - 40px);min-height:100vh;margin:auto;display:flex;flex-direction:column}.top{padding:30px 0;display:flex;align-items:center;justify-content:space-between}.brand{display:flex;align-items:center;gap:12px;text-decoration:none}.mark{width:46px;height:46px;border:1px solid #ffffff25;border-radius:16px;display:grid;place-items:center;background:linear-gradient(145deg,#303c74,#132c3c);box-shadow:0 10px 32px #050a1755}.mark svg{width:29px;height:29px}.brand b{display:block;font-size:16px;letter-spacing:.01em}.brand small{display:block;color:var(--muted);font-size:12px}.secure{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);border-radius:99px;padding:8px 12px;color:#d5dcef;font-size:12px}.secure svg{width:15px;height:15px;color:var(--cyan)}
    .hero{flex:1;display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:70px;padding:50px 0 90px}.eyebrow{display:inline-flex;align-items:center;gap:9px;color:var(--cyan);font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase}.eyebrow:before{content:"";width:22px;height:1px;background:currentColor}.hero h1{font-size:clamp(42px,6vw,72px);line-height:1.03;letter-spacing:-.065em;margin:22px 0}.hero h1 span{color:var(--cyan)}.hero-copy{max-width:520px;color:#b6c0d3;font-size:17px}.features{display:flex;flex-wrap:wrap;gap:10px;margin-top:30px}.chip{border:1px solid var(--line);border-radius:99px;padding:8px 12px;color:#cbd4e5;font-size:12px;background:#ffffff08}
    .auth-card{position:relative;border:1px solid #ffffff20;border-radius:28px;padding:34px;background:linear-gradient(155deg,#1b2641e8,#101828e8);box-shadow:0 32px 100px #02061288;overflow:hidden}.auth-card:before{content:"";position:absolute;width:220px;height:220px;border-radius:50%;background:#44d8c81b;filter:blur(2px);right:-110px;top:-110px}.relay-art{position:relative;height:170px;display:grid;place-items:center;margin-bottom:18px}.relay-art:before,.relay-art:after{content:"";position:absolute;border:1px solid #70e5d72c;border-radius:50%;width:142px;height:142px}.relay-art:after{width:190px;height:190px;border-color:#8d98ff20}.relay-art svg{z-index:1;width:112px;height:112px;filter:drop-shadow(0 10px 30px #31c7b855)}.auth-card h2{position:relative;margin:0;text-align:center;font-size:24px;letter-spacing:-.03em}.auth-card p{position:relative;margin:9px auto 24px;max-width:340px;text-align:center;color:var(--muted);font-size:14px}.login-btn{position:relative;display:flex;align-items:center;justify-content:center;gap:11px;width:100%;min-height:54px;padding:13px 18px;border-radius:14px;background:linear-gradient(110deg,#72e4d0,#92f0d9);color:#08201f;text-decoration:none;font-weight:800;box-shadow:0 12px 35px #4de2c22c;transition:transform .18s ease,filter .18s ease}.login-btn:hover{transform:translateY(-2px);filter:brightness(1.04)}.login-btn svg{width:18px;height:18px}.provider-note{position:relative;margin-top:15px;color:#8f9bb3;text-align:center;font-size:11px}.auth-foot{position:relative;margin-top:27px;padding-top:19px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:12px;color:#8490a8;font-size:11px}.auth-foot span:last-child{color:#b1bad0}.bottom{padding:0 0 22px;display:flex;justify-content:space-between;color:#737f97;font-size:11px}.bottom a{text-decoration:none}.bottom a:hover{color:var(--cyan)}
    :focus-visible{outline:3px solid var(--cyan);outline-offset:4px}
    @media(max-width:800px){.hero{grid-template-columns:1fr;gap:36px;padding:28px 0 58px}.hero-copy{font-size:15px}.auth-card{width:min(100%,480px);margin:auto}.hero h1{font-size:clamp(42px,10vw,62px)}}
    @media(max-width:520px){.wrap{width:min(100% - 28px,440px)}.top{padding:19px 0}.brand{gap:9px}.mark{width:40px;height:40px;border-radius:14px}.brand b{font-size:14px}.secure{padding:7px 9px;font-size:10px}.hero{padding:22px 0 36px;gap:26px}.hero h1{margin:15px 0;font-size:43px}.hero-copy{font-size:14px}.features{margin-top:20px;gap:7px}.chip{font-size:10px;padding:7px 9px}.auth-card{padding:23px 19px;border-radius:22px}.relay-art{height:130px}.relay-art:before{width:110px;height:110px}.relay-art:after{width:150px;height:150px}.relay-art svg{width:90px;height:90px}.auth-card h2{font-size:21px}.auth-foot{font-size:10px}.bottom{padding-bottom:14px;font-size:10px}}
    @media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;transition:none!important}}
  </style>
</head>
<body>
  <div class="wrap">
    <header class="top">
      <a class="brand" href="/" aria-label="WNR Relay beranda">
        <span class="mark"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M24 24 11 12m13 12 13-12M24 24v14" stroke="#80ead8" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="24" r="5.7" fill="#80ead8"/><circle cx="10" cy="11" r="4.3" fill="#a4a5ff"/><circle cx="38" cy="11" r="4.3" fill="#a4a5ff"/><circle cx="24" cy="39" r="4.3" fill="#80ead8"/></svg></span>
        <span><b>WNR Relay</b><small>Central Report Hub</small></span>
      </a>
      <span class="secure"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 10V7a6 6 0 0 1 12 0v3m-13 0h14v11H5V10Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 14v3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>Akses admin terlindungi</span>
    </header>
    <main class="hero">
      <section>
        <div class="eyebrow">Satu jalur. Semua laporan.</div>
        <h1>Kelola laporan.<br><span>Jaga kualitas.</span></h1>
        <p class="hero-copy">Pusat kendali untuk menerima laporan bug, error, dan permintaan fitur dari seluruh aplikasi WNR-CODE—langsung menuju repository yang tepat.</p>
        <div class="features"><span class="chip">↗ Routing ke GitHub Issues</span><span class="chip">◈ Kunci aplikasi aman</span><span class="chip">⌁ Pantau aktivitas</span></div>
      </section>
      <section class="auth-card" aria-labelledby="login-title">
        <div class="relay-art"><svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><circle cx="50" cy="50" r="42" stroke="#66dfd0" stroke-opacity=".22"/><circle cx="50" cy="50" r="29" stroke="#9c9eff" stroke-opacity=".25"/><path d="M50 50 24 26m26 24 26-24M50 50v28" stroke="#9deee0" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="10" fill="#83ecd9"/><circle cx="22" cy="24" r="7" fill="#a5a7ff"/><circle cx="78" cy="24" r="7" fill="#a5a7ff"/><circle cx="50" cy="81" r="7" fill="#83ecd9"/></svg></div>
        <h2 id="login-title">Masuk ke workspace</h2>
        <p>Lanjutkan dengan akun admin yang telah diizinkan oleh Cloudflare Access.</p>
        <a class="login-btn" href="/dashboard">Masuk ke dashboard<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <div class="provider-note">Login Google atau GitHub akan ditampilkan oleh Cloudflare Access.</div>
        <div class="auth-foot"><span>Enkripsi &amp; autentikasi terkelola</span><span>WNR · REPORT RELAY</span></div>
      </section>
    </main>
    <footer class="bottom"><span>© WNR-CODE · Report Relay</span><a href="/health">Status layanan: aktif</a></footer>
  </div>
</body>
</html>`;

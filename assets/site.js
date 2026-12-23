// مصلحة برو Pro — official site behaviour: theme toggle, reveal-on-scroll, ribbon marquee,
// screenshot tabs, and the latest release (version, size, direct download link) from GitHub.
(() => {
  const root = document.documentElement;
  const saved = localStorage.getItem('mp-theme');
  if (saved) root.dataset.theme = saved;
  document.getElementById('theme').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('mp-theme', root.dataset.theme);
  });

  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  // Ribbon text slides along the wave.
  const tp = document.getElementById('ribbonText');
  if (tp && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let off = 0; const step = () => { off = (off + 0.03) % 50; tp.setAttribute('startOffset', `${-off}%`); requestAnimationFrame(step); }; step();
  }

  // Screenshot tabs.
  const img = document.getElementById('shotImg'); const cap = document.getElementById('shotCap');
  document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.tabs button').forEach((x) => x.classList.toggle('on', x === b));
    img.style.opacity = 0;
    setTimeout(() => { img.src = `assets/shots/${b.dataset.img}.webp`; cap.textContent = b.dataset.cap; img.onload = () => { img.style.opacity = 1; }; }, 180);
  }));

  document.getElementById('yr').textContent = new Date().getFullYear();

  // Latest release from GitHub: direct installer link + version and size.
  fetch('https://api.github.com/repos/hbouzourdaz/maslaha-pro-releases/releases/latest')
    .then((r) => (r.ok ? r.json() : null))
    .then((rel) => {
      if (!rel) return;
      const exe = (rel.assets || []).find((a) => /\.exe$/i.test(a.name));
      const v = String(rel.tag_name || '').replace(/^v/, '');
      if (exe) document.querySelectorAll('.dl-link').forEach((a) => { a.href = exe.browser_download_url; });
      document.querySelectorAll('.ver').forEach((s) => { s.textContent = v.split('.')[0] || s.textContent; });
      const mb = exe ? ` — ${(exe.size / 1048576).toFixed(0)} م.ب` : '';
      document.getElementById('meta').textContent = `الإصدار ${v}${mb} — ويندوز 10 أو أحدث (64 بت) — الترخيص 2000 دج`;
    })
    .catch(() => {});

  // Android app: newest published release that carries an APK; otherwise the fixed link in the page stays.
  fetch('https://api.github.com/repos/hbouzourdaz/maslaha-pro-releases/releases?per_page=15')
    .then((r) => (r.ok ? r.json() : []))
    .then((list) => {
      const apk = list.filter((r) => !r.draft && !r.prerelease).flatMap((r) => r.assets || []).find((a) => /\.apk$/i.test(a.name));
      if (!apk) return;
      document.querySelectorAll('.dl-apk').forEach((a) => { a.href = apk.browser_download_url; });
      document.getElementById('apkSize').textContent = (apk.size / 1048576).toFixed(0);
      const v = apk.name.match(/\d+\.\d+\.\d+/); if (v) document.getElementById('apkVer').textContent = v[0];
    })
    .catch(() => {});
})();

/* ready-made activation request message */
(() => {
  const msg = 'السلام عليكم أستاذ Hakim BOUZOURDAZ\nأرغب في تفعيل برنامج «مصلحة برو» (2000 دج).\nرمز الجهاز: ';
  const set = (id, url) => { const a = document.getElementById(id); if (a) a.href = url; };
  set('c-tg', 'https://t.me/hbouzourdaz?text=' + encodeURIComponent(msg));
  set('c-wa', 'https://wa.me/213549523594?text=' + encodeURIComponent(msg));
  set('c-em', 'mailto:hbouzourdaz@gmail.com?subject=' + encodeURIComponent('طلب تفعيل مصلحة برو') + '&body=' + encodeURIComponent(msg));
})();

document.querySelectorAll('.copy-rip').forEach((b) => b.onclick = async () => { const el = b.parentNode.querySelector('.num'); try { await navigator.clipboard.writeText(el.textContent.trim()); } catch (e) { const r = document.createRange(); r.selectNodeContents(el); getSelection().removeAllRanges(); getSelection().addRange(r); document.execCommand('copy'); } b.textContent = 'تم النسخ ✓'; setTimeout(() => { b.textContent = 'نسخ'; }, 1600); });

/* phone menu */
(() => {
  const nav = document.querySelector('.nav'), b = document.getElementById('menuBtn');
  if (!nav || !b) return;
  b.onclick = () => nav.classList.toggle('open');
  nav.querySelectorAll('.links a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));
})();

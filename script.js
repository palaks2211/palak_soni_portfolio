{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const L = '#d8cbfb', T = '#f4f0ff', M = '#a78bea', D = '#6a49c4', I = '#2b1b52', P = '#d42a80', W = '#fff';

/* Drawn placeholders, used until a real image is added in work.js */
const r = (x, y, w, h, f, q = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
const c = (x, y, q, f) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
const lines = (x, y, ws, f, h = 12, g = 24) => ws.map((w, i) => r(x, y + i * g, w, h, f, h / 2)).join('');
const svg = (w, h, s) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${s}</svg>`;
const petal = (x, y, s, f, m = W) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-52" rx="36" ry="50" transform="rotate(${a})" fill="${f}"/>`).join('')}<circle r="24" fill="${m}"/></g>`;
const H = { square: 400, post: 500, story: 711 };
const draw = {
  social(i, shape = 'post') {
    const h = H[shape], b = h - 40;
    return svg(400, h, [
      () => r(0, 0, 400, h, D) + petal(270, 170, 1.9, L, P) + lines(36, b - 100, [250, 190], W, 26, 40) + r(36, b - 14, 110, 26, P, 13),
      () => r(0, 0, 400, h, L) + `<path d="M0 ${h}V190A200 200 0 0 1 400 190V${h}z" fill="${W}"/>` + lines(90, 170, [220, 180, 200], I, 22, 40) + r(90, 310, 100, 30, P, 15),
      () => r(0, 0, 400, h, T) + r(50, 110, 300, 360, M, 150) + c(200, 290, 84, W) + c(200, 290, 42, P) + lines(70, h - 180, [260, 200], I, 26, 42) + r(140, h - 80, 120, 34, I, 17),
      () => r(0, 0, 400, h, W) + r(0, 0, 400, 230, M) + c(110, 230, 80, I) + c(200, 230, 80, P) + c(290, 230, 80, L) + lines(36, 360, [300, 240], I, 26, 42) + lines(36, 450, [130], M, 12),
      () => r(0, 0, 400, h, I) + `<path d="M0 400 400 0v400z" fill="${D}"/>` + lines(36, 50, [240, 170], W, 28, 44) + petal(290, 280, 1.1, L, W),
      () => r(0, 0, 400, h, P) + [0, 1, 2, 3, 4].map(k => `<circle cx="200" cy="250" r="${190 - k * 38}" fill="${[M, L, W, P, W][k]}"/>`).join('') + lines(60, 520, [280, 210], W, 28, 46) + r(60, 625, 130, 34, W, 17)
    ][i % 6]());
  },
  web(i) {
    const a = [L, M, T][i % 3], k = [D, I, P][i % 3], y = 380;
    return svg(400, 1100, r(0, 0, 400, 1100, W) + r(24, 20, 60, 12, I, 6) + [230, 280, 330].map(x => r(x, 22, 36, 8, M, 4)).join('')
      + r(0, 52, 400, 300, a) + [petal(300, 210, 1.2, W, P), r(220, 90, 150, 262, W, 14) + r(236, 110, 118, 110, M, 8) + lines(236, 240, [118, 80], L, 10, 22), c(310, 200, 86, L) + c(310, 200, 46, P)][i % 3]
      + lines(24, 130, [180, 150], I, 20, 32) + lines(24, 208, [160, 130], D, 8, 18) + r(24, 262, 96, 30, k, 15)
      + [0, 1, 2].map(n => r(24 + n * 122, y, 108, 130, T, 8) + c(52 + n * 122, y + 34, 14, [P, M, D][n]) + lines(38 + n * 122, y + 66, [70, 50], M, 8, 18)).join('')
      + r(24, 550, 170, 170, M, 8) + lines(218, 580, [150, 110], I, 16, 28) + lines(218, 650, [158, 150, 120], L, 8, 18)
      + r(206, 750, 170, 150, L, 8) + lines(24, 775, [150, 120], I, 16, 28) + lines(24, 840, [150, 130], L, 8, 18)
      + r(0, 940, 400, 160, I) + lines(100, 980, [200], W, 18) + r(150, 1025, 100, 32, P, 16));
  },
  email(i) {
    const a = [D, L, P, M][i % 4], k = [W, I, W, I][i % 4];
    return svg(400, 900, r(0, 0, 400, 900, T) + r(24, 24, 352, 852, W) + r(165, 44, 70, 14, I, 7) + r(24, 80, 352, 230, a)
      + [petal(200, 160, .8, L, P), r(120, 100, 160, 120, W, 8) + `<path d="M120 100l80 66 80-66" fill="none" stroke="${D}" stroke-width="6"/>`, c(200, 160, 62, W) + c(200, 160, 32, D), r(150, 104, 100, 110, W, 50)][i % 4]
      + lines(110, 246, [180], k, 18) + r(155, 278, 90, 20, k, 10) + lines(56, 344, [288, 288, 200], M, 9, 20)
      + [0, 1].map(n => r(56 + n * 150, 430, 138, 130, [L, T][n]) + c(125 + n * 150, 495, 34, [P, M][n]) + lines(56 + n * 150, 576, [110, 70], I, 9, 18)).join('')
      + r(24, 650, 352, 120, L) + lines(90, 676, [220], I, 16) + r(145, 712, 110, 32, P, 16) + lines(120, 800, [160], M, 8) + [0, 1, 2].map(n => c(170 + n * 30, 842, 9, D)).join(''));
  }
};
const art = (p, kind, i) => p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">` : draw[kind](i, p.shape);

$$('[data-ph]').forEach(e => { const [k, i] = e.dataset.ph.split(':'); e.innerHTML = draw[k](+i); });

const looks = [[D, W, L, P], [L, I, W, D], [T, I, M, P], [I, W, D, L]];
const shapes = [
  (a, b) => petal(150, 150, 1.4, a, b),
  (a, b) => [0, 1, 2].map(k => r(40 + k * 75, 60 + k * 45, 60, 220, k == 1 ? b : a, 30)).join(''),
  (a, b) => c(150, 150, 130, a) + c(150, 150, 60, b),
  (a, b) => `<path d="M20 190c50-150 100-150 90-30s70 60 100-40 70 10 80 50" fill="none" stroke="${a}" stroke-width="34" stroke-linecap="round"/>` + c(250, 60, 28, b)
];
const link = (u, n) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="Visit ${esc(n)}">Visit site</a>` : '';
const host = u => u ? new URL(u).hostname.replace('www.', '') : '';
const site = (p, i) => { const [bg, fg, a, b] = looks[i % 4]; return `<div><div class="frame"><div class="bar"><i></i><i></i><i></i><span>${esc(host(p.url))}</span></div>${p.image ? `<button type="button" class="cover" aria-label="Open the ${esc(p.name)} design">${art(p)}</button>` : `<div class="cover"><div class="type" aria-hidden="true" style="background:${bg};color:${fg}"><svg viewBox="0 0 300 300">${shapes[(i + (i >> 2)) % 4](a, b)}</svg><b>${esc(p.name)}</b></div></div>`}</div><div class="cap"><div><h4>${esc(p.name)}</h4><p>${esc(p.what)}</p></div>${link(p.url, p.name)}</div></div>`; };
const row = p => { const s = `<h4>${esc(p.name)}</h4><p>${esc(p.what)}</p>`; return p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${s}<em>Visit</em></a>` : `<div>${s}</div>`; };
const piece = (kind, tall) => (p, i) => `<button type="button" class="piece" data-k="${kind}" data-i="${i}"><span class="win${tall ? ' tall' : ''}">${art(p, kind == 'landing' ? 'web' : kind, i)}</span><span class="t">${esc(p.name)}${p.image ? '' : '<small>Placeholder</small>'}</span></button>`;

const ratio = { wide: 16 / 9, square: 1, post: .8, story: 9 / 16 };
const size = p => { const [w, h] = String(p.shape).split('x').map(Number); return ratio[p.shape] || w / h || 1; };
const fit = (html, p) => html.replace('class="', `style="--r:${size(p)}" class="`);
const clip = p => `<div class="piece"><span class="win"><video src="${esc(p.video)}" poster="${esc(p.image)}" aria-label="${esc(p.name)}" controls muted loop playsinline preload="none"></video></span><span class="t">${esc(p.name)}</span></div>`;

const groups = [
  ['websites', 'Websites', `<div class="sites">${WORK.websites.map(site).join('')}</div><div class="rows">${WORK.moreSites.map(row).join('')}</div>`],
  ['landing-pages', 'Landing pages', `<div class="strip landing">${WORK.landing.map(piece('landing', 1)).join('')}</div>`],
  ['social', 'Social creatives', [['Festive posts', WORK.festive], ['Promotional posts', WORK.promo]].map(([t, l]) => `<h4>${t}</h4><div class="flow mid">${l.map((p, i) => fit(piece('social')(p, i), p)).join('')}</div>`).join('')],
  ['banners', 'Banners', `<div class="flow low">${WORK.banners.map((p, i) => fit(piece('banners')(p, i), p)).join('')}</div>`],
  ['videos', 'Videos', `<p class="note">Motion ads and stories for Dynacart.</p><div class="flow">${WORK.videos.map(p => fit(clip(p), p)).join('')}</div>`],
  ['email', 'Email marketing', `<div class="strip email">${WORK.email.map(piece('email', 1)).join('')}</div>`],
  ['logos', 'Logos', `<div class="flow mid">${WORK.logos.map((p, i) => fit(piece('logos')(p, i), p)).join('')}</div>`]
].filter(([id]) => id != 'landing-pages' || WORK.landing.some(p => p.image));
$$('.pills a').forEach(a => { if (!groups.some(([id]) => a.hash == '#' + id)) a.remove(); });
$('#groups').innerHTML = groups.map(([id, t, h]) => `<div class="group" id="${id}"><h3>${t}</h3>${h}</div>`).join('');
$('.filters').innerHTML = [['all', 'All'], ...groups].map(([id, t]) => `<button type="button" data-f="${id}" aria-pressed="${id == 'all'}">${t}</button>`).join('');
const show = f => { $$('.group').forEach(g => g.hidden = f != 'all' && g.id != f); $$('.filters button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f == f)); };
$('.filters').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.f); });
$$('.pills a').forEach(a => a.addEventListener('click', () => show('all')));

/* Full view of a piece */
const view = $('#view');
$('#groups').addEventListener('click', e => { const b = e.target.closest('button.piece, button.cover'); if (!b) return; $('div', view).innerHTML = ($('.win', b) || b).innerHTML; const cover = b.classList.contains('cover'); view.style.width = `min(94vw, ${cover ? Math.min(1100, ($('img', b).naturalWidth || 550) * 2) : Math.max(720, (parseFloat(b.style.getPropertyValue('--r')) || 1) * 600)}px)`; view.showModal(); view.scrollTop = 0; });
$('#shut').addEventListener('click', () => view.close());
view.addEventListener('click', e => { if (e.target == view) view.close(); });

/* Videos play without sound while they are on screen, and stop when they leave */
if (motion) {
  const watch = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: .5 });
  $$('video').forEach(v => watch.observe(v));
}

/* Current tab */
const tabs = $$('nav a'), secs = tabs.map(a => $(a.getAttribute('href')));
const mark = () => { let n = -1; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) n = i; }); tabs.forEach((a, i) => { a.classList.toggle('on', i == n); i == n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); };
addEventListener('scroll', mark, { passive: true }); mark();

/* Photo, character and note can be dragged with a mouse, and lean towards the pointer */
if (matchMedia('(pointer: fine)').matches) {
  const items = $$('.drag').map((el, i) => ({ el, x: 0, y: 0, d: [8, 18, 12][i] }));
  const put = (o, a = 0, b = 0) => o.el.style.translate = `${o.x + a * o.d}px ${o.y + b * o.d}px`;
  items.forEach(o => {
    o.el.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); o.el.setPointerCapture(e.pointerId); o.sx = e.clientX - o.x; o.sy = e.clientY - o.y; o.el.classList.add('held'); });
    o.el.addEventListener('pointermove', e => { if (o.el.classList.contains('held')) { o.x = e.clientX - o.sx; o.y = e.clientY - o.sy; put(o); } });
    for (const t of ['pointerup', 'pointercancel']) o.el.addEventListener(t, () => o.el.classList.remove('held'));
  });
  if (motion) $('.board').addEventListener('pointermove', e => { if ($('.held')) return; items.forEach(o => put(o, e.clientX / innerWidth - .5, e.clientY / innerHeight - .5)); });
}

$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('palaksoni6224@gmail.com'); b.textContent = 'Copied'; }
  catch { getSelection().selectAllChildren($('.mail')); b.textContent = 'Selected, press copy'; }
  setTimeout(() => b.textContent = 'Copy email', 2000);
});
}

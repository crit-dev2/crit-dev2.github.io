// Crit website. The opening plays by itself: Crit's mark snaps together, the games fly out of it and circle, and when the app
// comes into view they land on its shelf, where a short film shows Crit in use. Scrolling only starts things; it never drives
// them, so nothing can stop halfway. After it, things to try: the app's screens, the search, clips, FPS, a crosshair to draw,
// a download that raises the ping, the phone and the looks. Nothing flashes, and all of it rests off screen.
// Loaded in <head>, so the page is marked before it first paints: .scripted means scripts work, .js that motion is
// welcome too. Without either, everything is simply there.
(() => {
'use strict';
const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.add('scripted'); if (!still) root.classList.add('js');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], all = $$, moving = !still;
const clamp = v => Math.max(0, Math.min(1, v)), span = (a, b, p) => clamp((p - a) / (b - a)), ease = t => t * t * t * (t * (t * 6 - 15) + 10), mix = (a, b, t) => a + (b - a) * t;
let near = false;

document.addEventListener('DOMContentLoaded', () => {
  const top = $('#top'), line = () => top.classList.toggle('scrolled', scrollY > 8); line(); addEventListener('scroll', line, { passive: true });
  if (!$('.stage')) return;
  downloads(); menu(); tour(); film(); stage(); app(); quick(); play(); aim(); lag(); trace(); couch(); hands(); visit(); shortcuts();
  const live = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('live', e.isIntersecting)), { threshold: 0.2 }); $$('[data-live]').forEach(e => live.observe(e));
  const came = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); came.unobserve(e.target); } }), { threshold: 0.12 }); $$('[data-in]').forEach(e => came.observe(e));
});

  let watch = () => {}, land = () => {}, lit = () => {};
  function stage() {
    const box = $('.stage'), tour = $('.tour', box), win = $('.screen', tour), layer = $('.flight', box), group = $('.blades', layer), blades = $$('img', group), cards = $$('.card', layer), pics = $$('.card img', layer), calm = $('.calm', box), core = $('.core', layer), cv = $('.sparks', layer), ctx = cv.getContext('2d');
    // Where each game stands on the shelf in the picture of Crit's own 1600 by 900 window.
    const spot = i => i === 0 ? [192, 699.5, 115.4] : [192 + i * 128, 707.9, 104.2], SNAP = 0.86, n = cards.length, u = cards.map(() => 0), ways = [[1, -1], [1, 0.9], [-1, 1], [-1, -0.8]];
    // The games pass low enough that Crit's mark stays whole; where it's narrow they're a little smaller.
    let slim = false, W, H, B, cx, cy, cw, at, vh, D, run = 0, last = 0, age = 0, dir = 0, since = 0, seen = true, ready = false, done = false, held = false;
    const dot = document.createElement('canvas'); dot.width = dot.height = 32; { const c = dot.getContext('2d'); lit = () => { const css = getComputedStyle(root), a1 = css.getPropertyValue('--a1').trim(), a2 = css.getPropertyValue('--a2').trim(), g = c.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, `color-mix(in oklab, ${a2} 45%, #fff)`); g.addColorStop(0.25, a2); g.addColorStop(1, `color-mix(in srgb, ${a1} 0%, transparent)`); c.clearRect(0, 0, 32, 32); c.fillStyle = g; c.fillRect(0, 0, 32, 32); }; try { lit(); } catch { const g = c.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, '#ffe2b8'); g.addColorStop(0.25, '#ff9a4c'); g.addColorStop(1, 'rgba(255,74,43,0)'); c.fillStyle = g; c.fillRect(0, 0, 32, 32); lit = () => {}; } }
    const drift = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), s: 2 + Math.random() * 6, v: 0.006 + Math.random() * 0.012, w: Math.random() * 7 })), fly = Array.from({ length: 64 }, (_, i) => ({ a: i * 2.4 + Math.random(), r: 0.3 + Math.random() * 0.9, s: 4 + Math.random() * 12 }));
    const size = () => {
      const o = box.getBoundingClientRect(), w = win.getBoundingClientRect(), M = group.offsetWidth; B = M / 0.66; W = box.clientWidth; slim = W < 1000; vh = innerHeight; cx = W / 2; cy = group.offsetTop + M * 0.577; cw = cards[0].offsetWidth;
      at = { x: w.left - o.left, y: w.top - o.top, w: w.width, h: w.height, top: w.top + scrollY }; H = Math.min(at.y, B * 1.5); D = Math.min(devicePixelRatio || 1, 1.5);
      if (!still) { cv.width = W * D; cv.height = H * D; cv.style.width = W + 'px'; cv.style.height = H + 'px'; }
      if (still) cards.forEach((c, i) => set(c, orbit(i, 0.9)));
    };
    // The circle, seen a little from above: near games are large and pass in front of the mark, far ones small and behind it.
    const orbit = (i, turn) => { const a = i / n * Math.PI * 2 + turn, near = (Math.sin(a) + 1) / 2, rx = Math.max(Math.min(W * 0.43, B * 1.75), B * 0.62); return { x: cx + Math.cos(a) * rx, y: cy + B * 0.09 + Math.sin(a) * B * 0.3 - Math.cos(a) * B * 0.07, s: (0.46 + near * 0.54) * (slim ? 0.84 : 0.88), o: 1, d: 0.38 + near * 0.62, r: Math.cos(a) * 5, z: near > 0.5 ? 22 + Math.round(near * 20) : Math.round(near * 20) }; };
    const set = (c, p) => { c.style.transform = `translate3d(${(p.x - cw / 2).toFixed(2)}px,${(p.y - cw * 0.75).toFixed(2)}px,0) rotate(${p.r.toFixed(2)}deg) scale(${p.s.toFixed(4)})`; c.style.opacity = p.o.toFixed(3); c.firstChild.style.opacity = p.d.toFixed(3); if (c._z !== p.z) c.style.zIndex = c._z = p.z; };
    const out = t => 1 - Math.pow(1 - t, 4), soft = t => t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
    const draw = now => {
      run = 0; const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016; last = now; since += dt; const rests = held && age > SNAP + 1.7; if (!rests) age += dt;
      const hit = age - SNAP, h = Math.max(hit, 0), top = scrollY < H + 72;
      if (top) {
        // The mark: each blade comes in fast, stops dead, and the whole thing gives a little.
        const give = hit > 0 ? Math.exp(-6 * h) * Math.sin(19 * h) : 0;
        blades.forEach((b, i) => { const k = clamp((age - i * 0.07) / 0.62), far = 1 - Math.pow(k, 2.6), d = far * Math.max(W * 0.62, B * 1.4), [x, y] = ways[i], idle = clamp(h / 1.5) * (1.6 + 1.3 * Math.sin(age * 0.8 + i * 1.7)); b.style.transform = `translate3d(${(x * (d + give * B * 0.05 + idle)).toFixed(1)}px,${(y * (d * 0.7 + give * B * 0.05 + idle)).toFixed(1)}px,0) rotate(${(far * (i % 2 ? -110 : 130)).toFixed(1)}deg) scale(${(1 + far * 1.1).toFixed(3)})`; b.style.opacity = Math.min(1, k * 4); });
        const calm = clamp(h / 1.4); group.style.transform = `perspective(1400px) rotateY(${(Math.sin(h * 0.55) * 15 * calm).toFixed(2)}deg) rotateX(${(Math.sin(h * 0.41 + 1) * 7 * calm - 5.9 * calm).toFixed(2)}deg) scale(${(1 + give * 0.07).toFixed(4)})`;
        core.style.opacity = (hit < 0 ? 0 : 0.28 + 0.62 * clamp(h / 0.14) * Math.exp(-2.6 * Math.max(h - 0.14, 0))).toFixed(3); core.style.transform = `scale(${(hit < 0 ? 0.3 : 1 + 0.35 * Math.exp(-2.4 * h)).toFixed(3)})`;
      }
      // The games: out of the mark, round it, and down into the app or back up again.
      const turn = age * 0.105 + 1.5 * (1 - Math.exp(-1.9 * h)); let all = true, none = true;
      cards.forEach((c, i) => {
        const wait = (dir ? i : n - 1 - i) * 0.045; if (since > wait) u[i] = clamp(u[i] + (dir ? 1 : -1) * dt / 1.05); if (u[i] < 1) all = false; if (u[i] > 0) none = false;
        if (!top && !u[i]) return;
        const p = orbit(i, turn), k = out(clamp((h - i * 0.03) / 1.15)); p.x = mix(cx, p.x, k); p.y = mix(cy, p.y, k); p.s *= mix(0.12, 1, k); p.o *= hit > 0 ? clamp(k * 3) : 0;
        if (u[i]) { const [sx, sy, sw] = spot(i), q = at.h / 900, t = soft(u[i]), bow = Math.sin(t * Math.PI); p.x = mix(p.x, at.x + sx * q, soft(clamp(u[i] * 1.08))); p.y = mix(p.y, at.y + sy * q, t); p.s = mix(p.s, sw * q / cw, t) + bow * 0.16; p.r = mix(p.r, 0, t) + bow * (i % 2 ? -7 : 7); p.o = Math.min(1, mix(p.o, 1, t * 3)) * (1 - span(at.w - sw * q * 0.4, at.w, sx * q) * t); p.d = Math.min(1, mix(p.d, 1, t * 3)); p.z = 45; }
        set(c, p);
      });
      layer.classList.toggle('over', !none);
      if (all && dir && !done) { done = true; tour.classList.add('landed'); setTimeout(() => { if (done) { layer.classList.add('gone'); watch(true); } }, 260); }
      if (top) sparks(h, age);
      if ((top && !rests) || !(dir ? all : none)) wake(); else last = 0;
    };
    const sparks = (h, age) => {
      ctx.setTransform(D, 0, 0, D, 0, 0); ctx.clearRect(0, 0, W, H); const calm = clamp(age / 2);
      for (const d of drift) { const y = ((d.y - age * d.v) % 1 + 1) % 1; ctx.globalAlpha = calm * (0.32 + 0.28 * Math.sin(age + d.w)) * Math.min(1, y * 6, (1 - y) * 5); ctx.drawImage(dot, (d.x + Math.sin(age * 0.3 + d.w) * 0.01) * W, y * H, d.s, d.s); }
      const f = h / 1.7; if (f > 0 && f < 1) { const e = 1 - Math.pow(1 - f, 3), R = Math.max(W * 0.5, B * 0.9); for (const s of fly) { const q = e * s.r * R; ctx.globalAlpha = Math.min(1, f * 14) * Math.pow(1 - f, 1.6); ctx.drawImage(dot, cx + Math.cos(s.a) * q - s.s / 2, cy + Math.sin(s.a) * q * 0.62 + f * f * 50 - s.s / 2, s.s, s.s); } }
    };
    const wake = () => { if (!run && ready && seen && !document.hidden) run = requestAnimationFrame(draw); };
    const go = to => { dir = to; since = 0; if (!to) { done = false; layer.classList.remove('gone'); tour.classList.remove('landed'); watch(false); live.reset(); if (shown) show(0); } wake(); };
    // Down when the shelf can be seen, back up when the app has left the screen again below.
    const check = () => { const y = at.top - scrollY; if (!dir && y + at.h * 0.72 < vh) go(1); else if (dir && y + at.h * 0.2 > vh && !tour.querySelector(':focus-visible')) go(0); };
    land = () => { if (still || done) return; dir = 1; u.fill(1); done = true; tour.classList.add('landed'); layer.classList.add('gone'); watch(true); };
    size(); new ResizeObserver(size).observe(box); if (still) return;
    calm.addEventListener('click', () => { held = !held; calm.classList.toggle('off', held); calm.setAttribute('aria-pressed', held); calm.setAttribute('aria-label', held ? 'Play the animation' : 'Pause the animation'); last = 0; wake(); });
    if (scrollY > H * 0.7) { age = 9; if (at.top - scrollY + at.h * 0.72 < vh) land(); }
    // It starts once its pictures are there, so nothing pops in on the way.
    Promise.race([Promise.all([...blades, ...pics].map(i => i.decode().catch(() => {}))), new Promise(r => setTimeout(r, 1800))]).then(() => { ready = true; last = 0; wake(); check(); });
    new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; last = 0; wake(); }).observe(box);
    addEventListener('scroll', () => { if (ready) check(); wake(); }, { passive: true }); document.addEventListener('visibilitychange', () => { last = 0; wake(); });
  }
  // Crit itself, running in the page: app/ holds its real screens (scripts/try-app.py). By itself it goes from game to game;
  // a click hands it over. Phones, tablets and anyone saving data get the film instead.
  const able = matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)').matches && 'WebAssembly' in window && !(navigator.connection && navigator.connection.saveData);
  const live = { on: false, using: false, go() {}, reset() {}, wear() {}, leave() {} };
  function app() {
    if (!able) return; running();
    const box = $('.tour .screen'), stand = document.createElement('iframe'), take = $('.try', box), open = $('.tour .open'); let near = false, at = 0, wait = 0, look = 0, doc;
    stand.className = stand.id = 'crit'; stand.title = 'Crit, running in this page with example games. Press Escape to leave it.'; stand.inert = true; stand.tabIndex = -1;
    const strip = () => $$('.strip-game:not(.strip-all)', doc).slice(0, 11), tab = name => $$('.rail .tab', doc).find(t => t.title === name), home = () => $('.rail-mark', doc).click();
    const fit = () => stand.style.setProperty('--z', box.clientWidth / 1600), rest = () => { stand.style.display = near && !document.hidden ? '' : 'none'; };
    const using = yes => { live.using = yes; stand.inert = !yes; box.classList.toggle('using', yes); open.tabIndex = yes ? -1 : 0; if (yes) stand.contentWindow.focus(); };
    live.leave = () => { using(false); setTimeout(() => open.focus({ preventScroll: true }), 80); };
    const tell = what => doc.documentElement.dispatchEvent(new stand.contentWindow.Event(what));
    // The tabs over the window follow where the person goes inside it.
    const big = () => $('.app.on-console', doc), desk = () => { if (big()) doc.dispatchEvent(new stand.contentWindow.KeyboardEvent('keydown', { key: 'F11', bubbles: true })); };
    const sync = () => setTimeout(() => { if (!live.using) return; if (big()) return follow('Console mode'); const t = $('.rail .tab[aria-current=page]', doc); if (t) follow(t.title); }, 60);
    live.go = name => { wait = 0; if (name === 'Console mode') { if (!big()) $('.tb-console', doc)?.click(); return; } desk(); if (name === 'Launchpad') home(); else tab(name)?.click(); };
    live.wear = name => { live.look = name; if (!live.on) return; doc.documentElement.dataset.look = name; tell('look'); };
    live.reset = () => { if (!live.on) return; using(false); tell('rest'); desk(); home(); at = wait = 0; setTimeout(() => { const s = strip()[0]; if (s && !s.classList.contains('on')) s.click(); }, 30); };
    const ready = () => {
      try { doc = stand.contentDocument; } catch { return; }
      if (!doc || $$('.strip-game', doc).length < 11 || !$('.behind-art.shown', doc) || $('.app.waiting, .app.opening', doc)) return;
      clearInterval(look); live.on = true; doc.addEventListener('click', sync, true); doc.addEventListener('keydown', pressed); doc.addEventListener('keyup', sync, true); doc.documentElement.addEventListener('leave', live.leave); box.classList.add('running'); joined(); if (live.look) live.wear(live.look); rest();
    };
    const begin = () => {
      stand.src = 'app/index.html'; box.insertBefore(stand, $('.empty', box)); fit(); new ResizeObserver(fit).observe(box); look = setInterval(ready, 150);
      setTimeout(() => { if (live.on) return; clearInterval(look); live.off = true; stand.hidden = true; alone(); film.set(); }, 20000);
    };
    // The first click already counts: it reaches whatever it was on.
    take.addEventListener('click', e => { using(true); tried(); const r = box.getBoundingClientRect(), z = r.width / 1600, hit = doc.elementFromPoint((e.clientX - r.left) / z, (e.clientY - r.top) / z), on = hit && (hit.closest('button, a, input, [role=button], [tabindex]') || hit); if (on) { if (on.focus) on.focus({ preventScroll: true }); if (on.click) on.click(); } });
    open.addEventListener('click', () => { using(true); tried(); const r = box.getBoundingClientRect(), bar = $('.top').offsetHeight, room = innerHeight - bar; scrollBy({ top: r.top - bar - Math.max(4, (room - r.height) / 2), behavior: still ? 'auto' : 'smooth' }); });
    new IntersectionObserver(e => { near = e[0].isIntersecting; if (live.on) rest(); }, { rootMargin: '100px' }).observe(box); document.addEventListener('visibilitychange', () => { if (live.on) rest(); });
    // It loads once the opening has played, so nothing holds that up.
    setTimeout(begin, still ? 300 : 2600);
    if (!still) setInterval(() => { if (!live.on || live.using || !near || !film.want() || document.hidden || !box.closest('.tour').classList.contains('landed') || shown) return; if (++wait < 9) return; wait = 0; const s = strip(); at = (at + 1) % s.length; if (!s[at].classList.contains('on')) s[at].click(); }, 500);
  }
  // The film plays only while it can be seen, and the person can stop it.
  function film() {
    const v = $('[data-film]'), b = $('.halt'), box = $('.tour .screen'); let want = !still, near = false, open = still;
    v.controls = false; v.muted = true; if (matchMedia('(max-width: 760px)').matches) v.poster = 'img/app/film-phone.webp';
    const set = () => { const on = want && near && open && shown === 0 && !document.hidden && (!able || live.off); if (on === !v.paused) return; if (on) v.play().catch(() => {}); else v.pause(); };
    const mark = () => { b.classList.toggle('off', !want); b.setAttribute('aria-label', want ? 'Pause' : 'Play'); }; film.want = () => want;
    b.addEventListener('click', () => { want = !want; mark(); set(); }); mark(); watch = yes => { open = yes; if (!yes && v.readyState) { v.pause(); v.currentTime = 0; } set(); };
    new IntersectionObserver(e => { near = e[0].isIntersecting; set(); }, { threshold: 0.2 }).observe(box); document.addEventListener('visibilitychange', set); film.set = set;
  }
  // What the visit had in it, for the look back: the clips saved, and the crosshair drawn. It stays in the page.
  const been = { clips: 0, shots: [], cross: null, given: false, changed() {} }; let pressed = () => {};
  // The crosshair the person drew, on anything: it stays, as it would over their games.
  function crossOn(c) { const q = 6, x = c.getContext('2d'); c.width = c.height = 15 * q; for (const pass of [0, 1]) for (const k in been.cross) { const [i, j] = k.split(','); x.fillStyle = pass ? been.cross[k] : 'rgba(0,0,0,0.75)'; if (pass) x.fillRect(i * q, j * q, q, q); else x.fillRect(i * q - 1, j * q - 1, q + 2, q + 2); } }
  function drawn() { const c = document.createElement('canvas'); c.className = 'own'; c.setAttribute('aria-hidden', 'true'); crossOn(c); return c; }
  function worn() { $$('#play-fps .shot, #play-clip .shot').forEach(shot => { const old = $(':scope > .own', shot); if (been.cross) { const c = drawn(); if (old) old.replaceWith(c); else shot.append(c); } else if (old) old.remove(); }); $$('[data-send]').forEach(b => { b.hidden = !been.cross; }); }
  // A crosshair in a link, for a friend: the look, then one quarter of the drawing, two squares to a letter. Browsers never
  // send what's after # to anyone, so it's only in the link.
  const INKS = ['', '#00e5ff', '#ff4d4d', '#7dff3a', '#ffe83d', '#ffffff'];
  function gift() { const q = []; for (let y = 7; y < 15; y++) for (let x = 7; x < 15; x++) q.push(Math.max(0, INKS.indexOf(been.cross[x + ',' + y] || ''))); let t = Math.max(0, $$('[data-look]').findIndex(b => b.getAttribute('aria-pressed') === 'true')); t = String(t); for (let i = 0; i < 64; i += 2) t += (q[i] * 6 + q[i + 1]).toString(36); return location.href.split('#')[0] + '#crosshair=' + t; }
  const given = () => { const m = /^#crosshair=([0-5])([0-9a-z]{32})$/.exec(location.hash); if (!m) return null; const cells = {}; let n = 0; for (const c of m[2]) { const v = parseInt(c, 36); for (const k of [Math.floor(v / 6), v % 6]) { const a = n % 8, b = Math.floor(n / 8); n++; if (k) for (const [x, y] of [[a, b], [-a, b], [a, -b], [-a, -b]]) cells[(7 + x) + ',' + (7 + y)] = INKS[k]; } } return n && Object.keys(cells).length ? { look: +m[1], cells } : null; };
  function send(b) {
    const was = b.textContent, link = gift(), told = t => { b.textContent = t; setTimeout(() => { b.textContent = was; }, 4200); }, old = () => { const t = document.createElement('textarea'); t.value = link; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} t.remove(); b.focus({ preventScroll: true }); told(ok ? 'Link copied. Paste it to a friend' : 'Your browser blocked copying'); }, copy = () => { if (navigator.clipboard) navigator.clipboard.writeText(link).then(() => told('Link copied. Paste it to a friend'), old); else old(); };
    if (matchMedia('(pointer: coarse)').matches && navigator.share) navigator.share({ title: 'Crit', text: b.textContent === 'Send it back' ? 'I changed your crosshair.' : 'I drew you a crosshair.', url: link }).catch(e => { if (e.name !== 'AbortError') copy(); }); else copy();
  }
  function play() {
    const sec = $('#play'), picks = $$('.slots button', sec), panels = $$('.panel', sec);
    const press = (group, b) => group.forEach(x => x.setAttribute('aria-pressed', x === b));
    picks.forEach((b, i) => b.addEventListener('click', () => { press(picks, b); panels.forEach((p, k) => p.classList.toggle('on', k === i)); }));
    // Saving a clip: the picture jumps into a small card, with the ones saved before it beside it.
    const keys = $('[data-clip]'), toast = $('.toast', sec), shot = $('.clip .shot', sec), game = $('[data-match]', shot), saved = [], poster = new Image(); let t = 0, used = false; game.controls = false; game.muted = true;
    const place = (n, w) => `translate(${-(18 + n * (w * 0.25 + 12))}px, -18px) scale(0.25)`;
    const leave = c => { c.done(); if (still) return c.remove(); c.animate({ opacity: 0 }, { duration: 260, fill: 'forwards' }).finished.then(() => c.remove(), () => c.remove()); };
    // The game runs while it can be seen, and the person can stop it.
    { const halt = $('[data-halt]', sec); let want = !still && !(navigator.connection && navigator.connection.saveData), close = false; const set = () => { const on = want && close && !document.hidden && shot.parentNode.classList.contains('on'); if (on === !game.paused) return; if (on) game.play().catch(() => {}); else game.pause(); }, mark = () => { halt.classList.toggle('off', !want); halt.setAttribute('aria-label', want ? 'Pause the game' : 'Play the game'); };
      halt.addEventListener('click', () => { want = !want; mark(); set(); }); mark(); new IntersectionObserver(e => { close = e[e.length - 1].isIntersecting; set(); }, { rootMargin: '120px 0px' }).observe(shot); document.addEventListener('visibilitychange', set); picks.forEach(b => b.addEventListener('click', set)); }
    const frame_ = () => { const c = document.createElement('canvas'), from = game.readyState > 1 ? game : poster; c.width = 1280; c.height = 720; try { c.getContext('2d').drawImage(from, 0, 0, 1280, 720); } catch {} return c; };
    been.frame = () => game.readyState > 1 || poster.naturalWidth ? frame_().toDataURL('image/jpeg', 0.86) : game.poster;
    been.add = src => { been.clips++; been.shots.push({ src, own: been.cross && drawn() }); been.changed(); };
    let again = false, was = 0; game.addEventListener('timeupdate', () => { if (game.currentTime < was - 1) again = true; was = game.currentTime; });
    new IntersectionObserver((e, me) => { if (e[0].isIntersecting) { me.disconnect(); poster.src = game.poster; } }, { rootMargin: '600px 0px' }).observe(shot);
    // The clip plays in its card: the seconds the game just showed, again. After the race came round they can begin before its start.
    const replay = (card, long, bar, alive) => {
      const all = game.duration || 0, end = game.currentTime, many = Math.min(8, again ? all : end); if (still || game.readyState < 2 || many < 1) return () => {};
      const start = (end - many + all) % all, v = document.createElement('video'); let raf = 0, turns = 0; long.textContent = '0:' + String(Math.round(many)).padStart(2, '0'); card.append(long);
      v.muted = v.loop = v.playsInline = true; v.src = game.currentSrc; v.style.opacity = '0'; card.insertBefore(v, card.children[1] || null);
      const step = () => { const gone = (v.currentTime - start + all) % all, p = gone > all - 0.4 ? 0 : gone / many; if (bar) bar.style.transform = `scaleX(${clamp(p)})`; if (p >= 1) { if (++turns > 2) { v.pause(); return; } v.currentTime = start; } raf = requestAnimationFrame(step); };
      v.addEventListener('loadedmetadata', () => { v.currentTime = start; }, { once: true }); v.addEventListener('seeked', () => setTimeout(() => { if (!alive()) return; v.style.opacity = '1'; v.play().catch(() => {}); step(); }, 700), { once: true });
      return () => { cancelAnimationFrame(raf); v.pause(); };
    };
    been.replay = replay;
    const save = () => {
      const w = shot.clientWidth, card = document.createElement('div'), long = document.createElement('b'), bar = document.createElement('u'); card.className = 'snap'; card.append(frame_(), bar); if (been.cross) card.append(drawn()); shot.append(card); saved.forEach(c => c.done()); card.done = replay(card, long, bar, () => saved[0] === card);
      saved.unshift(card); while (saved.length > 3) leave(saved.pop()); saved.forEach((c, n) => { const to = place(n, w); if (!still) c.animate(n ? { transform: to } : [{ transform: 'none', borderRadius: '24px' }, { transform: 'scale(0.96)', borderRadius: '26px', offset: 0.22 }, { transform: to, borderRadius: '74px' }], { duration: n ? 420 : 760, easing: 'cubic-bezier(0.4, 0, 0.1, 1)' }); c.style.transform = to; });
    };
    const clip = mine => { used = true; if (mine) been.add(been.frame()); keys.classList.add('down'); toast.classList.remove('on'); setTimeout(() => { keys.classList.remove('down'); save(); }, still ? 0 : 140); clearTimeout(t); t = setTimeout(() => { toast.classList.add('on'); t = setTimeout(() => toast.classList.remove('on'), 2600); }, still ? 0 : 700); }; keys.addEventListener('click', () => clip(true)); been.save = () => clip(true);
    if (!still) { const once = new IntersectionObserver(e => { if (!e[0].isIntersecting) return; once.disconnect(); setTimeout(() => { if (!used && !document.hidden) clip(false); }, 3600); }, { threshold: 0.6 }); once.observe(shot); }
    // Boost: the game starts, the apps leave one by one, and the memory they held is free.
    const boost = $('#play-boost'), starts = $('[data-boost]', boost), freed = $('[data-freed]', boost), parts = [1.1, 0.5, 0.3]; let run = 0, ran = false;
    const free = () => {
      const me = ++run, t0 = performance.now(), end = () => { freed.textContent = '1.9'; starts.textContent = 'Close the game'; }; ran = true; boost.classList.add('boosted'); if (still) return end(); starts.textContent = 'Starting';
      const count = now => { if (me !== run) return; const p = (now - t0 - 260) / 260; let sum = 0; parts.forEach((v, i) => { sum += v * ease(clamp((p - i) / 1.6)); }); freed.textContent = sum.toFixed(1); if (p < 4) requestAnimationFrame(count); else end(); }; freed.textContent = '0.0'; requestAnimationFrame(count);
    };
    const back = () => { run++; boost.classList.remove('boosted'); starts.textContent = 'Start the game'; };
    starts.addEventListener('click', () => boost.classList.contains('boosted') ? back() : free());
    picks[panels.indexOf(boost)].addEventListener('click', () => { if (!ran && !still) setTimeout(() => { if (!ran && boost.classList.contains('on')) free(); }, 900); });
    const looks = $$('[data-look]'), frame = $('#looks .screen'), first = $('img', frame), pic = b => { const i = first.cloneNode(); i.loading = 'eager'; i.srcset = `${b.dataset.small} 800w, ${b.dataset.look} 1600w, ${b.dataset.big} 2400w`; i.src = b.dataset.look; i.alt = `Crit in the look called ${b.textContent}`; return i; }; let turn = 0;
    looks.forEach(b => b.addEventListener('click', () => {
      const me = ++turn, i = pic(b); press(looks, b); i.decode().catch(() => {}).then(() => {
        if (me !== turn) return; const old = $$('img', frame), f = frame.getBoundingClientRect(), r = b.getBoundingClientRect(), x = clamp((r.left + r.width / 2 - f.left) / f.width) * 100; frame.append(i); paint(b);
        const clear = () => old.forEach(o => o.remove()); if (still) clear(); else i.animate([{ clipPath: `circle(0% at ${x}% 100%)` }, { clipPath: `circle(150% at ${x}% 100%)` }], { duration: 900, easing: 'cubic-bezier(0.5, 0, 0.2, 1)' }).finished.then(clear, clear);
      });
    }));
    // The look the page wears can go into Crit: its code is the one Customize reads.
    const copy = $('[data-copy]'); let later = 0;
    copy.addEventListener('click', () => {
      const code = looks.find(b => b.getAttribute('aria-pressed') === 'true').dataset.code, told = ok => { copy.textContent = ok ? 'Copied. In Crit: Customize, Share' : 'Press Ctrl C to copy it'; clearTimeout(later); later = setTimeout(() => { copy.textContent = 'Copy this look'; }, 4200); };
      const old = () => { const t = document.createElement('textarea'); t.value = code; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} t.remove(); copy.focus({ preventScroll: true }); told(ok); };
      if (navigator.clipboard) navigator.clipboard.writeText(code).then(() => told(true), old); else old();
    });
    { const ahead = new IntersectionObserver(e => { if (!e[0].isIntersecting) return; ahead.disconnect(); looks.forEach(b => pic(b).decode().catch(() => {})); }, { rootMargin: '300px' }); ahead.observe(frame); }
    // The page wears the look too: its two colors, and the mark's blades turned to the same hue.
    const hue = c => { const [r, g, b] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), hi = Math.max(r, g, b), d = hi - Math.min(r, g, b) || 1; return 60 * (hi === r ? (g - b) / d : hi === g ? 2 + (b - r) / d : 4 + (r - g) / d); };
    const paint = b => { const one = b.style.getPropertyValue('--c1').trim(), two = b.style.getPropertyValue('--c2').trim(), s = root.style; s.setProperty('--a1', one); s.setProperty('--a2', two); s.setProperty('--hue', Math.round(hue(one) - 9) + 'deg'); root.classList.add('tinted'); live.wear(b.textContent.trim()); lit(); };
    const phone = $('[data-beside]'), views = $$('.picks button', phone), shots = $$('.phone img', phone); views.forEach((b, i) => b.addEventListener('click', () => { press(views, b); shots.forEach((s, n) => s.classList.toggle('on', n === i)); }));
    new IntersectionObserver(e => { near = e[0].isIntersecting; }).observe(sec);
    const fps = $('#play-fps'), set = (k, v) => { $(`[data-v="${k}"]`, fps).textContent = v; };
    if (!still) setInterval(() => { if (!near || document.hidden || !fps.classList.contains('on')) return; set('fps', 139 + Math.round(Math.random() * 10)); set('gpu', 68 + Math.round(Math.random() * 7) + '%'); set('cpu', 34 + Math.round(Math.random() * 8) + '%'); }, 700);
  }
  let shown = 0, show = () => {}, follow = () => {}, running = () => {}, joined = () => {}, alone = () => {}, tried = () => {};
  // The menu says which part of the page is on the screen.
  function menu() {
    const links = $$('.nav a'), parts = [...links.map(a => [$(a.hash), a]), [$('.more')], [$('.visit')], [$('#download')]].sort((a, b) => a[0].compareDocumentPosition(b[0]) & 2 ? 1 : -1); let due = 0;
    const mark = () => { due = 0; const y = innerHeight * 0.4; let on = null; parts.forEach(([p, a]) => { if (!p.hidden && p.getBoundingClientRect().top <= y) on = a; }); links.forEach(a => { if (a === on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); };
    mark(); addEventListener('scroll', () => { due = due || requestAnimationFrame(mark); }, { passive: true });
  }
  function tour() {
    const box = $('[data-tour]'), tabs = $$('[role=tab]', box), shots = $$('[role=tabpanel]', box), say = $('[data-caption]', box), list = $('.tabs', box);
    const go = (i, focus) => {
      i = (i + tabs.length) % tabs.length; if (!live.on) shots.forEach((s, n) => s.classList.toggle('on', n === i)); tabs.forEach((t, n) => { t.setAttribute('aria-selected', n === i); t.tabIndex = n === i ? 0 : -1; });
      shown = i; $('.screen', box).classList.toggle('first', !i); if (i) land(); $('h2', say).textContent = tabs[i].dataset.title; $('p', say).textContent = tabs[i].dataset.say; list.scrollTo({ left: tabs[i].offsetLeft - (list.clientWidth - tabs[i].offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' }); film.set(); if (focus) tabs[i].focus();
      if (live.on && !quiet) live.go(tabs[i].textContent);
    };
    let quiet = false; show = go;
    follow = name => { const i = tabs.findIndex(t => t.textContent === name); if (i < 0 || i === shown) return; quiet = true; go(i); quiet = false; };
    // Where Crit itself can run in the window, the first tab is its Launchpad from the start. Until it's ready the pictures
    // stand in for it, and if it never comes, that tab plays the film.
    const [first, second] = tabs, film1 = { ...first.dataset }, name = to => { Object.assign(first.dataset, to); if (!shown) go(0); };
    running = () => { first.textContent = second.textContent; second.hidden = true; tabs.splice(1, 1); shots.splice(1, 1); name({ title: 'This is Crit. Try it.', say: 'The real app, with example games. Click it and look around.' }); };
    joined = () => { shots.forEach((s, n) => s.classList.toggle('on', !n)); tabs.forEach(t => t.setAttribute('aria-controls', 'crit')); if (shown) live.go(tabs[shown].textContent); };
    tried = () => { if (!shown) $('p', say).textContent = 'Go ahead: press Play, open a tab or type a game.'; };
    alone = () => name({ title: film1.title, say: film1.say });
    tabs.forEach(t => { t.addEventListener('click', () => go(tabs.indexOf(t))); t.addEventListener('keydown', e => { const n = tabs.indexOf(t), to = { ArrowRight: n + 1, ArrowLeft: n - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (to === undefined) return; e.preventDefault(); go(to, true); }); });
    // The keyboard comes in from the top: the app is there at once, not after the games have flown.
    box.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) land(); });
    $$('.spots button', box).forEach((s, n) => s.addEventListener('click', () => go(n + 1)));
  }
  // Console mode on a television: the arrows go from game to game, Play starts one. A real controller works too.
  function couch() {
    const sec = $('[data-couch]'), box = $('.screen', sec), first = $('img', box), aura = $('.aura', sec), [back, go, next] = $$('.grip button', sec), key = go.firstChild, fill = $('.fill', box), full = fill.firstChild, name = n => `img/app/console-${n}`, last = 5; let at = 1, busy = 0, run = null, turn = 0, near = false, timer = 0;
    const make = n => { const i = first.cloneNode(); i.loading = 'eager'; i.alt = first.alt; i.srcset = [800, 1600, 2400].map(w => `${name(n)}-${w}.webp ${w}w`).join(', '); i.src = `${name(n)}-1600.webp`; return i; };
    const light = n => { const i = document.createElement('img'); if (n === 4) i.style.filter = 'hue-rotate(-24deg)'; i.src = `${name(n)}-800.webp`; i.alt = ''; return i; };
    const to = (parent, i, ms) => { const old = $$('img', parent); parent.append(i); const clear = () => old.forEach(o => o.remove()); if (still) return clear(); i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: 'ease-out' }).finished.then(clear, clear); };
    const see = n => { const me = ++turn, i = make(n); return i.decode().catch(() => {}).then(() => { if (me !== turn) return; to(box, i, 260); to(aura, light(n), 900); }); };
    // Play: the game's picture fills the television, the bar fills up, and it's on. The same button then goes back.
    const says = () => { key.textContent = pad.names[busy ? 1 : 0]; key.className = busy ? 'b' : 'a'; key.dataset.kind = pad.kind; go.lastChild.textContent = busy ? 'Back' : 'Play'; }, stop = () => { clearTimeout(timer); if (run) run.cancel(); fill.classList.remove('on'); busy = 0; says(); };
    const move = by => { if (busy) stop(); at = (at - 1 + by + last) % last + 1; see(at); };
    const start = () => {
      if (busy) { stop(); see(at); return; } const me = busy = Date.now(), on = () => { if (busy !== me) return; fill.classList.remove('on'); see(`${at}-on`); }; says(); if (still) return on();
      see(`${at}-play`).then(() => { if (busy !== me) return; make(`${at}-on`).decode().catch(() => {}); fill.classList.add('on'); run = full.animate([{ transform: 'scaleX(0.02)' }, { transform: 'scaleX(0.7)', offset: 0.55 }, { transform: 'none' }], { duration: 1900, easing: 'ease-out', fill: 'forwards' }); timer = setTimeout(on, 1950); });
    };
    pad.told.push(says);
    aura.append(light(1)); back.addEventListener('click', () => move(-1)); next.addEventListener('click', () => move(1)); go.addEventListener('click', start);
    sec.addEventListener('keydown', e => { const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (by && e.target.closest('.grip')) { e.preventDefault(); move(by); } });
    const ahead = new IntersectionObserver(e => { if (!e[0].isIntersecting) return; ahead.disconnect(); for (let n = 2; n <= last; n++) make(n).decode().catch(() => {}); make('1-play').decode().catch(() => {}); }, { rootMargin: '300px' }); ahead.observe(box);
    // The controller is read only while the television can be seen.
    const keys = [back, go, next]; let was = 0, reading = false;
    const read = () => { if (!near || document.hidden) { reading = false; return; } const p = pad.now(); if (p && !live.using) { const b = n => p.buttons[n] && p.buttons[n].pressed, x = p.axes[0] || 0, now = b(14) || x < -0.6 ? 1 : b(busy ? 1 : 0) ? 2 : b(15) || x > 0.6 ? 3 : 0; if (now !== was) { keys.forEach((k, i) => k.classList.toggle('down', now === i + 1)); if (now) keys[now - 1].click(); was = now; } } requestAnimationFrame(read); };
    const wake = () => { if (!reading && near && !document.hidden && pad.now()) { reading = true; read(); } };
    new IntersectionObserver(e => { near = pad.couch = e[0].isIntersecting; wake(); }, { threshold: 0.4 }).observe(box); addEventListener('gamepadconnected', wake); document.addEventListener('visibilitychange', wake);
  }
  // The controller in the person's hands, and what its buttons are called.
  const pad = { couch: false, kind: 'xbox', names: ['A', 'B', 'LB', 'RB'], told: [], now() {
    const p = [...(navigator.getGamepads ? navigator.getGamepads() : [])].find(Boolean); if (!p || p.id === pad.id) return p; pad.id = p.id;
    [pad.kind, pad.names] = /054c|dualsense|dualshock|playstation|^wireless controller/i.test(p.id) ? ['play', ['✕', '○', 'L1', 'R1']] : /057e|nintendo|joy-con|pro controller/i.test(p.id) ? ['nin', ['B', 'A', 'L', 'R']] : ['xbox', ['A', 'B', 'LB', 'RB']]; pad.told.forEach(f => f()); return p; } };
  // The whole page with a controller: the stick scrolls, LB and RB go from part to part, the D-pad picks and A presses.
  function hands() {
    if (!navigator.getGamepads) return;
    const stops = ['.hero', '#tour', '.find', '#play', '#lag', '#console', '#phone', '#looks', '.more', '#questions', '#download'].map(s => $(s)), bar = document.createElement('div'); let running = false, on = false, last = 0, was = '', item = null, held = 0, words = '', used = 0, away = 0;
    bar.className = 'hands'; bar.setAttribute('aria-hidden', 'true'); document.body.append(bar);
    // It says what the buttons do for a few seconds, then it's out of the way.
    const help = () => { bar.classList.add('on'); clearTimeout(away); away = setTimeout(() => bar.classList.remove('on'), 5000); };
    const say = list => { const w = JSON.stringify(list); if (w === words) return; words = w; if (on) help(); bar.replaceChildren(...list.map(([keys, text]) => { const s = document.createElement('span'); keys.forEach(([k, c]) => { const b = document.createElement('kbd'); b.textContent = k; if (c) b.className = c; b.dataset.kind = pad.kind; s.append(b); }); s.append(text); return s; })); };
    const show = yes => { if (yes) { if (!on || performance.now() - used > 15000) help(); used = performance.now(); } if (on === yes) return; on = yes; root.classList.toggle('by-pad', yes); if (!yes) { bar.classList.remove('on'); back(false); drop(); } }, drop = () => { if (item) item.classList.remove('picked'); item = null; };
    const line = () => innerHeight * 0.45, here = () => { if (item && item.isConnected) { const i = stops.findIndex(s => s.contains(item)); if (i >= 0) return i; } if (performance.now() < until) return goal; let n = 0; stops.forEach((s, i) => { if (s.getBoundingClientRect().top <= line()) n = i; }); return n; };
    const things = part => $$('a[href], button, input, summary, canvas[tabindex]', part).filter(e => e.offsetWidth && !e.closest('[aria-hidden=true], [hidden]') && !e.disabled && getComputedStyle(e).visibility !== 'hidden');
    let goal = 0, until = 0;
    const to = n => { drop(); n = goal = Math.max(0, Math.min(stops.length - 1, n)); until = performance.now() + 900; if (n) stops[n].scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' }); else scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); return n; };
    const pick = e => { drop(); if (!e) return; item = e; e.classList.add('picked'); e.focus({ preventScroll: true }); const r = e.getBoundingClientRect(); if (r.top < 90 || r.bottom > innerHeight - 90) e.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' }); };
    const step = by => { const n = here(), list = things(stops[n]); let i = item ? list.indexOf(item) : -1; if (i < 0) return pick(list[by > 0 ? 0 : list.length - 1]); i += by; if (list[i]) return pick(list[i]); let m = n + by; while (stops[m] && !things(stops[m]).length) m += by; if (!stops[m]) return; const next = things(stops[m]); to(m); pick(next[by > 0 ? 0 : next.length - 1]); };
    const act = () => { const n = here(); if (item && item.offsetWidth) { item.click(); return; } const main = $('.open, .btn, .guard', stops[n]), list = things(stops[n]); if (main && list.includes(main)) { pick(main); main.click(); } else pick(list[0]); };
    const mine = () => say([[[[pad.names[2]], [pad.names[3]]], 'Next part'], [[['', 'stick']], 'Scroll'], [[['', 'dpad']], 'Pick'], [[[pad.names[0], 'a']], 'Select']]);
    // Inside the app the line under it says how to come back, so nothing covers the app.
    const out = $('[data-out]'), esc = [...out.childNodes], back = yes => { if (out.dataset.pad === String(yes)) return; out.dataset.pad = yes; if (!yes) return out.replaceChildren(...esc); const k = document.createElement('kbd'); k.className = 'b'; k.dataset.kind = pad.kind; k.textContent = pad.names[1]; out.replaceChildren('Hold', k, 'to come back to the page'); };
    const loop = now => {
      const p = document.hidden ? null : pad.now(); if (!p) { running = false; last = 0; show(false); return; }
      requestAnimationFrame(loop); const dt = last ? Math.min(now - last, 50) : 16; last = now;
      const b = n => !!(p.buttons[n] && p.buttons[n].pressed), dead = v => Math.abs(v) < 0.22 ? 0 : v, y = dead(p.axes[1] || 0) || dead(p.axes[3] || 0), keys = [0, 1, 4, 5, 12, 13, 14, 15].filter(b), key = keys.join();
      // In the app the controller belongs to the app; holding B comes back to the page.
      if (live.using) { back(true); bar.classList.remove('on'); words = ''; used = performance.now(); if (!on) { on = true; root.classList.add('by-pad'); } held = b(1) ? held + dt : 0; if (held > 700) { held = 0; live.leave(); mine(); } was = key; return; }
      if (y || (key && key !== was)) { show(true); mine(); }
      if (y) { const v = Math.sign(y) * y * y * dt * 1.9; scrollBy({ top: v, behavior: 'instant' }); if (item) { const r = item.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) drop(); } }
      const hit = n => keys.includes(n) && !was.split(',').includes(String(n)), tv = pad.couch && !item;
      if (hit(4)) to(here() - 1); else if (hit(5)) to(here() + 1);
      if (hit(13) || (hit(15) && !tv)) step(1); if (hit(12) || (hit(14) && !tv)) step(-1);
      if (hit(0) && !tv) act(); if (hit(1) && !pad.couch) drop();
      was = key;
    };
    const wake = () => { if (!running && !document.hidden && pad.now()) { running = true; requestAnimationFrame(loop); } };
    addEventListener('gamepadconnected', wake); document.addEventListener('visibilitychange', wake); addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && (Math.abs(e.movementX) > 2 || Math.abs(e.movementY) > 2)) show(false); }, { passive: true }); wake();
  }
  function quick() {
    var box = $("[data-quick]"), input = $("input", box), rows = all("li", box), none = $(".none", box), start = $(".starting", box);
    var words = ["cyb", "eld", "min", "fo"], at = 0, timer = 0, mine = false;
    function bare(s) { return s.toLowerCase().replace(/[^a-z0-9]/g, ""); }
    // How many letters are wrong, missing or swapped between two short words.
    function off(a, b) {
      var d = [], i, j; for (i = 0; i <= a.length; i++) d[i] = [i]; for (j = 0; j <= b.length; j++) d[0][j] = j;
      for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); }
      return d[a.length][b.length];
    }
    function typo(k, w) { var most = k.length > 6 ? 2 : 1; return [-1, 0, 1].some(function (n) { return off(k, w.slice(0, k.length + n)) <= most; }); }
    var hits = [], on = 0;
    function mark() { rows.forEach(function (r) { r.classList.toggle("on", r === hits[on]); }); }
    function find(q) {
      var k = bare(q), names = rows.map(function (r) { var w = r.dataset.name.split(/[\s:'-]+/).map(bare); return [bare(r.dataset.name)].concat(w); });
      hits = rows.filter(function (r, i) {
        var firsts = names[i].slice(1).map(function (x) { return x[0]; }).join("");
        return !k || names[i].some(function (x) { return x.indexOf(k) === 0; }) || (k.length > 1 && firsts.indexOf(k) === 0);
      });
      if (!hits.length && k.length > 3) hits = rows.filter(function (r, i) { return names[i].some(function (x) { return x.length > 3 && typo(k, x); }); });
      hits = hits.slice(0, 4); on = 0; mark();
      rows.forEach(function (r) { r.hidden = hits.indexOf(r) < 0; r.classList.toggle("solo", hits.length === 1); });
      none.hidden = hits.length > 0;
      return hits[0];
    }
    function play(r) {
      if (!r) return;
      start.innerHTML = "";
      var img = $("img", r).cloneNode(), b = document.createElement("b");
      b.textContent = "Starting " + r.dataset.name; start.appendChild(img); start.appendChild(b); start.classList.add("on");
      clearTimeout(start._t); start._t = setTimeout(function () { start.classList.remove("on"); }, 1500);
    }
    function run() {
      if (mine) return;
      if (!box.classList.contains("live") || document.hidden) { timer = setTimeout(run, 500); return; }
      var w = words[at++ % words.length], i = 0;
      (function key() {
        if (mine) return;
        input.value = w.slice(0, i); var hit = find(input.value);
        if (i++ < w.length) { timer = setTimeout(key, i === 1 ? 700 : 190); return; }
        timer = setTimeout(function () { if (mine) return; play(hit); timer = setTimeout(function () { if (!mine) { input.value = ""; find(""); run(); } }, 2300); }, 750);
      })();
    }
    function take() { if (mine) return; mine = true; clearTimeout(timer); start.classList.remove("on"); input.value = ""; find(""); }
    input.addEventListener("pointerdown", take); input.addEventListener("focus", take);
    input.addEventListener("input", function () { mine = true; clearTimeout(timer); find(input.value); });
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); play(hits[on]); } var by = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (by && hits.length) { e.preventDefault(); on = (on + by + hits.length) % hits.length; mark(); } });
    rows.forEach(function (r) { r.addEventListener("click", function () { mine = true; clearTimeout(timer); play(r); }); });
    find("");
    if (moving) timer = setTimeout(run, 800);
  }
  // Whose lag it is: press a reason, and the bad stop on the way to the game's server lights up. The numbers are an example.
  // Whose lag is it? Pings travel from the PC to the game and wait at the place that's slow.
  function trace() {
    const box = $('[data-trace]'), stops = $$('.route li', box), picks = $$('.whose button', box), told = $('[data-answer]', box), route = $('.route', box);
    // Which place is slow, what each one shows and what Crit says.
    const ways = [
      [1, ['Steady', '96 ms', '109 ms', '121 ms'], "It's the home network. Use a cable, or move closer to the router."],
      [2, ['Steady', '3 ms', '164 ms', '176 ms'], "Your ping is high to everything, so it's your internet provider."],
      [3, ['Steady', '3 ms', '16 ms', '188 ms'], "It's the game's own server. Everyone in it feels it."],
      [0, ['34 FPS', '3 ms', '16 ms', '28 ms'], "It's your PC, not your internet. FPS just dropped."]];
    const dots = still ? [] : Array.from({ length: 5 }, () => { const u = document.createElement('u'); route.append(u); return u; }); let near = false, runs = [];
    const travel = bad => {
      runs.forEach(r => r.cancel()); const wait = bad < 0 ? 0 : 1.5, all = 3 + wait, long = bad < 0 ? 3000 : 4600, frames = []; let t = 0;
      for (let n = 0; n < 4; n++) { const at = `translateX(${n * 100 / 3}%)`, hot = n === bad; frames.push({ transform: at, '--c': hot ? 'var(--bad)' : 'var(--a2)', opacity: n || hot ? 1 : 0, offset: t / all }); if (hot) { t += wait; frames.push({ transform: at, opacity: 1, offset: Math.min(1, t / all) }); } t++; }
      frames[frames.length - 1].offset = 1; frames.push({ transform: 'translateX(100%)', opacity: 0, offset: 1 });
      runs = dots.map((d, i) => d.animate(frames, { duration: long, iterations: Infinity, iterationStart: i / dots.length })); if (!near) runs.forEach(r => r.pause());
    };
    const show = (bad, values, words) => { stops.forEach((s, i) => { s.classList.toggle('bad', i === bad); $('small', s).textContent = values[i]; }); told.textContent = words; box.classList.toggle('hurt', bad >= 0); travel(bad); };
    const pick = n => {
      picks.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n))); show(...ways[n]);
    };
    picks.forEach((b, i) => b.addEventListener('click', () => pick(i)));
    if (!still) new IntersectionObserver(e => { near = e[0].isIntersecting; if (near && !runs.length) return pick(0); runs.forEach(r => near ? r.play() : r.pause()); }, { threshold: 0.3 }).observe(route);
  }
  // Crit's own keys, on the whole page: Alt Shift C keeps the picture on the screen, Alt Shift H hides the numbers.
  function shortcuts() {
    const card = document.createElement('div'); let off = 0, done = () => {}; card.className = 'kept'; card.setAttribute('role', 'status'); document.body.append(card);
    const area = e => { const r = e.getBoundingClientRect(); return Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)); }, plain = e => e.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    const most = (list, big) => list.map(e => [big(e), e]).filter(p => p[0] > 2400).sort((p, q) => q[0] - p[0]).map(p => p[1])[0];
    // The app in its frame, a picture, a cover or the ping line: whichever takes the most of the screen now.
    const biggest = () => {
      const all_ = $$('main img').filter(i => i.naturalWidth && !i.closest('.flight, .fan, .snap') && plain(i)), frame = $('.tour iframe'), shown_ = most([...all_, ...$$('[data-lag] canvas'), ...(frame && live.on ? [frame] : [])], e => e === frame ? area(e) * 2 : area(e));
      if (shown_ && shown_ === frame) { const d = frame.contentDocument, w = frame.contentWindow, i = most([...d.images].filter(i => i.naturalWidth && plain(i)), i => { const r = i.getBoundingClientRect(); return Math.max(0, Math.min(r.right, w.innerWidth) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, w.innerHeight) - Math.max(r.top, 0)); }); if (i) return [i.currentSrc || i.src, frame]; }
      if (shown_ && shown_ !== frame) return [shown_.currentSrc || shown_.toDataURL(), shown_];
      return null;
    };
    const keep = () => {
      const found = biggest(), [src, from] = found || [been.frame(), null], pic = new Image(), text = document.createElement('b'), long = document.createElement('span'); been.add(src); if (!src.startsWith('data:')) been.photo = src; clearTimeout(off); done();
      pic.alt = ''; pic.src = src; text.textContent = 'Clip saved'; card.replaceChildren(pic, text); if (been.cross) card.append(drawn()); card.classList.add('on'); done = found ? () => {} : been.replay(card, long, null, () => card.classList.contains('on'));
      const r = from && from.getBoundingClientRect(), c = card.getBoundingClientRect(); if (!still && r) card.animate([{ transform: `translate(${r.left + r.width / 2 - c.left - c.width / 2}px, ${r.top + r.height / 2 - c.top - c.height / 2}px) scale(${Math.min(r.width / c.width, 3.4)})`, opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 620, easing: 'cubic-bezier(0.4, 0, 0.1, 1)' });
      off = setTimeout(() => { card.classList.remove('on'); done(); }, found ? 3200 : 5200);
    };
    pressed = e => {
      if (!e.altKey || !e.shiftKey || e.ctrlKey || e.metaKey || e.repeat) return; const seen = s => { const r = $(s).getBoundingClientRect(); return $(s).closest('.panel').classList.contains('on') && r.top < innerHeight * 0.75 && r.bottom > innerHeight * 0.25; };
      if (e.code === 'KeyH' && seen('#play-fps .shot')) { e.preventDefault(); $('#play-fps .plate').classList.toggle('off'); }
      if (e.code !== 'KeyC') return; e.preventDefault(); if (!live.using && seen('#play-clip .shot')) been.save(); else keep();
    };
    addEventListener('keydown', pressed);
  }
  // The visit, looked back on the way Crit does after a game: one picture in the person's own colors, once there's
  // something of theirs to show. It's made here; nothing is stored or sent.
  function visit() {
    const box = $('[data-visit]'), cv = $('canvas', box), began = performance.now(), look = () => { const b = $('[data-look][aria-pressed=true]'); return b ? b.textContent.trim() : ''; }, first = look(); let near = false;
    const ready = () => { if (!box.hidden || !(been.clips || (been.cross && !been.given) || look() !== first) || performance.now() - began < 20000 || $('#download').getBoundingClientRect().top < innerHeight * 1.2) return; box.hidden = false; seen.observe(box); };
    addEventListener('scroll', ready, { passive: true });
    const load = src => new Promise(done => { const i = new Image(); i.onload = () => done(i); i.onerror = () => done(null); i.src = src; });
    const draw = async () => {
      const s = Math.round((performance.now() - began) / 1000), m = Math.floor(s / 60), time = m ? `${m} min${m < 10 && s % 60 ? ` ${s % 60} s` : ''}` : `${s} s`, name = look(), clips = been.shots.slice(-3), photo = been.cross ? 'img/play/cross-1920.webp' : been.photo || (clips.length ? clips[clips.length - 1].src : $('.tour .screen img').currentSrc);
      const [back, mark, ...pics] = await Promise.all([load(photo), load('img/icon-256.png'), ...clips.map(s => load(s.src))]); await Promise.all([document.fonts.load('650 60px "Space Grotesk"'), document.fonts.load('700 30px Manrope')]);
      const W = 1200, H = 750, P = 58, c = document.createElement('canvas'), x = c.getContext('2d'), css = getComputedStyle(root), a1 = css.getPropertyValue('--a1').trim(), a2 = css.getPropertyValue('--a2').trim(); c.width = W; c.height = H;
      const round = (l, t, w, h, r) => { x.beginPath(); x.roundRect(l, t, w, h, r); }, cover = (i, l, t, w, h) => { const k = Math.max(w / i.naturalWidth, h / i.naturalHeight), sw = w / k, sh = h / k; x.drawImage(i, (i.naturalWidth - sw) / 2, (i.naturalHeight - sh) / 2, sw, sh, l, t, w, h); };
      x.fillStyle = '#0a0b10'; x.fillRect(0, 0, W, H); if (back) cover(back, 0, 0, W, H);
      const many = been.clips === 1 ? '1 clip saved' : `${been.clips} clips saved`, title = been.cross ? been.given ? "A friend's crosshair" : 'My crosshair' : been.clips ? many : `${name} look`;
      let g = x.createLinearGradient(0, H * 0.46, 0, H); g.addColorStop(0, 'rgba(10,11,16,0)'); g.addColorStop(0.55, 'rgba(10,11,16,0.72)'); g.addColorStop(1, 'rgba(10,11,16,0.96)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      g = x.createLinearGradient(0, 0, 0, 170); g.addColorStop(0, 'rgba(10,11,16,0.6)'); g.addColorStop(1, 'rgba(10,11,16,0)'); x.fillStyle = g; x.fillRect(0, 0, W, 170);
      g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, a1); g.addColorStop(1, a2); x.fillStyle = g; x.fillRect(0, H - 10, W, 10);
      if (been.cross) { const o = drawn(), z = 300; x.imageSmoothingEnabled = false; x.drawImage(o, (W - z) / 2, H * 0.4 - z / 2, z, z); x.imageSmoothingEnabled = true; }
      x.fillStyle = '#fff'; x.font = '650 104px "Space Grotesk", sans-serif'; x.letterSpacing = '-5px'; x.fillText(title, P - 5, H - 116); x.letterSpacing = '0px';
      x.font = '700 30px Manrope, sans-serif'; x.fillStyle = 'rgba(255,255,255,0.8)'; x.fillText([`${time} trying Crit`, been.cross && been.clips ? many : ''].filter(Boolean).join(', '), P, H - 62);
      if (mark) x.drawImage(mark, P, 46, 54, 54); x.fillStyle = '#fff'; x.font = '650 38px "Space Grotesk", sans-serif'; x.fillText('Crit', P + 68, 86);
      let left = W - P;
      // The look they picked.
      const chip = (word, paint, w) => { left -= w; x.fillStyle = 'rgba(10,11,16,0.82)'; round(left, 40, w, 66, 33); x.fill(); paint(left + 33, 73); x.fillStyle = '#fff'; x.font = '700 24px Manrope, sans-serif'; x.fillText(word, left + 66, 82); left -= 14; }, wide = t => { x.font = '700 24px Manrope, sans-serif'; return x.measureText(t).width + 94; };
      if (name !== first) chip(name + ' look', (cx, cy) => { const d = x.createLinearGradient(cx - 16, cy, cx + 16, cy); d.addColorStop(0, a1); d.addColorStop(1, a2); x.fillStyle = d; x.beginPath(); x.arc(cx, cy, 15, 0, 7); x.fill(); }, wide(name + ' look'));
      pics.forEach((p, i) => { if (!p) return; const w = 214, h = 134, l = W - P - w, t = 136 + i * (h + 18), own = clips[i].own; x.save(); round(l, t, w, h, 22); x.fillStyle = '#14151d'; x.shadowColor = 'rgba(0,0,0,0.7)'; x.shadowBlur = 34; x.fill(); x.shadowColor = 'transparent'; x.clip(); cover(p, l, t, w, h); if (own) { x.imageSmoothingEnabled = false; x.drawImage(own, l + w / 2 - 19, t + h / 2 - 19, 38, 38); x.imageSmoothingEnabled = true; } x.restore(); x.lineWidth = 4; x.strokeStyle = '#fff'; round(l, t, w, h, 22); x.stroke(); });
      const out = cv.getContext('2d'); cv.width = W; cv.height = H; out.drawImage(c, 0, 0);
      cv.setAttribute('aria-label', [`${time} trying Crit`, been.clips && `${been.clips} ${been.clips === 1 ? 'clip' : 'clips'} saved`, name !== first && `${name} look`, been.cross && (been.given ? "a friend's crosshair" : 'your crosshair')].filter(Boolean).join(', '));
    };
    const seen = new IntersectionObserver(e => { const now = e[e.length - 1].isIntersecting; if (now && !near) draw(); near = now; }, { rootMargin: '30% 0px' });
    been.changed = () => { if (near) draw(); };
    $('[data-keep]', box).addEventListener('click', () => cv.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'Crit - my visit.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }));
  }
  function lag() {
    var box = $("[data-lag]"), cv = $("canvas", box), ctx = cv.getContext("2d"), num = $("[data-ping]", box), sw = $(".guard", box), go = $("[data-start]", box), bar = $(".load u", box), speed = $("[data-speed]", box), told = $("[data-told]", box);
    var STEP = 100, N = 130, v = [], marks = [], mine = false, loading = false, held = false, since = 0, part = 0, ping = 24, rate = 0, clock = 0, last = 0, acc = 0, on = false, said = "", turn = 0, W = 0, H = 0, D = 1;
    var guard = function () { return sw.getAttribute("aria-checked") === "true"; };
    for (var i = 0; i < N; i++) v.push(24 + Math.random() * 3);
    function size() { D = Math.min(window.devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * D; cv.height = H * D; }
    function say(t) { if (t !== said) { said = t; told.textContent = t; } }
    function flip(yes) { sw.setAttribute("aria-checked", String(yes)); if (!yes) held = false; since = 0; }
    function start() { loading = true; held = false; since = 0; part = 0; }
    function step() {
      since += STEP; clock += STEP;
      if (loading) {
        if (guard() && !held && since > 1500 && ping > 70) { held = true; marks.push({ at: N, t: "Lag guard" }); }
        rate += ((held ? 46 : 480) - rate) * 0.2;
        part += held ? 0.0055 : rate / 480 * STEP / 13000;
        if (part >= 1) { part = 1; loading = false; held = false; since = 0; }
      } else { rate += (0 - rate) * 0.3; if (since > 1600) part = Math.max(0, part - 0.12); }
      var bad = loading && !held, to = bad ? 138 : 24;
      ping += (to - ping) * (bad ? 0.07 : 0.16);
      v.push(ping + (Math.random() - 0.5) * (ping > 70 ? 34 : 4)); v.shift();
      marks.forEach(function (m) { m.at--; }); if (marks.length && marks[0].at < 0) marks.shift();
      if (clock % 300 === 0) num.textContent = Math.round(v[N - 1]);
      box.classList.toggle("bad", ping > 70);
      bar.style.transform = "scaleX(" + part.toFixed(3) + ")";
      speed.textContent = loading ? (held ? "Slowed to " : "") + Math.round(rate + Math.random() * 3) + " Mbps" : part ? "Done" : "Waiting";
      say(loading ? held ? "Lag guard slowed the download, so the ping came back." : ping > 60 ? guard() ? "The download is filling the connection." : "Without Lag guard, the game waits for the download." : "A download started." : "Nothing is in the way.");
      // By itself, when nobody touched it for a while: a download that Lag guard slows, then the same without it, then with it again.
      if (!mine) {
        if (turn === 0 && clock > 6000) { start(); turn = 1; }
        else if (turn === 1 && held && since > 8000) { flip(false); turn = 2; }
        else if (turn === 2 && since > 4600) { flip(true); turn = 3; }
        else if (turn === 3 && !loading && since > 4000) { clock = 0; turn = 0; }
      }
    }
    function x(i, off) { return (i - off) / (N - 2) * W; }
    function y(p) { return H - 8 - clamp((p - 10) / 160) * (H - 40); }
    function rgb(p) { var k = span(45, 100, p), a = [245, 242, 237], z = [255, 92, 108]; return "rgb(" + a.map(function (c, n) { return Math.round(c + (z[n] - c) * k); }) + ")"; }
    function paint(off) {
      ctx.setTransform(D, 0, 0, D, 0, 0); ctx.clearRect(0, 0, W, H);
      var g = ctx.createLinearGradient(0, 0, W, 0), i, fill = ctx.createLinearGradient(0, 0, 0, H);
      for (i = 0; i <= 26; i++) g.addColorStop(i / 26, rgb(v[Math.min(N - 1, Math.round(i / 26 * (N - 1)))]));
      ctx.beginPath(); for (i = 0; i < N; i++) ctx.lineTo(x(i, off), y(v[i]));
      ctx.lineWidth = 3.5; ctx.lineJoin = "round"; ctx.strokeStyle = g; ctx.stroke();
      ctx.lineTo(W + 20, H); ctx.lineTo(-20, H); ctx.closePath(); ctx.globalAlpha = 0.12; ctx.fillStyle = g; ctx.fill(); ctx.globalAlpha = 1;
      marks.forEach(function (m) {
        var at = x(m.at, off); ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(at - 1, 26, 2, H - 26);
        ctx.fillStyle = "#f5f2ed"; ctx.font = "700 14px Manrope, sans-serif"; ctx.textAlign = at > W - 90 ? "right" : "center"; ctx.fillText(m.t, Math.min(at, W - 12), 16);
      });
    }
    function tick(now) {
      if (!on || document.hidden) { last = 0; return; }
      requestAnimationFrame(tick);
      var dt = last ? Math.min(now - last, 100) : 16; last = now; acc += dt; 
      while (acc >= STEP) { acc -= STEP; step(); }
      paint(acc / STEP);
    }
    sw.addEventListener("click", function () { mine = true; flip(!guard()); if (!moving) rest(); });
    // The first press starts the story from its beginning: a calm line, Lag guard on.
    go.addEventListener("click", function () { if (!mine) { mine = true; flip(true); if (loading) ping = 24; } start(); if (!moving) rest(); });
    // Without motion each press shows how it ends.
    function rest() {
      var saves = guard(); held = saves; marks = loading && saves ? [{ at: 66, t: "Lag guard" }] : [];
      for (var i = 0; i < N; i++) v[i] = 24 + (loading ? 114 * span(30, 52, i) * (saves ? 1 - span(66, 80, i) : 1) : 0) + Math.random() * 4;
      num.textContent = Math.round(v[N - 1]); box.classList.toggle("bad", loading && !saves); bar.style.transform = "scaleX(" + (loading ? 0.4 : 0) + ")"; speed.textContent = loading ? saves ? "Slowed to 46 Mbps" : "480 Mbps" : "Waiting";
      say(!loading ? "Nothing is in the way." : saves ? "Lag guard slowed the download, so the ping came back." : "Without Lag guard, the game waits for the download."); paint(0);
    }
    size(); addEventListener("resize", function () { size(); paint(0); }); if (document.fonts) document.fonts.load("700 14px Manrope").then(function () { if (!on) paint(0); });
    if (!moving) { loading = true; rest(); return; }
    say("Nothing is in the way.");
    new IntersectionObserver(function (e) { var was = on; on = e[e.length - 1].isIntersecting; if (on && !was && !last) requestAnimationFrame(tick); }, { threshold: 0.15 }).observe(cv);
    document.addEventListener("visibilitychange", function () { if (on && !document.hidden && !last) requestAnimationFrame(tick); });
  }
  function aim() {
    var box = $("#play-aim"), pad = $(".pad canvas", box), out = $(".cross", box), pens = all(".pens [aria-pressed]", box), N = 15, M = 7, cells = {}, pen = "#00e5ff", mine = false, queue = [], rest = 0, turn = 0, at = [M, M], keys = false, wipe = false;
    var shapes = [
      ["#00e5ff", function (x, y) { return (x === 0 && y > 1 && y < 6) || (y === 0 && x > 1 && x < 6); }],
      ["#ffe83d", function (x, y) { var r = Math.sqrt(x * x + y * y); return (r > 4.4 && r < 5.5) || (!x && !y); }],
      ["#ff4d4d", function (x, y) { return (x === y && x > 1 && x < 6) || (!x && !y); }],
      ["#ffffff", function (x, y) { return (x === 5 && y > 2 && y < 6) || (y === 5 && x > 2 && x < 6) || (!x && !y); }]
    ];
    function paint() {
      var D = Math.min(window.devicePixelRatio || 1, 2), W = pad.clientWidth, c = pad.getContext("2d"), s = W / N, k, p;
      if (pad.width !== Math.round(W * D) || pad.height !== pad.width) pad.width = pad.height = Math.round(W * D);
      c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, W);
      c.fillStyle = "rgba(255,255,255,0.07)"; for (k = 1; k < N; k++) { c.fillRect(k * s - 0.5, 0, 1, W); c.fillRect(0, k * s - 0.5, W, 1); }
      c.fillStyle = "rgba(255,255,255,0.05)"; c.fillRect(M * s, 0, s, W); c.fillRect(0, M * s, W, s);
      for (k in cells) { p = k.split(","); c.fillStyle = cells[k]; c.fillRect(p[0] * s + 1, p[1] * s + 1, s - 2, s - 2); }
      if (keys) { c.strokeStyle = "#fff"; c.lineWidth = 2; c.strokeRect(at[0] * s + 1, at[1] * s + 1, s - 2, s - 2); }
      var q = 5; c = out.getContext("2d"); if (out.width !== N * q * 2) out.width = out.height = N * q * 2; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, N * q, N * q);
      c.fillStyle = "rgba(0,0,0,0.75)"; for (k in cells) { p = k.split(","); c.fillRect(p[0] * q - 1, p[1] * q - 1, q + 2, q + 2); }
      for (k in cells) { p = k.split(","); c.fillStyle = cells[k]; c.fillRect(p[0] * q, p[1] * q, q, q); }
      if (mine) { been.cross = Object.keys(cells).length ? Object.assign({}, cells) : null; worn(); tell(); }
    }
    // Whose crosshair it is, and what can be done with it.
    var name = $("h3", box), hint = $("[data-draw]", box), own = name.textContent, how = hint.textContent;
    function tell() {
      var a = been.given ? "A friend drew you this crosshair." : own, b = been.given ? "Change it and send it back, or paste its link in Crit." : been.cross ? "Its link works in Crit too." : how;
      if (name.textContent !== a) name.textContent = a; if (hint.textContent !== b) hint.textContent = b;
      // It came from a friend: what goes out now is an answer.
      if (been.given) all("[data-send]").forEach(function (x) { if (x.textContent === "Send it to a friend") x.textContent = "Send it back"; });
    }
    // One square is four: the drawing is the same on every side, as with All sides in the app.
    function set(x, y, color) {
      var a = Math.abs(x - M), b = Math.abs(y - M);
      [[a, b], [-a, b], [a, -b], [-a, -b]].forEach(function (d) { var k = (M + d[0]) + "," + (M + d[1]); if (color) cells[k] = color; else delete cells[k]; });
    }
    function next() {
      var s = shapes[turn++ % shapes.length]; cells = {}; queue = [];
      for (var x = 0; x <= M; x++) for (var y = 0; y <= M; y++) if (s[1](x, y)) queue.push([M + x, M + y, s[0]]);
      queue.sort(function (a, b) { return a[0] + a[1] - b[0] - b[1]; });
      pick(s[0]);
    }
    function pick(c) { pen = c; pens.forEach(function (b) { b.setAttribute("aria-pressed", String(b.style.getPropertyValue("--c").trim() === c)); }); }
    function take() { been.given = false; if (mine) return; mine = true; cells = {}; queue = []; }
    function cell(e) { var r = pad.getBoundingClientRect(); return [Math.floor((e.clientX - r.left) / r.width * N), Math.floor((e.clientY - r.top) / r.height * N)]; }
    function dab(e) { var c = cell(e); if (c[0] < 0 || c[1] < 0 || c[0] >= N || c[1] >= N) return; set(c[0], c[1], wipe ? null : pen); paint(); }
    pad.addEventListener("pointerdown", function (e) { take(); keys = false; var c = cell(e); wipe = cells[c[0] + "," + c[1]] === pen; pad.setPointerCapture(e.pointerId); dab(e); });
    pad.addEventListener("pointermove", function (e) { if (e.buttons) dab(e); });
    pad.addEventListener("keydown", function (e) {
      var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!d && [" ", "Delete", "Backspace"].indexOf(e.key) < 0) return;
      e.preventDefault(); take(); keys = true;
      if (d) at = [Math.max(0, Math.min(N - 1, at[0] + d[0])), Math.max(0, Math.min(N - 1, at[1] + d[1]))]; else set(at[0], at[1], e.key === " " ? pen : null);
      paint();
    });
    pad.addEventListener("blur", function () { keys = false; paint(); });
    pens.forEach(function (b) { b.addEventListener("click", function () { take(); pick(b.style.getPropertyValue("--c").trim()); paint(); }); });
    $(".clear", box).addEventListener("click", function () { take(); cells = {}; paint(); });
    next(); queue.splice(0).forEach(function (q) { set(q[0], q[1], q[2]); }); paint(); if (window.ResizeObserver) new ResizeObserver(paint).observe(pad); else addEventListener("resize", paint);
    all("[data-send]").forEach(function (b) { b.addEventListener("click", function () { send(b); }); });
    // A friend's link. It's there on the crosshair's own part, and a small card says so until that was seen or passed.
    var note = null, bye = function () {};
    function gotten(friend, wait) {
      var look = all("[data-look]")[friend.look], from = scrollY;
      bye(); mine = true; cells = friend.cells; queue = []; been.given = true; paint(); all(".slots button")[2].click();
      if (look && look.getAttribute("aria-pressed") !== "true") look.click();
      var card = note = document.createElement("div"), words = document.createElement("p"), see = document.createElement("button"), shut = document.createElement("button"), seen = window.IntersectionObserver && new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting) bye(); }, { threshold: 0.6 });
      card.className = "sent"; card.setAttribute("role", "status");
      words.textContent = "A friend drew you this crosshair."; see.type = shut.type = "button"; see.className = "btn"; see.textContent = "See it"; shut.className = "shut"; shut.setAttribute("aria-label", "Close"); shut.textContent = "\u00d7"; card.append(drawn(), words, see, shut); $(".top").before(card);
      var past = function () { if (Math.abs(scrollY - from) > innerHeight * 1.5) bye(); };
      bye = function () { bye = function () {}; removeEventListener("scroll", past); if (seen) seen.disconnect(); clearTimeout(come); card.classList.remove("on"); setTimeout(function () { card.remove(); }, 320); };
      var come = setTimeout(function () { from = scrollY; card.classList.add("on"); addEventListener("scroll", past, { passive: true }); if (seen) seen.observe(box); }, wait);
      shut.addEventListener("click", function () { bye(); });
      see.addEventListener("click", function () {
        bye(); all(".slots button")[2].click();
        // From the heading when all of it fits under the bar, else from the row of buttons.
        var title = $("#play-title"), fits = box.getBoundingClientRect().bottom - title.getBoundingClientRect().top < innerHeight - 120, tries = 0;
        (fits ? title : $(".slots")).scrollIntoView({ block: "start", behavior: moving ? "smooth" : "auto" });
        // The part may still be coming in, and what can't be seen yet can't be picked.
        (function pick_() { pad.focus({ preventScroll: true }); if (document.activeElement !== pad && ++tries < 60) requestAnimationFrame(pick_); })();
      });
    }
    var first = given();
    if (first) gotten(first, moving ? 4200 : 300);
    addEventListener("hashchange", function () { var f = given(); if (f) gotten(f, 300); });
    if (moving) setInterval(function () {
      if (mine || document.hidden || !near || !box.classList.contains("on")) return;
      if (queue.length) { var q = queue.shift(); set(q[0], q[1], q[2]); paint(); rest = 0; } else if (++rest > 26) next();
    }, 90);
  }
  function downloads() {
    // A phone or a tablet can't install it, so the button sends the page to the PC that can.
    var phone = window.matchMedia("(pointer: coarse)").matches && !/Windows/.test(navigator.userAgent);
    root.classList.toggle("away", phone);
    all(phone ? "[data-download], .top .btn" : "[data-download]").forEach(function (a) {
      var word = $("[data-label]", a) || a, was = phone ? word === a ? "Send to PC" : "Send it to my PC" : word.textContent, help = a.closest(".hero") ? $(".hero .meta") : $(".started"), later = 0;
      if (phone) { word.textContent = was; a.classList.add("send"); a.removeAttribute("download"); a.href = "#download"; }
      a.addEventListener("click", function (e) {
        if (phone) {
          e.preventDefault();
          var link = location.href.split("#")[0], told = function (t) { word.textContent = word === a ? "Link copied" === t ? "Copied" : was : t; clearTimeout(later); later = setTimeout(function () { word.textContent = was; }, 4000); };
          var copy = function () {
            if (!navigator.clipboard) return told("Copy this page's link");
            navigator.clipboard.writeText(link).then(function () { told("Link copied"); }, function () { told("Copy this page's link"); });
          };
          // Closing the share sheet is an answer too; only a phone that can't share gets the link copied instead.
          if (navigator.share) navigator.share({ title: "Crit", url: link }).catch(function (e) { if (e.name !== "AbortError") copy(); }); else copy();
          return;
        }
        // What Windows asks next is said right under the button that was pressed.
        a.classList.add("gone"); word.textContent = "On its way"; help.classList.add("told"); help.textContent = "Open the file when it's here. If Windows asks, choose More info, then Run anyway.";
        clearTimeout(later); later = setTimeout(function () { a.classList.remove("gone"); word.textContent = was; }, 5000);
      });
    });
  }
})();

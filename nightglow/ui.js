// The page around the display: controls, settings, your own pictures, and installing.
const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
const canvas = $('#stage'), bar = $('#bar'), sheet = $('#sheet');
let show;

// Your pictures, kept in this browser.
const db = new Promise((ok, no) => { const r = indexedDB.open('nightglow', 1); r.onupgradeneeded = () => r.result.createObjectStore('files'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const store = async (mode, f) => { const s = (await db).transaction('files', mode).objectStore('files'), r = f(s); return new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); };
const urls = {};
async function usePicture(kind, blob) {
  if (kind === 'video') {
    const v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.src = URL.createObjectURL(blob);
    try { await new Promise((ok, no) => { v.onloadeddata = ok; v.onerror = no; setTimeout(no, 15000); v.load(); }); } catch (e) { URL.revokeObjectURL(v.src); throw e; }
    if (urls.video) URL.revokeObjectURL(urls.video); urls.video = v.src;
    const k = Math.min(1, 1280 / Math.max(v.videoWidth, v.videoHeight));
    Nightglow.picture(kind, v, Math.round(v.videoWidth * k), Math.round(v.videoHeight * k));
  } else {
    const i = await createImageBitmap(blob), k = Math.min(1, (kind === 'photo' ? 1600 : 600) / Math.max(i.width, i.height));
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(i.width * k)); c.height = Math.max(1, Math.round(i.height * k));
    c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); i.close(); Nightglow.picture(kind, c, c.width, c.height);
  }
}

function size() {
  const w = innerWidth, h = innerHeight, k = Math.min(devicePixelRatio || 1, Math.sqrt(2.4e6 / (w * h)));
  const W = Math.round(w * k), H = Math.round(h * k);
  if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; if (show) show.wake(); }
}

// Keep the screen on while the display is up.
let lock;
async function awake() {
  const want = show.get('awake', 'true') === 'true', msg = $('#wakemsg');
  if (!('wakeLock' in navigator)) { msg.textContent = "This browser can't. Set your screen timeout longer instead."; return; }
  if (!want) { if (lock) lock.release(); lock = null; msg.textContent = ''; return; }
  if (document.hidden || (lock && !lock.released)) return;
  try { lock = await navigator.wakeLock.request('screen'); msg.textContent = 'Uses battery, so plug in for long stretches'; } catch { msg.textContent = 'Your device said no, maybe because the battery is low.'; }
}

let hide;
function controls() { bar.classList.add('on'); clearTimeout(hide); hide = setTimeout(() => bar.classList.remove('on'), 3500); }
function step(by) { const l = Nightglow.scenes.map(s => s.id), at = l.indexOf(show.scene()); pick(l[(at + by + l.length) % l.length]); }
function pick(id) { show.pick(id); marks(); }
function marks() { const s = show.scene(), auto = show.auto(); $('#auto').checked = auto; all('.card').forEach(b => b.setAttribute('aria-pressed', !auto && +b.dataset.id === s)); }

function touches() {
  let x0, y0, t0, owned, id = null;
  const at = e => [e.clientX * canvas.width / innerWidth, e.clientY * canvas.height / innerHeight];
  canvas.addEventListener('pointerdown', e => { if (id !== null) return; id = e.pointerId; canvas.setPointerCapture(id); [x0, y0, t0] = [e.clientX, e.clientY, Date.now()]; owned = show.press(0, ...at(e)); askTilt(); awake(); });
  canvas.addEventListener('pointermove', e => { if (e.pointerId === id) show.press(1, ...at(e)); });
  const up = e => { if (e.pointerId !== id) return; id = null; show.press(2, ...at(e)); const dx = e.clientX - x0, dy = e.clientY - y0;
    if (e.type === 'pointerup' && !owned && Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy) && Date.now() - t0 < 1200) step(dx < 0 ? 1 : -1); controls(); };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') controls(); });
  addEventListener('keydown', e => { if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'Escape') toggle(false); else if (sheet.hidden && e.key === 'ArrowRight') step(1); else if (sheet.hidden && e.key === 'ArrowLeft') step(-1); else if (e.key === 'Tab') controls(); });
}
let tilting = false;
function askTilt() {
  if (tilting || !show.wantsTilt() || !window.DeviceMotionEvent) return; tilting = true;
  const listen = () => { const ios = /iP(hone|ad|od)/.test(navigator.userAgent) ? -1 : 1;
    addEventListener('devicemotion', e => { const g = e.accelerationIncludingGravity; if (!g || g.x === null || !show.wantsTilt()) return;
      const x = -g.x * ios / 9.81, y = g.y * ios / 9.81, r = (screen.orientation ? screen.orientation.angle : window.orientation || 0) % 360, f = Math.abs(Math.hypot(g.x, g.y, g.z) - 9.81);
      const [a, b] = r === 90 ? [-y, x] : r === 180 ? [-x, -y] : r === 270 || r === -90 ? [y, -x] : [x, y]; show.tilt(a, b, f > 5 ? Math.min(1, f / 14) : 0); }); };
  if (DeviceMotionEvent.requestPermission) DeviceMotionEvent.requestPermission().then(r => { if (r === 'granted') listen(); }, () => { tilting = false; }); else listen();
}

function toggle(on) { sheet.hidden = !on; $('#open').setAttribute('aria-expanded', on); if (on) { gallery(); marks(); $('#tabs [aria-selected=true]').focus(); } else { $('#open').focus({ preventScroll: true }); controls(); } }
function tab(t) { all('#tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === t)); all('.page').forEach(p => p.classList.toggle('on', p.dataset.p === t)); }

function gallery() {
  const box = $('#gallery'); if (box.children.length) return;
  const groups = {}; for (const s of Nightglow.scenes) (groups[s.group] ||= []).push(s);
  const todo = [];
  for (const g in groups) { const h = document.createElement('h2'); h.textContent = g; const set = document.createElement('div'); set.className = 'set'; box.append(h, set);
    for (const s of groups[g]) { const b = document.createElement('button'); b.className = 'card'; b.dataset.id = s.id; b.title = s.about; const c = document.createElement('canvas'); c.width = 240; c.height = 320; const n = document.createElement('span'); n.textContent = s.name; b.append(c, n); b.onclick = () => pick(s.id); set.append(b); todo.push([s.id, c]); } }
  const next = () => { const q = todo.shift(); if (!q) return; show.thumb(...q); setTimeout(next, 8); }; next();
}

function settings() {
  for (const s of all('select[data-l]')) Nightglow.lists[s.dataset.l].forEach((n, i) => s.add(new Option(n, i)));
  for (const e of all('[data-k]')) { const { k, d = '0' } = e.dataset, v = show.get(k, d);
    if (e.type === 'checkbox') e.checked = v === 'true'; else e.value = v;
    e.addEventListener(e.type === 'range' || e.tagName === 'TEXTAREA' ? 'input' : 'change', () => { show.set(k, String(e.type === 'checkbox' ? e.checked : e.value)); if (k === 'awake') awake(); }); }
  for (const e of all('[data-bit]')) { const bit = +e.dataset.bit; e.checked = !!(+show.get('live', '3') & bit); e.onchange = () => show.set('live', String(+show.get('live', '3') & ~bit | (e.checked ? bit : 0))); }
  $('#auto').onchange = e => { show.pick(e.target.checked ? null : show.scene()); marks(); };
  const msg = $('#citymsg'), city = $('#city'); city.value = show.city() || '';
  $('#cityform').onsubmit = e => { e.preventDefault(); const n = city.value.trim(); if (!n) { show.clearCity(); msg.textContent = 'City removed.'; return; } msg.textContent = 'Looking…'; show.findCity(n, r => { msg.textContent = r ? `Using ${r}.` : "Couldn't find that city. Check the spelling and your connection."; if (r) city.value = r; }); };
  for (const row of all('[data-file]')) { const kind = row.dataset.file, input = row.querySelector('input'), rm = row.querySelector('.rm'), say = t => { $('#filemsg').textContent = t; };
    store('readonly', s => s.count(kind)).then(n => { rm.hidden = !n; }, () => { rm.hidden = true; });
    input.onchange = async () => { const f = input.files[0]; input.value = ''; if (!f) return; if (f.size > 200e6) { say('That file is over 200 MB. Try a shorter one.'); return; } say('Loading…');
      try { await usePicture(kind, f); } catch { say("This browser can't open that file."); return; }
      show.set('filesAt', String(Date.now())); rm.hidden = false; if (kind !== 'sticker') pick(Nightglow.scenes.find(s => s.name === (kind === 'photo' ? 'My photo' : 'My video')).id);
      try { await store('readwrite', s => s.put(f, kind)); say('Added.'); } catch { say("Showing it now, but there wasn't room to keep it for next time."); } };
    rm.onclick = async () => { await store('readwrite', s => s.delete(kind)).catch(() => {}); Nightglow.picture(kind, null, 0, 0); show.load(); rm.hidden = true; say('Removed.'); }; }
}

function installing() {
  const how = $('#how'), btn = $('#install'), ua = navigator.userAgent; let ask;
  const on = matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches || navigator.standalone;
  const ios = /iP(hone|ad|od)/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1);
  how.textContent = on ? "It's installed. You're using it now." : ios ? 'In Safari, tap the Share button, then Add to Home Screen.' : /Android/.test(ua) ? 'Open your browser menu, then tap Add to Home screen or Install app.' : 'In Chrome or Edge, use the install icon in the address bar. On a phone, open this page and choose Add to Home screen.';
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; btn.hidden = false; how.textContent = 'One tap and it sits with your other apps.'; });
  addEventListener('appinstalled', () => { btn.hidden = true; how.textContent = "It's installed. Open it from your home screen."; });
  btn.onclick = async () => { if (!ask) return; ask.prompt(); await ask.userChoice; ask = null; btn.hidden = true; how.textContent = 'You can also do this from your browser menu.'; };
}

async function start() {
  const ready = window.Nightglow ? 0 : new Promise(ok => addEventListener('nightglow', ok, { once: true }));
  installing(); tab('scenes');
  const logo = new Image(); logo.src = 'zeet_logo.webp';
  const [, quotes] = await Promise.all([import('./nightglow.mjs'), fetch('quotes.txt').then(r => r.text()), logo.decode(), ready]);
  Nightglow.quotes(quotes); Nightglow.logo(logo);
  let b; try { b = navigator.getBattery && await navigator.getBattery(); } catch { }
  if (b) Nightglow.power(b.level, b.charging); else $('#batt').hidden = true;
  await Promise.all(['photo', 'sticker', 'video'].map(async k => { try { const f = await store('readonly', s => s.get(k)); if (f) await usePicture(k, f); } catch { } }));
  size(); show = Nightglow.start(canvas); window.show = show;
  if (b) for (const n of ['levelchange', 'chargingchange']) b.addEventListener(n, () => { Nightglow.power(b.level, b.charging); show.load(); });
  settings(); touches(); controls(); awake();
  $('#open').onclick = () => toggle(sheet.hidden); $('#close').onclick = () => toggle(false); $('#prev').onclick = () => { step(-1); controls(); }; $('#next').onclick = () => { step(1); controls(); };
  const root = document.documentElement; if (root.requestFullscreen) $('#full').onclick = () => document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen().catch(() => {}); else $('#full').hidden = true;
  all('#tabs button').forEach(t => { t.onclick = () => tab(t.dataset.t); });
  addEventListener('resize', size); document.addEventListener('visibilitychange', () => { show.hide(document.hidden); if (!document.hidden) awake(); });
  if (location.hash === '#install') { toggle(true); tab('install'); }
}
start().catch(e => { console.error(e); const o = $('#oops'); o.hidden = false; o.textContent = "Nightglow couldn't start. Check your connection, then reload the page."; });
if ('serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === 'localhost') navigator.serviceWorker?.register('sw.js').catch(() => {});

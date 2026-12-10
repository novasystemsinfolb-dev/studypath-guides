{
/* ---------- data ---------- */
const I = {
  subjects:'M3 5.5C5.5 4 8.5 4 12 6c3.5-2 6.5-2 9-.5V19c-2.5-1.5-5.5-1.5-9 .5-3.5-2-6.5-2-9-.5z M12 6v13.5',
  online:'M3 5h18v11H3z M8 20h8 M12 16v4',
  inperson:'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z M12 12.2a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2z',
  book:'M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5 M9 15l2 2 4-4',
  tutors:'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5 M16 4.3a3.5 3.5 0 0 1 0 6.4 M18 14.8c1.9.7 3.1 2.4 3.5 5.2',
  pricing:'M3 12V4h8l10 10-8 8z M7.5 8.5h.01',
  method:'M4 19c4 0 4-6 8-6s4-6 8-6 M4 19h.01 M20 7h.01 M12 13h.01',
  about:'M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z',
  contact:'M3 6h18v12H3z M3 7l9 6 9-6',
  math:'M4 20h16 M4 20V4 M6 16c3-8 6-8 8-4s4 4 6-4',
  sci:'M9 3h6 M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3 M7.5 15h9',
  eng:'M4 20l4-1L19 8l-3-3L5 16z M14 7l3 3',
  fr:'M4 5h16v11H9l-5 4z M8 9h8 M8 12h5',
  code:'M8 8l-4 4 4 4 M16 8l4 4-4 4 M14 5l-4 14',
  test:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 12h.01'
};
const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`;

const P = [
  {id:'subjects', name:'Subjects',   tip:'Math, sciences, English, French, coding and test prep.', c:'#7b6cf6'},
  {id:'online',   name:'Online',     tip:'Live one‑to‑one video lessons on a shared whiteboard.', c:'#3fa7f5'},
  {id:'inperson', name:'In person',  tip:'A tutor at your kitchen table in Burlington.', c:'#f27a6b'},
  {id:'method',   name:'Path finder',tip:'Draw a week‑by‑week plan for your goal, with the cost.', c:'#2c3cf0'},
  {id:'tutors',   name:'Tutors',     tip:'Meet the people who’ve walked the path before.', c:'#2fb38f'},
  {id:'pricing',  name:'Pricing',    tip:'Pay per session or save with a pack. No contracts.', c:'#c45ad9'},
  {id:'book',     name:'Book',       tip:'Tell us what’s coming up and get matched.', c:'#f5a524'},
  {id:'about',    name:'About',      tip:'Why StudyPath exists and what we believe.', c:'#e8894a'},
  {id:'contact',  name:'Contact',    tip:'Email, phone and hours. A real person replies.', c:'#4fb3c9'}
];
const byId = Object.fromEntries(P.map(p => [p.id, p]));
const SCOL = ['#7b6cf6', '#2fb38f', '#f27a6b', '#3fa7f5', '#c45ad9', '#f5a524'];
const orb = (c, size, inner = '') => `<span class="orb" style="--c:${c};width:${size}px;height:${size}px">${inner}</span>`;
const GRADES = ['Grades 4–6','Grades 7–8','Grades 9–10','Grades 11–12','University'];
const SUBJ = [
  {k:'math', n:'Math', d:'Grade 4–8 math through every Ontario secondary math course, unit by unit, matched to the course your student is taking.', t:['Grades 4–8 Math','MTH1W (Gr 9)','MPM2D / MFM2P (Gr 10)','MCR3U Functions','MCF3M','MHF4U Advanced Functions','MCV4U Calculus & Vectors','MDM4U Data Management','First‑year calculus']},
  {k:'sci', n:'Sciences', d:'Elementary Science & Technology through senior biology, chemistry and physics, including lab reports and unit tests.', t:['Science & Technology (Gr 4–8)','SNC1W (Gr 9)','SNC2D / SNC2P (Gr 10)','SBI3U / SBI4U Biology','SCH3U / SCH4U Chemistry','SPH3U / SPH4U Physics']},
  {k:'eng', n:'English', d:'Reading closely and writing clearly, from elementary Language to the Grade 12 university English essay.', t:['Language (Gr 4–8)','ENL1W (Gr 9)','ENG2D / ENG2P (Gr 10)','ENG3U','ENG4U','OSSLT']},
  {k:'fr', n:'French', d:'Grammar that finally clicks, plus speaking practice for Core French and French Immersion students.', t:['Core French (Gr 4–8)','FSF1D / FSF2D','FSF3U / FSF4U','French Immersion','Oral practice']},
  {k:'code', n:'Coding', d:'Ontario computer studies courses and first projects, from the first loop to the final project.', t:['ICD2O (Gr 10)','ICS3U (Gr 11)','ICS4U (Gr 12)','Python','Java']},
  {k:'test', n:'Test prep', d:'Focused review for Ontario’s provincial tests and final exams, with timed practice and a plan for test day.', t:['EQAO Grade 6','EQAO Grade 9 Math','OSSLT (Gr 10)','Final exam review','SAT']}
];
const TUT = [
  {i:'MR', n:'Maya R.', m:'Math · Physics', d:'Turns “I’m just bad at math” into “oh, that’s it?” Online and in person.', s:['Math','Test prep']},
  {i:'DK', n:'Daniel K.', m:'Chemistry · Biology', d:'Loves a good diagram. Specialises in senior sciences and lab reports.', s:['Sciences']},
  {i:'SL', n:'Sophie L.', m:'English · French', d:'Essay coach and French Immersion tutor. Calm, patient, precise.', s:['English','French']},
  {i:'AJ', n:'Arjun J.', m:'Coding · Math', d:'Python, Java and computer science courses, from first loop to final project.', s:['Coding']}
];
const PRICE = [
  {n:'Single session', p:'$40', u:'/ hour online', f:['$50 / hour in person (Burlington)','Any subject, any grade','Progress note after each session'], b:'Book one session'},
  {n:'Path Pack', p:'$300', u:'/ 8 sessions', f:['Works out to $37.50 a session','Mapped study path included','Mix online and in person','Same tutor every week'], b:'Start a Path Pack', hot:true},
  {n:'Term Plan', p:'$560', u:'/ 16 sessions', f:['Works out to $35 a session','Mapped path and mid‑term review','Exam‑week priority booking','Monthly parent check‑in'], b:'Plan the term'}
];
const ROUTE = [
  ['Map the starting point','A first session finds exactly where understanding stops: the missing idea under the struggling unit.'],
  ['Set the destination','A test date, a grade target or a course to finish. The path is planned backwards from there.'],
  ['Move every week','Each session closes one gap on the path, then practises it until it sticks.'],
  ['See the progress','Short notes after every lesson show parents what moved and what’s next.'],
  ['Arrive ready','A final review before the test, with timed practice and a plan for exam day.']
];
const GOALS = [
  {n:'Catch up', ph:['Find the gap','Rebuild the basics','Practise to fluency','Back on pace'], c:[.1,.95,.55,1.02,.5,.3]},
  {n:'Ace a test', ph:['Map the test','Close weak units','Timed practice','Test‑ready review'], c:[.35,.7,.6,.4,.75,.1]},
  {n:'Get ahead', ph:['Preview the next unit','Deep practice','Stretch problems','Ahead of the class'], c:[.3,.5,.5,.45,.7,.05]}
];

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease = (x) => 1 - Math.pow(1 - x, 4);
const money = (n) => '$' + n.toLocaleString('en-CA', {maximumFractionDigits: 2});

function splitText(el) {
  let i = 0;
  const walk = (node) => {
    [...node.childNodes].forEach(ch => {
      if (ch.nodeType === 3) {
        const frag = document.createDocumentFragment();
        ch.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.textContent = part; s.style.setProperty('--i', i++);
          w.append(s); frag.append(w);
        });
        ch.replaceWith(frag);
      } else if (ch.nodeType === 1 && ch.tagName !== 'BR') walk(ch);
    });
  };
  walk(el);
}
function reveal(el) { el.classList.remove('in', 'settled'); void el.offsetWidth; requestAnimationFrame(() => requestAnimationFrame(() => { el.classList.add('in'); const n = el.querySelectorAll('.w').length; setTimeout(() => el.classList.add('settled'), 1150 + n * 45); })); }

/* ---------- render content ---------- */
$('.items').innerHTML = P.map(p => `<a class="item" href="#${p.id}" data-id="${p.id}" style="--c:${p.c}"><span class="d"></span><span class="l">${p.name}</span></a>`).join('');
$('.subj').innerHTML = SUBJ.map((s, i) => `<article class="card"><span class="ico">${orb(SCOL[i], 64, svg(s.k))}</span><h3>${s.n}</h3><p>${s.d}</p><ul class="tags">${s.t.map(x => `<li>${x}</li>`).join('')}</ul></article>`).join('');
$('.tutors').innerHTML = TUT.map((t, i) => `<article class="card"><span class="av orb" style="--c:${SCOL[i]}">${t.i}</span><h3>${t.n}</h3><p class="meta">${t.m}</p><p>${t.d}</p></article>`).join('');
$('.price').innerHTML = PRICE.map(x => `<article class="card${x.hot ? ' hot' : ''}">${x.hot ? '<span class="flag">Most popular</span>' : ''}<h3>${x.n}</h3><p class="amt">${x.p} <small>${x.u}</small></p><ul>${x.f.map(f => `<li>${f}</li>`).join('')}</ul><a class="${x.hot ? 'cta' : 'ghost'} mag" href="#book">${x.b}</a></article>`).join('');
$('.route').innerHTML = ROUTE.map(r => `<li><h3>${r[0]}</h3><p>${r[1]}</p></li>`).join('');
$('#f-subject').innerHTML = SUBJ.map(s => `<option>${s.n}</option>`).join('');
$('#f-grade').innerHTML = GRADES.map((g, i) => `<option${i === 2 ? ' selected' : ''}>${g}</option>`).join('');
$$('.page').forEach(pg => {
  const seal = $('.seal', pg); if (!seal) return;
  const id = pg.dataset.p, name = byId[id].name, pid = 'sp-' + id;
  seal.innerHTML = `<svg viewBox="0 0 400 400"><defs><path id="${pid}" d="M200,200 m-160,0 a160,160 0 1,1 320,0 a160,160 0 1,1 -320,0"/></defs>` +
    `<g class="spin"><text><textPath href="#${pid}" textLength="1000" lengthAdjust="spacing">StudyPath Guides · ${name} · StudyPath Guides · ${name} ·</textPath></text></g>` +
    `<circle cx="200" cy="18" r="6" fill="${byId[id].c}"/></svg>`;
});
$('#yr').textContent = new Date().getFullYear();
$$('.split').forEach(splitText);

/* ---------- orbit wheel (3D, tilted) ---------- */
const home = $('#home'), wrap = $('.dial-wrap');
const coreT = $('.core-t'), coreD = $('.core-d'), coreGo = $('.core-go');
const items = $$('.item').map((el, i) => ({el, i, id: el.dataset.id, w: {x: 0, y: 0, z: 0}}));
const N = items.length, STEP = Math.PI * 2 / N;
const OW = {Z: 4.44, tilt: .4, lift: .22, PR: .074, SR: .3};
const D = {size: 600, R: 240, ppw: 250, cx: 0, cy: 0};
let rot = 0, vel = 0, mode = reduce ? 'hold' : 'auto', target = 0, holdUntil = 0, over = 0, active = -1, running = true;

function layoutDial() {
  const W = innerWidth, H = innerHeight, mob = W < 600;
  const size = W >= 1000 ? Math.min(H - 130, W * .6 - 40, 780) : Math.min(W - 32, mob ? 460 : 640);
  D.size = Math.max(280, size);
  D.ppw = D.size * .42; D.R = D.ppw;
  wrap.style.setProperty('--D', D.size + 'px');
  $('.core').style.width = Math.min(D.size * .72, 440) + 'px';
  $('.core').style.top = (D.size / 2 + D.size * (mob ? .33 : .37)) + 'px';
  measure();
}
function measure() { const r = wrap.getBoundingClientRect(); D.cx = r.left + r.width / 2; D.cy = r.top + r.height / 2 - OW.lift * D.ppw; }

function setActive(k) {
  if (k === active) return;
  active = k;
  const p = byId[items[k].id];
  coreT.innerHTML = [...p.name].map((ch, i) => `<span class="c" style="--i:${i}">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
  coreD.textContent = p.tip;
  coreD.style.animation = 'none'; void coreD.offsetWidth; coreD.style.animation = '';
  coreGo.href = '#' + p.id;
  coreGo.setAttribute('aria-label', 'Open ' + p.name);
  items.forEach(it => it.el.classList.toggle('on', it.i === k));
}
const nearest = (r) => Math.round(r / STEP) * STEP;

/* world position of a point on the tilted orbit, then perspective onto the wheel box */
function orbitAt(theta, rad) {
  const x = Math.cos(theta) * rad, z0 = Math.sin(theta) * rad, sT = Math.sin(OW.tilt), cT = Math.cos(OW.tilt);
  return {x, y: -z0 * sT + OW.lift, z: z0 * cT};
}
function toScreen(w) { const k = OW.Z / (OW.Z - w.z), c = D.size / 2; return {x: c + w.x * D.ppw * k, y: c - w.y * D.ppw * k, k}; }
function placeItems() {
  const e = ease(intro), c = D.size / 2, sunPx = OW.SR * D.ppw * 1.05, sunY = c - OW.lift * D.ppw, mob = D.size < 480;
  for (const it of items) {
    const th = it.i * STEP + rot + Math.PI / 2 + (1 - e) * Math.PI * 1.6;
    it.w = orbitAt(th, e);
    const sc = toScreen(it.w), pr = OW.PR * D.ppw * sc.k * (it.i === active ? 1.18 : 1);
    const front = it.w.z / Math.cos(OW.tilt);
    const hidden = it.w.z < 0 && Math.hypot(sc.x - c, sc.y - sunY) < sunPx + pr * .5;
    it.el.style.transform = `translate(${sc.x}px,${sc.y}px)`;
    it.el.style.setProperty('--pr', pr + 'px');
    it.el.style.zIndex = Math.round(200 + front * 100);
    it.el.style.opacity = hidden ? 0 : (mob && front < .15 && it.i !== active ? 0 : front < 0 ? .22 + .3 * (front + 1) : .55 + .45 * front) * Math.min(1, intro * 2);
    it.el.style.pointerEvents = hidden ? 'none' : '';
  }
  setActive(((Math.round(-rot / STEP) % N) + N) % N);
}

/* drag, wheel, keys */
let drag = null, dragged = false;
wrap.addEventListener('pointerdown', (e) => {
  measure();
  drag = {lx: e.clientX, r: rot, x: e.clientX, y: e.clientY, t: performance.now(), moved: false, hist: []};
  dragged = false;
});
addEventListener('pointermove', (e) => {
  if (!drag) return;
  if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) { drag.moved = true; mode = 'drag'; wrap.classList.add('drag'); try { wrap.setPointerCapture(e.pointerId); } catch (_) {} }
  if (!drag.moved) return;
  const d = -(e.clientX - drag.lx) / D.ppw;
  drag.lx = e.clientX; rot += d;
  const now = performance.now();
  drag.hist.push([now, d]); while (drag.hist.length && now - drag.hist[0][0] > 90) drag.hist.shift();
});
const endDrag = () => {
  if (!drag) return;
  if (drag.moved) {
    dragged = true;
    const sum = drag.hist.reduce((s, h) => s + h[1], 0);
    vel = drag.hist.length ? sum / 0.09 : 0;
    mode = 'free';
  }
  drag = null; wrap.classList.remove('drag');
};
addEventListener('pointerup', endDrag);
addEventListener('pointercancel', endDrag);
wrap.addEventListener('click', (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
wrap.addEventListener('wheel', (e) => { e.preventDefault(); vel -= (e.deltaY + e.deltaX) * 0.004; mode = 'free'; }, {passive: false});
wrap.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { target = nearest(mode === 'snap' ? target : rot) - STEP; mode = 'snap'; e.preventDefault(); }
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { target = nearest(mode === 'snap' ? target : rot) + STEP; mode = 'snap'; e.preventDefault(); }
  else if (e.key === 'Enter' && e.target === wrap) { origin = {x: D.cx, y: D.cy}; location.hash = items[active].id; }
});
wrap.addEventListener('pointerenter', () => { over = 1; });
wrap.addEventListener('pointerleave', () => { over = 0; });

/* ---------- sunflower spiral (phyllotaxis) ---------- */
const sky = $('#sky'), ctx = sky.getContext('2d');
const DOTS = 2600, GA = Math.PI * (3 - Math.sqrt(5));
const mouse = {x: -999, y: -999, sx: -999, sy: -999};
let t0 = performance.now(), intro = reduce ? 1 : 0, introRight = 0;
function sizeSky() {
  const dpr = Math.min(2, devicePixelRatio || 1);
  sky.width = innerWidth * dpr; sky.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const ir = $('.intro').getBoundingClientRect(); introRight = innerWidth >= 1000 ? ir.right : 0;
}
function drawSky(now) {
  const W = innerWidth, H = innerHeight;
  ctx.clearRect(0, 0, W, H);
  const cx = D.cx, cy = D.cy, maxR = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.02;
  const c = maxR / Math.sqrt(DOTS), spin = reduce ? 0 : now * 0.00004;
  const shown = Math.floor(DOTS * ease(intro));
  mouse.sx += (mouse.x - mouse.sx) * .18; mouse.sy += (mouse.y - mouse.sy) * .18;
  const ax = .2 - tilt.sy * .22, ay = tilt.sx * .28, ca = Math.cos(ax), sa = Math.sin(ax), cb = Math.cos(ay), sb = Math.sin(ay), F = 1600;
  for (let n = 1; n < shown; n++) {
    const r = c * Math.sqrt(n), a = n * GA + spin;
    const px = Math.cos(a) * r, py = Math.sin(a) * r;
    const x1 = px * cb, z1 = -px * sb, y1 = py * ca - z1 * sa, z2 = py * sa + z1 * ca, k = F / (F + z2);
    if (k <= 0) continue;
    let x = cx + x1 * k, y = cy + y1 * k;
    if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;
    const f = n / DOTS;
    let s = (.6 + 1.7 * Math.sqrt(f)) * k, al = .34 - .14 * f, hot = 0;
    const dx = x - mouse.sx, dy = y - mouse.sy, d = Math.hypot(dx, dy);
    if (d < 170) { hot = (1 - d / 170) ** 2; x += dx / (d || 1) * hot * 42; y += dy / (d || 1) * hot * 42; s *= 1 + hot * 1.6; }
    const face = Math.hypot(x - cx, y - cy) < D.R * .92;
    if (face) { al *= .25; hot *= .35; }
    if (x < introRight) al *= .4;
    ctx.fillStyle = hot > .05 ? `rgba(44,60,240,${Math.min(.9, al + hot * .8)})` : `rgba(17,17,20,${al})`;
    ctx.beginPath(); ctx.arc(x, y, s, 0, 6.2832); ctx.fill();
  }
}


/* ---------- 3D: armillary sphere (three.js) ---------- */
const tilt = {x: 0, y: 0, sx: 0, sy: 0};
addEventListener('pointermove', (e) => { tilt.x = e.clientX / innerWidth * 2 - 1; tilt.y = e.clientY / innerHeight * 2 - 1; });
const HAS3D = typeof THREE !== 'undefined' && (() => { try { return !!document.createElement('canvas').getContext('webgl'); } catch (_) { return false; } })();
const glossy = (hex, extra) => new THREE.MeshPhysicalMaterial(Object.assign({color: new THREE.Color(hex).convertSRGBToLinear(), roughness: .22, metalness: .05, clearcoat: 1, clearcoatRoughness: .12}, extra || {}));
function lights(scene) {
  scene.add(new THREE.HemisphereLight(0xffffff, 0x6a6e88, .55));
  const key = new THREE.DirectionalLight(0xffffff, 1.25); key.position.set(-3, 5, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0x9aa6ff, .6); rim.position.set(4, -2, -4); scene.add(rim);
}
function softRing(inner, outer, color, opacity) {
  const m = new THREE.Mesh(new THREE.RingGeometry(inner, outer, 160), new THREE.MeshBasicMaterial({color, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false}));
  return m;
}
function makeHome() {
  const r = new THREE.WebGLRenderer({antialias: true, alpha: true});
  r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); r.outputEncoding = THREE.sRGBEncoding; r.domElement.className = 'gl';
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 60);
  cam.position.set(0, 0, OW.Z); cam.lookAt(0, 0, 0); lights(scene);
  /* soft orbit tracks, no hard lines */
  const tracks = new THREE.Group(); tracks.position.y = OW.lift; tracks.rotation.x = OW.tilt - Math.PI / 2;
  tracks.add(softRing(.9, 1.1, 0xdfe1f0, .55)); tracks.add(softRing(1.22, 1.26, 0xdfe1f0, .45)); tracks.add(softRing(.56, .6, 0xdfe1f0, .5));
  scene.add(tracks);
  /* the ball in the centre: glossy ultramarine with a satin band and two moons */
  const sun = new THREE.Group(); sun.position.y = OW.lift; scene.add(sun);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(OW.SR, 64, 48), glossy('#2c3cf0', {roughness: .14})); sun.add(ball);
  const band = new THREE.Mesh(new THREE.TorusGeometry(OW.SR * 1.42, .012, 16, 160), glossy('#c9cce0', {metalness: .6, roughness: .3}));
  band.rotation.x = Math.PI / 2 - .5; band.rotation.y = .3; sun.add(band);
  const moonA = new THREE.Mesh(new THREE.SphereGeometry(.045, 32, 24), glossy('#ffffff')), moonB = new THREE.Mesh(new THREE.SphereGeometry(.03, 32, 24), glossy('#f5a524'));
  sun.add(moonA); sun.add(moonB);
  /* nine section planets */
  const planets = items.map(it => { const m = new THREE.Mesh(new THREE.SphereGeometry(OW.PR, 48, 32), glossy(byId[it.id].c)); scene.add(m); return m; });
  const halo = new THREE.Mesh(new THREE.TorusGeometry(OW.PR * 1.9, .008, 12, 96), glossy('#ffffff', {transparent: true, opacity: .9}));
  scene.add(halo);
  return {r, scene, cam, sun, ball, band, moonA, moonB, planets, halo, tracks};
}
function makePage() {
  const r = new THREE.WebGLRenderer({antialias: true, alpha: true});
  r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); r.outputEncoding = THREE.sRGBEncoding; r.domElement.className = 'gl';
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 60);
  cam.position.set(0, 0, 8.2); cam.lookAt(0, 0, 0); lights(scene);
  const g = new THREE.Group(); scene.add(g);
  const mat = glossy('#7b6cf6'); const ball = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), mat); g.add(ball);
  const ringMat = new THREE.MeshPhysicalMaterial({color: 0xffffff, transparent: true, opacity: .55, roughness: .3, side: THREE.DoubleSide, clearcoat: 1});
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.35, 1.85, 160), ringMat); ring.rotation.x = Math.PI / 2 - .35; ring.rotation.y = -.25; g.add(ring);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(.17, 48, 32), glossy('#ffffff')); g.add(moon);
  const sat = new THREE.Mesh(new THREE.SphereGeometry(.09, 32, 24), glossy('#2c3cf0')); g.add(sat);
  return {r, scene, cam, g, ball, mat, ring, ringMat, moon, sat};
}
function sizeView(v, el) { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; v.r.setSize(w, h, false); v.cam.aspect = w / h; v.cam.updateProjectionMatrix(); }
function poseHome(v, now) {
  const k = reduce ? 0 : 1, e = ease(intro);
  v.sun.scale.setScalar(.4 + .6 * e);
  v.ball.rotation.y = now * .0004 * k;
  v.band.rotation.z = now * .0003 * k;
  const a = now * .0011 * k, b = -now * .0016 * k;
  v.moonA.position.set(Math.cos(a) * OW.SR * 1.75, Math.sin(a) * .08, Math.sin(a) * OW.SR * 1.75);
  v.moonB.position.set(Math.cos(b) * OW.SR * 1.3, Math.cos(b) * OW.SR * .9, Math.sin(b) * OW.SR * 1.1);
  items.forEach((it, i) => {
    const m = v.planets[i]; m.position.set(it.w.x, it.w.y, it.w.z);
    const s = (it.i === active ? 1.18 : 1) * (.3 + .7 * e); m.scale.setScalar(s); m.rotation.y = now * .001 * k + i;
  });
  const act = items[active] && v.planets[active];
  if (act) { v.halo.position.copy(act.position); v.halo.rotation.x = OW.tilt - Math.PI / 2 + .25; v.halo.rotation.z = now * .001; v.halo.visible = intro > .9; }
  v.r.render(v.scene, v.cam);
}
function posePage(v, now) {
  const k = reduce ? 0 : 1;
  v.g.rotation.set(.12 + tilt.sy * .3, tilt.sx * .4, -.1);
  v.ball.rotation.y = now * .00035 * k;
  const a = now * .0007 * k, b = -now * .0011 * k + 2;
  v.moon.position.set(Math.cos(a) * 2.25, Math.sin(a) * .55, Math.sin(a) * 2.25);
  v.sat.position.set(Math.cos(b) * 1.55, Math.cos(b) * 1.1, Math.sin(b) * 1.3);
  v.r.render(v.scene, v.cam);
}
const home3d = HAS3D ? makeHome() : null, page3d = HAS3D ? makePage() : null;
if (home3d) { wrap.prepend(home3d.r.domElement); }
function size3d() {
  if (home3d) sizeView(home3d, wrap);
  const holder = page3d && page3d.r.domElement.parentElement;
  if (holder) sizeView(page3d, holder);
}

/* ---------- loop ---------- */
let last = performance.now(), slow = 1;
function frame(now) {
  const dt = Math.min(.064, (now - last) / 1000); last = now;
  if (running) {
    if (intro < 1) intro = Math.min(1, (now - t0) / 2400);
    slow += ((over ? .15 : 1) - slow) * Math.min(1, dt * 3);
    if (mode === 'auto') rot -= dt * (Math.PI * 2 / 40) * slow;
    else if (mode === 'free') { rot += vel * dt; vel *= Math.exp(-dt * 3.2); if (Math.abs(vel) < .3) { mode = 'snap'; target = nearest(rot); } }
    else if (mode === 'snap') { rot += (target - rot) * Math.min(1, dt * 7); if (Math.abs(target - rot) < .0008) { rot = target; mode = 'hold'; holdUntil = now + 4500; } }
    else if (mode === 'hold' && !reduce && now > holdUntil && !over) mode = 'auto';
    tilt.sx += (tilt.x - tilt.sx) * Math.min(1, dt * 4); tilt.sy += (tilt.y - tilt.sy) * Math.min(1, dt * 4);
    placeItems();
    if (!reduce) wrap.style.transform = `perspective(1400px) rotateX(${-tilt.sy * 6}deg) rotateY(${tilt.sx * 7}deg)`;
    if (home3d) poseHome(home3d, now);
    drawSky(now);
  } else if (page3d && page3d.r.domElement.isConnected) {
    tilt.sx += (tilt.x - tilt.sx) * Math.min(1, dt * 4); tilt.sy += (tilt.y - tilt.sy) * Math.min(1, dt * 4);
    posePage(page3d, now);
    const seal = page3d.r.domElement.parentElement;
    if (seal && !reduce) seal.style.transform = `perspective(1200px) rotateX(${-tilt.sy * 8}deg) rotateY(${tilt.sx * 10}deg)`;
  }
  requestAnimationFrame(frame);
}

/* ---------- cursor + magnetic ---------- */
const cur = $('.cursor'), curS = $('span', cur);
let cx = -100, cy = -100, tx = -100, ty = -100;
addEventListener('pointermove', (e) => {
  tx = e.clientX; ty = e.clientY; mouse.x = e.clientX; mouse.y = e.clientY;
  if (e.pointerType === 'mouse') cur.classList.add('live');
  const tg = e.target instanceof Element ? e.target : document.body;
  const item = tg.closest('.item'), inDial = tg.closest('.dial-wrap'), link = tg.closest('a,button,label,select,input,textarea');
  const lab = item ? 'Open' : (inDial && !link ? 'Drag' : '');
  cur.classList.toggle('lab', !!lab); curS.textContent = lab;
  cur.classList.toggle('hov', !lab && !!link);
});
document.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
(function follow() { cx += (tx - cx) * .25; cy += (ty - cy) * .25; cur.style.transform = `translate3d(${cx}px,${cy}px,0)`; requestAnimationFrame(follow); })();
if (!reduce) {
  document.addEventListener('pointermove', (e) => {
    const m = e.target instanceof Element ? e.target.closest('.mag') : null;
    $$('.mag.pull').forEach(el => { if (el !== m) { el.classList.remove('pull'); el.style.transform = ''; } });
    if (!m || e.pointerType !== 'mouse') return;
    const r = m.getBoundingClientRect();
    m.classList.add('pull');
    m.style.transition = 'transform .25s cubic-bezier(.22,1,.36,1),background .3s,color .3s';
    m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
  });
}

/* 3D card tilt */
let tiltCard = null;
document.addEventListener('pointermove', (e) => {
  const c = e.target instanceof Element ? e.target.closest('.card') : null;
  if (tiltCard && tiltCard !== c) { tiltCard.classList.remove('tilt'); tiltCard.style.transform = ''; tiltCard = null; }
  if (!c || e.pointerType !== 'mouse' || reduce) return;
  const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
  tiltCard = c; c.classList.add('tilt');
  c.style.transform = `perspective(900px) rotateX(${(.5 - py) * 9}deg) rotateY(${(px - .5) * 11}deg) translateZ(10px)`;
  c.style.setProperty('--mx', px * 100 + '%'); c.style.setProperty('--my', py * 100 + '%');
});

/* ---------- path finder ---------- */
const seg = (name, opts, on) => opts.map((o, i) => `<label><input type="radio" name="${name}" value="${i}"${i === on ? ' checked' : ''}><span>${o}</span></label>`).join('');
$('#pf-grade').innerHTML = seg('g', GRADES, 2);
$('#pf-subj').innerHTML = seg('s', SUBJ.map(s => s.n), 0);
$('#pf-goal').innerHTML = seg('o', GOALS.map(g => g.n), 1);
$('#pf-per').innerHTML = seg('p', ['1', '2'], 0);
const pf = $('#pf'), wk = $('#pf-wk'), fig = $('#pf-fig'), psvg = $('#pf-svg');
let plan = null;
function bestCost(S) {
  let best = null;
  for (let t = 0; t <= Math.ceil(S / 16); t++) for (let k = 0; k <= Math.ceil(S / 8); k++) {
    const s = Math.max(0, S - t * 16 - k * 8), cost = t * 560 + k * 300 + s * 40;
    if (!best || cost < best.cost) best = {t, k, s, cost};
  }
  const parts = [];
  if (best.t) parts.push(best.t + ' Term Plan' + (best.t > 1 ? 's' : ''));
  if (best.k) parts.push(best.k + ' Path Pack' + (best.k > 1 ? 's' : ''));
  if (best.s) parts.push(best.s + ' single' + (best.s > 1 ? 's' : ''));
  best.label = parts.join(' + ');
  best.short = best.t ? 'Term Plan' : best.k ? 'Path Pack' : 'Pay as you go';
  return best;
}
function calc() {
  const fd = new FormData(pf);
  const g = +fd.get('g'), s = +fd.get('s'), o = +fd.get('o'), per = +fd.get('p') + 1, w = +wk.value;
  const goal = GOALS[o], S = w * per, cost = bestCost(S);
  const weeks = [...new Set([1, Math.max(1, Math.round(w * .35)), Math.max(1, Math.round(w * .7)), w])];
  while (weeks.length < 4) weeks.splice(weeks.length - 1, 0, weeks[weeks.length - 1]);
  const miles = goal.ph.map((ph, i) => ({wk: weeks[i], ph}));
  const tut = TUT.find(t => t.s.includes(SUBJ[s].n)) || TUT[0];
  plan = {g, s, o, per, w, S, cost, miles, tut, goal};
  wk.style.setProperty('--p', ((w - 2) / 14 * 100) + '%');
  $('#pf-wk-o').textContent = w + ' weeks';
  $('#pf-n').textContent = S;
  $('#pf-plan').textContent = cost.short;
  $('#pf-cost').textContent = money(cost.cost);
  $('#pf-tutor').textContent = `Suggested tutor: ${tut.n} (${tut.m}). Billing: ${cost.label}, at online rates.`;
  $('.pf-miles').innerHTML = miles.map((m, i) => `<li style="--i:${i}"><b>Week ${m.wk}</b><span>${m.ph}</span></li>`).join('');
  drawPath(true);
}
function drawPath(anim) {
  if (!plan) return;
  const W = psvg.clientWidth, H = psvg.clientHeight, narrow = W < 520;
  const L = 8, R = W - (narrow ? 12 : 60), T = 34, B = H - 34;
  const cc = plan.goal.c, X = (u) => L + (R - L) * u, Y = (v) => B - (B - T) * v;
  const d = `M${X(0)},${Y(cc[0] * .4)} C${X(.3)},${Y(cc[1] * .3)} ${X(.45)},${Y(cc[2] * .9)} ${X(.62)},${Y(cc[3] * .75)} S${X(.85)},${Y(.95)} ${X(1)},${Y(1)}`;
  const tk = Array.from({length: plan.w + 1}, (_, i) => i).filter(i => !narrow || i % 2 === 0 || i === plan.w)
    .map(i => (i === 0 || i === plan.w || (!narrow && i % 2 === 0) ? `<text x="${X(i / plan.w)}" y="${B + 26}" text-anchor="middle">${i === 0 ? 'Today' : 'Wk ' + i}</text>` : '')).join('');
  psvg.innerHTML = `<defs><radialGradient id="pfb" cx="35%" cy="30%"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#8d97ff"/><stop offset=".7" stop-color="#2c3cf0"/><stop offset="1" stop-color="#141c8a"/></radialGradient><linearGradient id="pfg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2c3cf0" stop-opacity=".14"/><stop offset="1" stop-color="#2c3cf0" stop-opacity="0"/></linearGradient></defs>` +
    `<rect x="${L}" y="${B - 3}" width="${R - L}" height="6" rx="3" fill="#ececf3"/>${tk}` +
    `<path class="area" d="${d} L${X(1)},${B} L${X(0)},${B}Z" fill="url(#pfg)"/>` +
    `<path class="ln" d="${d}" fill="none" stroke="var(--acc)" stroke-width="5" stroke-linecap="round"/>` +
    `<text class="big" x="${X(1)}" y="${T - 12}" text-anchor="end">${plan.goal.n}</text><g class="ms"></g>`;
  const ln = $('.ln', psvg), len = ln.getTotalLength();
  const atX = (x) => { let lo = 0, hi = len; for (let k = 0; k < 22; k++) { const m = (lo + hi) / 2; if (ln.getPointAtLength(m).x < x) lo = m; else hi = m; } return ln.getPointAtLength(lo); };
  $('.ms', psvg).innerHTML = plan.miles.map((m, i) => {
    const p = atX(X(m.wk / plan.w));
    return `<g style="opacity:0;animation:fadeup .5s var(--ease) ${anim && !reduce ? .5 + i * .22 : 0}s forwards"><circle cx="${p.x}" cy="${p.y + 4}" r="12" fill="rgba(20,24,80,.12)"/><circle cx="${p.x}" cy="${p.y}" r="12" fill="url(#pfb)"/></g>`;
  }).join('');
  if (anim && !reduce) {
    ln.style.strokeDasharray = len; ln.style.strokeDashoffset = len;
    $('.area', psvg).style.cssText = 'opacity:0;transition:opacity 1.2s ease .5s';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      ln.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(.22,1,.36,1)'; ln.style.strokeDashoffset = 0;
      $('.area', psvg).style.opacity = 1;
    }));
  }
}
pf.addEventListener('input', calc);
const pfro = new ResizeObserver(() => drawPath(false)); pfro.observe(fig);
$('#pf-book').addEventListener('click', () => {
  if (!plan) return;
  $('#f-grade').selectedIndex = plan.g;
  $('#f-subject').selectedIndex = plan.s;
  $('#f-msg').value = `Path: ${plan.goal.n} in ${SUBJ[plan.s].n}, ${plan.w} weeks, ${plan.per} session${plan.per > 1 ? 's' : ''} a week (${plan.S} total, about ${money(plan.cost.cost)}).\nMilestones: ${plan.miles.map(m => 'week ' + m.wk + ' ' + m.ph.toLowerCase()).join('; ')}.`;
});


/* ---------- research features: hero finder, city check, time slots ---------- */
$('#q-grade').innerHTML = GRADES.map((g, i) => `<option value="${i}"${i === 2 ? ' selected' : ''}>${g}</option>`).join('');
$('#q-subj').innerHTML = SUBJ.map((x, i) => `<option value="${i}">${x.n}</option>`).join('');
$('#finder').addEventListener('submit', (e) => {
  e.preventDefault();
  const g = $(`#pf-grade input[value="${$('#q-grade').value}"]`), sj = $(`#pf-subj input[value="${$('#q-subj').value}"]`);
  if (g) g.checked = true; if (sj) sj.checked = true;
  const r = e.submitter ? e.submitter.getBoundingClientRect() : null;
  origin = r ? {x: r.left + r.width / 2, y: r.top + r.height / 2} : null;
  location.hash = 'method';
});
const CITIES = ['Burlington'];
$('#cities').innerHTML = CITIES.map(c => `<li>${c}</li>`).join('');
$('#city').addEventListener('submit', (e) => {
  e.preventDefault();
  const v = $('#city-in').value.trim(), out = $('.city-out');
  if (!v) { out.textContent = 'Type a city to check.'; out.className = 'city-out'; return; }
  const q = v.toLowerCase().replace(/[^a-z]/g, '');
  const hit = CITIES.find(c => q.length >= 3 && (c.toLowerCase().startsWith(q) || q.startsWith(c.toLowerCase())));
  out.className = 'city-out ' + (hit ? 'yes' : 'no');
  out.textContent = hit ? `Yes. A tutor can come to you in ${hit}.` : `In‑person lessons are Burlington only for now, but online lessons work anywhere in Ontario.`;
});
/* time slots: next 12 open days, hours match the Contact page */
const slotBox = $('#times'), dayBox = $('#days');
const DAYN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const days = [];
for (let d = new Date(), i = 0; days.length < 12 && i < 30; i++) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1 + i);
  if (x.getDay() !== 0) days.push(x);
}
let pickDay = 0, pickTime = '';
const hoursFor = (x) => x.getDay() === 6 ? [9, 10, 11, 12, 13, 14] : [15, 16, 17, 18, 19, 20];
const fmtH = (h) => (h % 12 || 12) + (h < 12 ? ' am' : ' pm');
const taken = (x, h) => ((x.getDate() * 7 + h * 13 + x.getMonth()) % 5) === 0;
function drawDays() {
  dayBox.innerHTML = days.map((x, i) => `<button type="button" class="day${i === pickDay ? ' on' : ''}" data-i="${i}"><small>${DAYN[x.getDay()]}</small><b>${x.getDate()}</b><small>${MON[x.getMonth()]}</small></button>`).join('');
  const x = days[pickDay];
  slotBox.innerHTML = hoursFor(x).map(h => { const t = taken(x, h), lab = fmtH(h); return `<button type="button" class="slot${pickTime === lab + x.toDateString() ? ' on' : ''}" data-h="${h}"${t ? ' disabled' : ''}>${lab}${t ? '<small>Booked</small>' : ''}</button>`; }).join('');
}
dayBox.addEventListener('click', (e) => { const b = e.target.closest('.day'); if (!b) return; pickDay = +b.dataset.i; drawDays(); });
slotBox.addEventListener('click', (e) => { const b = e.target.closest('.slot'); if (!b || b.disabled) return; pickTime = fmtH(+b.dataset.h) + days[pickDay].toDateString(); drawDays(); });
drawDays();
const slotLabel = () => { if (!pickTime) return 'Not picked'; const x = days[pickDay]; return `${DAYN[x.getDay()]} ${MON[x.getMonth()]} ${x.getDate()}, ${pickTime.replace(x.toDateString(), '')}`; };

/* ---------- routing + circular reveal ---------- */
const pages = $('.pages');
let origin = null, current = '', revealT = 0;
document.addEventListener('click', (e) => {
  const a = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
  if (!a) return;
  if (a.classList.contains('item')) { const r = $('.d', a).getBoundingClientRect(); origin = {x: r.left + r.width / 2, y: r.top + r.height / 2}; }
  else origin = {x: e.clientX || innerWidth / 2, y: e.clientY || innerHeight / 2};
});
function show(id) {
  $$('.page').forEach(pg => pg.classList.toggle('show', pg.dataset.p === id));
  $('.next .chips').innerHTML = P.filter(x => x.id !== id).map(x => `<a class="mag" href="#${x.id}">${orb(x.c, 34)}${x.name}</a>`).join('');
  pages.scrollTop = 0;
  document.documentElement.classList.remove('at-home');
  document.title = byId[id].name + ' · StudyPath Guides';
  const pg = $('#pg-' + id);
  $$('.split', pg).forEach(reveal);
  if (id === 'method') calc();
  const sealEl = pg && $('.seal', pg);
  if (page3d) { if (sealEl) { page3d.mat.color.set(byId[id].c).convertSRGBToLinear(); page3d.ringMat.color.set(byId[id].c).convertSRGBToLinear().lerp(new THREE.Color('#ffffff'), .6); sealEl.prepend(page3d.r.domElement); requestAnimationFrame(() => sizeView(page3d, sealEl)); } else page3d.r.domElement.remove(); }
}
function route() {
  const id = decodeURIComponent(location.hash.slice(1));
  clearTimeout(revealT);
  if (byId[id]) {
    if (id === current) return;
    const wasOpen = !!current; current = id;
    show(id);
    if (reduce) { pages.hidden = false; running = false; origin = null; return; }
    if (wasOpen) { pages.animate([{opacity: 0, transform: 'translateY(12px)'}, {opacity: 1, transform: 'none'}], {duration: 500, easing: 'cubic-bezier(.22,1,.36,1)'}); origin = null; return; }
    const o = origin || {x: innerWidth / 2, y: innerHeight / 2}; origin = null;
    pages.classList.remove('reveal');
    pages.style.clipPath = `circle(0px at ${o.x}px ${o.y}px)`;
    pages.hidden = false;
    void pages.offsetWidth;
    pages.classList.add('reveal');
    pages.style.clipPath = `circle(${Math.hypot(innerWidth, innerHeight)}px at ${o.x}px ${o.y}px)`;
    revealT = setTimeout(() => { pages.classList.remove('reveal'); pages.style.clipPath = ''; running = false; pages.style.opacity = '.999'; requestAnimationFrame(() => { pages.style.opacity = ''; }); }, 1050);
  } else {
    const wasOpen = !!current; current = '';
    document.title = 'StudyPath Guides';
    document.documentElement.classList.add('at-home');
    running = true; last = performance.now();
    if (location.hash && id !== '') history.replaceState(null, '', location.pathname + location.search);
    if (!wasOpen || reduce || pages.hidden) { pages.hidden = true; return; }
    measure();
    const big = Math.hypot(innerWidth, innerHeight);
    pages.classList.remove('reveal');
    pages.style.clipPath = `circle(${big}px at ${D.cx}px ${D.cy}px)`;
    void pages.offsetWidth;
    pages.classList.add('reveal');
    pages.style.clipPath = `circle(0px at ${D.cx}px ${D.cy}px)`;
    revealT = setTimeout(() => { pages.hidden = true; pages.classList.remove('reveal'); pages.style.clipPath = ''; $$('.page').forEach(pg => pg.classList.remove('show')); }, 1000);
  }
}
addEventListener('hashchange', route);
addEventListener('keydown', (e) => { if (e.key === 'Escape' && current) location.hash = ''; });

/* ---------- booking form (front-end only) ---------- */
const form = $('#bookForm'), done = $('.done');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = $('#f-name'), email = $('#f-email'), err = $('.err', form), bad = [];
  name.setAttribute('aria-invalid', String(!name.value.trim())); if (!name.value.trim()) bad.push('your name');
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  email.setAttribute('aria-invalid', String(!ok)); if (!ok) bad.push('a valid email');
  if (bad.length) { err.textContent = 'Please add ' + bad.join(' and ') + '.'; return; }
  err.textContent = '';
  const fd = new FormData(form);
  const rows = [['Name', fd.get('name')], ['Email', fd.get('email')], ['Grade', fd.get('grade')], ['Subject', fd.get('subject')], ['Format', fd.get('mode')], ['Time', slotLabel()], ['Notes', fd.get('msg') || '—']];
  const dl = $('.sum', done); dl.textContent = '';
  rows.forEach(([k, v]) => { const dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = k; dd.textContent = v; dl.append(dt, dd); });
  form.hidden = true; done.hidden = false;
});
$('#again').addEventListener('click', () => { form.hidden = false; done.hidden = true; });

/* ---------- boot ---------- */
function layoutAll() { layoutDial(); sizeSky(); size3d(); }
const homeRO = new ResizeObserver(layoutAll); homeRO.observe(home);
addEventListener('scroll', measure, {passive: true});
document.documentElement.classList.add('at-home');
layoutAll();
placeItems();
$$('.home .split').forEach(reveal);
route();
requestAnimationFrame((n) => { last = n; frame(n); });
}

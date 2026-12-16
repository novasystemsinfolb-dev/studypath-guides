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
  predict:'M4 20h16 M4 20V5 M7 15l4-4 3 3 5-6 M16 8h3v3',
  info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 11v6 M12 7.5h.01',
  test:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 12h.01'
};
const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`;

const P = [
  {id:'subjects', name:'Subjects',   tip:'Math, sciences, English, French, coding and test prep.'},
  {id:'predict',  name:'Mark planner',tip:'Predict your next mark from your study time, then see what it takes to hit your target.'},
  {id:'method',   name:'Path finder',tip:'Draw a week‑by‑week plan for your goal, with the cost.'},
  {id:'tutors',   name:'Tutors',     tip:'Meet the people who’ve walked the path before.'},
  {id:'online',   name:'Online',     tip:'Live one‑to‑one video lessons on a shared whiteboard.'},
  {id:'inperson', name:'In person',  tip:'A tutor at your kitchen table in Burlington.'},
  {id:'pricing',  name:'Pricing',    tip:'Pay per session or save with a pack. No contracts.'},
  {id:'book',     name:'Book',       tip:'Tell us what’s coming up and get matched.'},
  {id:'about',    name:'About',      tip:'Why StudyPath exists and what we believe.'},
  {id:'info',     name:'More info',  tip:'Social links, free study guides and quick answers.'},
  {id:'contact',  name:'Contact',    tip:'Email, phone and hours. A real person replies.'}
];
const byId = Object.fromEntries(P.map((p, i) => [p.id, Object.assign(p, {i})]));
const pad = (n) => String(n).padStart(2, '0');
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
  {i:'MR', n:'Maya R.', m:'Math · Physics', sp:['MPM2D','MCR3U','MHF4U','MCV4U'], d:'Turns “I’m just bad at math” into “oh, that’s it?”', s:['Math','Test prep'], sch:['Mon 4–8 pm','Wed 4–8 pm','Sat 9 am–1 pm'], mode:'Online · In person'},
  {i:'DK', n:'Daniel K.', m:'Chemistry · Biology', sp:['SCH3U / SCH4U','SBI3U / SBI4U','Lab reports'], d:'Loves a good diagram. Specialises in senior sciences.', s:['Sciences'], sch:['Tue 4–9 pm','Thu 4–9 pm','Sat 10 am–2 pm'], mode:'Online · In person'},
  {i:'SL', n:'Sophie L.', m:'English · French', sp:['ENG3U / ENG4U','Core French','French Immersion','Essays'], d:'Essay coach and French Immersion tutor. Calm, patient, precise.', s:['English','French'], sch:['Mon 3–7 pm','Thu 3–7 pm','Sat 9 am–12 pm'], mode:'Online'},
  {i:'AJ', n:'Arjun J.', m:'Coding · Math', sp:['ICS3U / ICS4U','Python','Java','MFM2P'], d:'From the first loop to the final project.', s:['Coding','Math'], sch:['Tue 5–9 pm','Fri 4–8 pm'], mode:'Online'},
  {i:'PN', n:'Priya N.', m:'Elementary · Grades 4–8', sp:['Grades 4–8 Math','Language','Science & Tech','EQAO Gr 6'], d:'Makes the early grades click, with patient, hands‑on practice.', s:['Math','English','Sciences','Test prep'], sch:['Mon–Fri 3:30–6 pm'], mode:'In person · Online'},
  {i:'MT', n:'Marcus T.', m:'Test prep · English', sp:['OSSLT','EQAO Gr 9','SAT','Exam review'], d:'Timed practice and a calm plan for test day.', s:['Test prep','English'], sch:['Wed 5–9 pm','Fri 5–9 pm','Sat 1–3 pm'], mode:'Online · In person'}
];
const PRICE = [
  {n:'Single session', p:'$40', u:'/ hour online', f:['$50 / hour one‑to‑one in person (Burlington), or $30 per student in a small group','Any subject, any grade','Progress note after each session'], b:'Book one session'},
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
$('.items').innerHTML = P.map(p => `<a class="item" href="#${p.id}" data-id="${p.id}"><span class="d"></span><span class="l">${p.name}</span></a>`).join('') + '<span class="idx" aria-hidden="true"></span>';
$('.subj').innerHTML = SUBJ.map(s => `<article class="card"><span class="ico">${svg(s.k)}</span><h3>${s.n}</h3><p>${s.d}</p><p class="cnt">Tutoring and study guides</p><ul class="tags">${s.t.map(x => `<li>${x}</li>`).join('')}</ul></article>`).join('');
const tutCard = (t) => `<article class="card"><span class="av">${t.i}</span><h3>${t.n}</h3><p class="meta">${t.m}</p><p>${t.d}</p><p class="lab">Specialties</p><ul class="tags">${t.sp.map(x => `<li>${x}</li>`).join('')}</ul><p class="lab">Typically available</p><ul class="sched">${t.sch.map(x => `<li>${x}</li>`).join('')}</ul><p class="mode">${t.mode}</p></article>`;
let tutFilter = 'All';
function drawTutors() {
  $('#tfil').innerHTML = ['All', ...SUBJ.map(x => x.n)].map(n => `<button type="button" class="${n === tutFilter ? 'on' : ''}" data-f="${n}">${n}</button>`).join('');
  $('.tutors').innerHTML = TUT.filter(t => tutFilter === 'All' || t.s.includes(tutFilter)).map(tutCard).join('');
}
drawTutors();
$('#tfil').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; tutFilter = b.dataset.f; drawTutors(); });
$('.price').innerHTML = PRICE.map(x => `<article class="card${x.hot ? ' hot' : ''}">${x.hot ? '<span class="flag">Most popular</span>' : ''}<h3>${x.n}</h3><p class="amt">${x.p} <small>${x.u}</small></p><ul>${x.f.map(f => `<li>${f}</li>`).join('')}</ul><a class="${x.hot ? 'cta' : 'ghost'} mag" href="#book">${x.b}</a></article>`).join('');
$('.route').innerHTML = ROUTE.map(r => `<li><h3>${r[0]}</h3><p>${r[1]}</p></li>`).join('');
$('#f-subject').innerHTML = SUBJ.map(s => `<option>${s.n}</option>`).join('');
$('#f-grade').innerHTML = GRADES.map((g, i) => `<option${i === 2 ? ' selected' : ''}>${g}</option>`).join('');
$$('.page').forEach(pg => {
  const seal = $('.seal', pg); if (!seal) return;
  const id = pg.dataset.p, name = byId[id].name, pid = 'sp-' + id;
  const ticks = Array.from({length: 72}, (_, k) => { const a = k / 72 * Math.PI * 2, r1 = k % 6 ? 192 : 184; return `<line x1="${200 + Math.cos(a) * r1}" y1="${200 + Math.sin(a) * r1}" x2="${200 + Math.cos(a) * 198}" y2="${200 + Math.sin(a) * 198}"/>`; }).join('');
  seal.innerHTML = `<svg viewBox="0 0 400 400"><defs><path id="${pid}" d="M200,200 m-160,0 a160,160 0 1,1 320,0 a160,160 0 1,1 -320,0"/></defs>` +
    `<g class="spin"><text><textPath href="#${pid}" textLength="1000" lengthAdjust="spacing">StudyPath Guides · ${name} · StudyPath Guides · ${name} ·</textPath></text></g>` +
    `<circle cx="200" cy="200" r="198" fill="none" stroke="var(--line)"/>` +
    `<g stroke="var(--ink)" stroke-width=".8">${ticks}</g><circle cx="200" cy="2" r="5" fill="var(--acc)"/></svg>`;
});
$('#yr').textContent = new Date().getFullYear();
$$('.split').forEach(splitText);

/* ---------- dial ---------- */
const home = $('#home'), wrap = $('.dial-wrap'), ring = $('.ring'), ticks = $('.ticks');
const coreT = $('.core-t'), coreD = $('.core-d'), coreGo = $('.core-go'), idx = $('.idx');
const items = $$('.item').map((el, i) => ({el, i, id: el.dataset.id, right: null}));
const N = items.length, STEP = Math.PI * 2 / N;
const D = {size: 600, R: 240, cx: 0, cy: 0};
let rot = 0, vel = 0, mode = reduce ? 'hold' : 'auto', target = 0, holdUntil = 0, over = 0, active = -1, running = true;

function layoutDial() {
  const W = innerWidth, H = innerHeight, mob = W < 600;
  const size = W >= 1000 ? Math.min(H - 150, W * .6 - 40, 760) : Math.min(W - 32, mob ? 460 : 640);
  D.size = Math.max(280, size);
  D.R = D.size / 2 - (mob ? 14 : 120);
  wrap.style.setProperty('--D', D.size + 'px');
  $('.core').style.width = Math.min(D.R * 1.5, 420) + 'px';
  $('.core').style.top = (D.size / 2 + D.R * .5) + 'px';
  const c = D.size / 2;
  const tk = Array.from({length: 120}, (_, k) => { const a = k / 120 * Math.PI * 2, r1 = D.R - (k % 10 ? 7 : 16); return `<line x1="${c + Math.cos(a) * r1}" y1="${c + Math.sin(a) * r1}" x2="${c + Math.cos(a) * D.R}" y2="${c + Math.sin(a) * D.R}"/>`; }).join('');
  ticks.setAttribute('viewBox', `0 0 ${D.size} ${D.size}`);
  ticks.innerHTML = `<circle cx="${c}" cy="${c}" r="${D.R}" fill="none" stroke="var(--ink)" stroke-width=".9"/>` +
    `<circle cx="${c}" cy="${c}" r="${D.R * .7}" fill="none" stroke="var(--line)"/>` +
    `<g stroke="var(--ink)" stroke-width=".8" opacity=".55">${tk}</g>`;
  idx.style.cssText = `position:absolute;left:${c}px;top:${c - D.R - 30}px;width:1px;height:20px;background:var(--acc)`;
  measure();
}
function measure() { const r = wrap.getBoundingClientRect(); D.cx = r.left + r.width / 2; D.cy = r.top + r.height / 2; }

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

function placeItems() {
  const c = D.size / 2;
  ring.style.transform = `rotate(${rot}rad)`;
  for (const it of items) {
    const a = it.i * STEP + rot - Math.PI / 2;
    const x = c + Math.cos(a) * D.R, y = c + Math.sin(a) * D.R;
    const right = Math.cos(a) >= -0.02;
    if (right !== it.right) { it.right = right; it.el.classList.toggle('r', !right); }
    it.el.style.transform = `translate(${x}px,${y}px) translate(${right ? '-14px' : 'calc(-100% + 14px)'},-50%)`;
  }
  setActive(((Math.round(-rot / STEP) % N) + N) % N);
}

/* drag, wheel, keys */
let drag = null, dragged = false;
const angleAt = (e) => Math.atan2(e.clientY - D.cy, e.clientX - D.cx);
wrap.addEventListener('pointerdown', (e) => {
  measure();
  drag = {a: angleAt(e), r: rot, x: e.clientX, y: e.clientY, t: performance.now(), moved: false, hist: []};
  dragged = false;
});
addEventListener('pointermove', (e) => {
  if (!drag) return;
  if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) { drag.moved = true; mode = 'drag'; wrap.classList.add('drag'); try { wrap.setPointerCapture(e.pointerId); } catch (_) {} }
  if (!drag.moved) return;
  let d = angleAt(e) - drag.a;
  d = Math.atan2(Math.sin(d), Math.cos(d));
  drag.a += d; rot += d;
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

/* ---------- hollow dot field (phyllotaxis) with mouse ripples ---------- */
const sky = $('#sky'), ctx = sky.getContext('2d');
const DOTS = 2400, GA = Math.PI * (3 - Math.sqrt(5));
const mouse = {x: -999, y: -999, sx: -999, sy: -999, lx: -999, ly: -999};
const ripples = [];
let t0 = performance.now(), intro = reduce ? 1 : 0, introRight = 0;
const ALPHA = [.07, .05, .12, .08, .42, .26];
function sizeSky() {
  const dpr = Math.min(2, devicePixelRatio || 1);
  sky.width = innerWidth * dpr; sky.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const ir = $('.intro').getBoundingClientRect(); introRight = innerWidth >= 1000 ? ir.right : 0;
}
function addRipple(x, y, power) { ripples.push({x, y, t: performance.now(), p: power}); if (ripples.length > 7) ripples.shift(); }
function drawSky(now) {
  const W = innerWidth, H = innerHeight;
  ctx.clearRect(0, 0, W, H);
  const cx = D.cx, cy = D.cy, maxR = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.02;
  const c = maxR / Math.sqrt(DOTS), spin = reduce ? 0 : now * 0.00003;
  const shown = Math.floor(DOTS * ease(intro));
  mouse.sx += (mouse.x - mouse.sx) * .2; mouse.sy += (mouse.y - mouse.sy) * .2;
  while (ripples.length && now - ripples[0].t > 1700) ripples.shift();
  const rp = ripples.map(r => ({x: r.x, y: r.y, rr: (now - r.t) / 1000 * 520, fade: 1 - (now - r.t) / 1700, p: r.p}));
  const ax = .2 - tilt.sy * .22, ay = tilt.sx * .28, ca = Math.cos(ax), sa = Math.sin(ax), cb = Math.cos(ay), sb = Math.sin(ay), F = 1600;
  const paths = ALPHA.map(() => new Path2D()), hots = [];
  const R2 = 200, face2 = D.R * .92;
  for (let n = 1; n < shown; n++) {
    const f = n / DOTS, r = c * Math.sqrt(n), a = n * GA + spin;
    const px = Math.cos(a) * r, py = Math.sin(a) * r;
    const x1 = px * cb, z1 = -px * sb, y1 = py * ca - z1 * sa, z2 = py * sa + z1 * ca, k = F / (F + z2);
    if (k <= 0) continue;
    let x = cx + x1 * k + tilt.sx * (3 + 20 * f), y = cy + y1 * k + tilt.sy * (3 + 20 * f);
    if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;
    let s = (.6 + 1.5 * Math.sqrt(f)) * k, hot = 0;
    const dx = x - mouse.sx, dy = y - mouse.sy, d2 = dx * dx + dy * dy;
    if (d2 < R2 * R2) {
      const d = Math.sqrt(d2) || 1; hot = (1 - d / R2) ** 2;
      x += dx / d * hot * 48 - dy / d * hot * 16; y += dy / d * hot * 48 + dx / d * hot * 16;
      s *= 1 + hot * 1.9;
    }
    for (let q = 0; q < rp.length; q++) {
      const r = rp[q], ex = x - r.x, ey = y - r.y, ed = Math.sqrt(ex * ex + ey * ey) || 1, w = Math.abs(ed - r.rr);
      if (w < 50) { const kk = (1 - w / 50) * r.fade * r.p; x += ex / ed * kk * 14; y += ey / ed * kk * 14; s *= 1 + kk * .9; hot = Math.max(hot, kk * .6); }
    }
    const face = Math.hypot(x - cx, y - cy) < face2;
    if (face) hot *= .3;
    if (hot > .06) { hots.push(x, y, s, hot); continue; }
    const bi = (face ? 0 : x < introRight ? 1 : 2) * 2 + (f > .55 ? 0 : 1);
    paths[bi].moveTo(x + s, y); paths[bi].arc(x, y, s, 0, 6.2832);
  }
  paths.forEach((pa, i) => { ctx.fillStyle = `rgba(22,70,120,${ALPHA[i]})`; ctx.fill(pa); });
  for (let i = 0; i < hots.length; i += 4) {
    const x = hots[i], y = hots[i + 1], s = hots[i + 2], h = Math.min(1, hots[i + 3]);
    ctx.beginPath(); ctx.arc(x, y, s, 0, 6.2832);
    ctx.fillStyle = `rgba(58,143,216,${Math.min(.95, .3 + h * .75)})`; ctx.fill();
  }
}


/* ---------- 3D glass dial (modelled in Blender, loaded as dial.glb) ---------- */
const tilt = {x: 0, y: 0, sx: 0, sy: 0};
addEventListener('pointermove', (e) => { tilt.x = e.clientX / innerWidth * 2 - 1; tilt.y = e.clientY / innerHeight * 2 - 1; });
const HAS3D = typeof THREE !== 'undefined' && typeof THREE.GLTFLoader !== 'undefined' && (() => { try { return !!document.createElement('canvas').getContext('webgl'); } catch (_) { return false; } })();
const SPIN = {sign: -1, off: Math.PI / 2};
function skyEnv(r) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#ffffff'); gr.addColorStop(.5, '#bfe6fb'); gr.addColorStop(1, '#6fbfee');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
  g.fillStyle = 'rgba(255,255,255,.95)'; g.fillRect(70, 40, 120, 40); g.fillRect(330, 70, 90, 30);
  const tex = new THREE.CanvasTexture(c); tex.mapping = THREE.EquirectangularReflectionMapping;
  const pm = new THREE.PMREMGenerator(r), env = pm.fromEquirectangular(tex).texture; tex.dispose(); pm.dispose();
  return env;
}
function makeView() {
  const r = new THREE.WebGLRenderer({antialias: true, alpha: true});
  r.setPixelRatio(Math.min(1.5, devicePixelRatio || 1));
  r.outputEncoding = THREE.sRGBEncoding;
  r.domElement.className = 'gl';
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, .1, 60);
  scene.environment = skyEnv(r);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x9fd4f2, .9));
  const key = new THREE.DirectionalLight(0xffffff, .9); key.position.set(-3, 4, 5); scene.add(key);
  const outer = new THREE.Group(), face = new THREE.Group(), spin = new THREE.Group();
  face.rotation.x = Math.PI / 2; outer.add(face); face.add(spin); scene.add(outer);
  return {r, scene, cam, outer, spin, ready: false, lift: 0};
}
function attachModel(v, src) {
  const M = {
    sky: new THREE.MeshPhysicalMaterial({color: 0x74b0e8, roughness: .15, metalness: .1, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: .8}),
    white: new THREE.MeshPhysicalMaterial({color: 0xffffff, roughness: .18, metalness: .05, clearcoat: 1, envMapIntensity: 1}),
    deep: new THREE.MeshPhysicalMaterial({color: 0x1f548f, roughness: .22, metalness: .2, clearcoat: .8, envMapIntensity: .8})
  };
  const m = src.clone(true), gl = [];
  m.traverse(o => { if (o.isMesh) o.material = M[o.material.name] || M.white; if (/^gim/.test(o.name)) gl.push(o); });
  const hold = new THREE.Group(); hold.rotation.x = Math.PI / 2; hold.position.y = .3; hold.scale.setScalar(.86); v.outer.add(hold);
  v.gims = gl.map((o, i) => { const w = new THREE.Group(); hold.add(w); w.add(o); return {w, sp: [.00045, -.0007, .001][i % 3]}; });
  v.spin.add(m); v.ready = true;
}
let dialModel = null; const views = [];
function sizeView(v, el, fill) {
  const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
  v.r.setSize(w, h, false); v.cam.aspect = w / h;
  const hw = fill > 1 ? fill : 1.18 * (h / 2) / (fill * Math.min(w, h) / 2);
  v.cam.position.set(0, 0, hw / Math.tan(14 * Math.PI / 180)); v.cam.lookAt(0, 0, 0); v.cam.updateProjectionMatrix();
}
function pose(v, now, spinAngle, grow, lean) {
  if (!v.ready) return;
  v.outer.rotation.set(lean + tilt.sy * .22, tilt.sx * .3, 0);
  v.spin.rotation.y = spinAngle;
  if (v.gims) v.gims.forEach(g => { g.w.rotation.y = reduce ? 0 : now * g.sp; });
  const s = .6 + .4 * grow; v.outer.scale.set(s, s, s);
  v.r.render(v.scene, v.cam);
}
const home3d = HAS3D ? makeView() : null, page3d = HAS3D ? makeView() : null;
if (home3d) { wrap.prepend(home3d.r.domElement); views.push(home3d, page3d); }
if (HAS3D) new THREE.GLTFLoader().load('assets/dial.glb', (g) => { dialModel = g.scene; views.forEach(v => attachModel(v, dialModel)); wrap.classList.add('has3d'); }, undefined, () => {});
function size3d() {
  if (home3d) sizeView(home3d, wrap, (D.size / 2) / D.R);
  const holder = page3d && page3d.r.domElement.parentElement;
  if (holder) sizeView(page3d, holder, .78);
}

/* ---------- loop ---------- */
let last = performance.now(), slow = 1;
function frame(now) {
  const dt = Math.min(.064, (now - last) / 1000); last = now;
  if (running) {
    if (intro < 1) intro = Math.min(1, (now - t0) / 2400);
    slow += ((over ? .15 : 1) - slow) * Math.min(1, dt * 3);
    if (mode === 'auto') rot -= dt * (Math.PI * 2 / 90) * slow;
    else if (mode === 'free') { rot += vel * dt; vel *= Math.exp(-dt * 3.2); if (Math.abs(vel) < .3) { mode = 'snap'; target = nearest(rot); } }
    else if (mode === 'snap') { rot += (target - rot) * Math.min(1, dt * 7); if (Math.abs(target - rot) < .0008) { rot = target; mode = 'hold'; holdUntil = now + 4500; } }
    else if (mode === 'hold' && !reduce && now > holdUntil && !over) mode = 'auto';
    tilt.sx += (tilt.x - tilt.sx) * Math.min(1, dt * 4); tilt.sy += (tilt.y - tilt.sy) * Math.min(1, dt * 4);
    placeItems();
    if (!reduce) wrap.style.transform = `perspective(1400px) rotateX(${-tilt.sy * 6}deg) rotateY(${tilt.sx * 7}deg)`;
    if (home3d) pose(home3d, now, SPIN.sign * rot + SPIN.off, ease(intro), .1);
    drawSky(now);
  } else if (page3d && page3d.r.domElement.isConnected) {
    tilt.sx += (tilt.x - tilt.sx) * Math.min(1, dt * 4); tilt.sy += (tilt.y - tilt.sy) * Math.min(1, dt * 4);
    pose(page3d, now, now * .0003, 1, .35);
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
  if (Math.hypot(mouse.x - mouse.lx, mouse.y - mouse.ly) > 70) { addRipple(mouse.x, mouse.y, .7); mouse.lx = mouse.x; mouse.ly = mouse.y; }
  if (e.pointerType === 'mouse') cur.classList.add('live');
  const tg = e.target instanceof Element ? e.target : document.body;
  const item = tg.closest('.item'), inDial = tg.closest('.dial-wrap'), link = tg.closest('a,button,label,select,input,textarea');
  const lab = item ? 'Open' : (inDial && !link ? 'Drag' : '');
  cur.classList.toggle('lab', !!lab); curS.textContent = lab;
  cur.classList.toggle('hov', !lab && !!link);
});
document.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
addEventListener('pointerdown', (e) => { if (!current) addRipple(e.clientX, e.clientY, 1.6); });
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
    .map(i => `<line x1="${X(i / plan.w)}" x2="${X(i / plan.w)}" y1="${B + 4}" y2="${B + 10}" stroke="var(--ink)" opacity=".4"/>` + (i === 0 || i === plan.w || (!narrow && i % 2 === 0) ? `<text x="${X(i / plan.w)}" y="${B + 26}" text-anchor="middle">${i === 0 ? 'Today' : 'Wk ' + i}</text>` : '')).join('');
  psvg.innerHTML = `<defs><linearGradient id="pfg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3a8fd8" stop-opacity=".14"/><stop offset="1" stop-color="#3a8fd8" stop-opacity="0"/></linearGradient></defs>` +
    `<line x1="${L}" x2="${R}" y1="${B}" y2="${B}" stroke="var(--line)"/>${tk}` +
    `<path class="area" d="${d} L${X(1)},${B} L${X(0)},${B}Z" fill="url(#pfg)"/>` +
    `<path class="ln" d="${d}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>` +
    `<text class="big" x="${X(1)}" y="${T - 12}" text-anchor="end">${plan.goal.n}</text><g class="ms"></g>`;
  const ln = $('.ln', psvg), len = ln.getTotalLength();
  const atX = (x) => { let lo = 0, hi = len; for (let k = 0; k < 22; k++) { const m = (lo + hi) / 2; if (ln.getPointAtLength(m).x < x) lo = m; else hi = m; } return ln.getPointAtLength(lo); };
  $('.ms', psvg).innerHTML = plan.miles.map((m, i) => {
    const p = atX(X(m.wk / plan.w));
    return `<g style="opacity:0;animation:fadeup .5s var(--ease) ${anim && !reduce ? .5 + i * .22 : 0}s forwards"><circle cx="${p.x}" cy="${p.y}" r="11" fill="var(--bg)" stroke="var(--acc)" stroke-width="1.5"/><circle cx="${p.x}" cy="${p.y}" r="4.5" fill="var(--acc)"/></g>`;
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

/* ---------- mark planner (prediction) ---------- */
const UNITS = {
  'Math': ['Functions', 'Quadratics', 'Trigonometry', 'Exponentials', 'Calculus', 'Data & probability'],
  'Sciences': ['Cells & genetics', 'Chemical reactions', 'Kinematics', 'Electricity', 'Atoms & periodic table'],
  'English': ['Essay writing', 'Poetry', 'Novel study', 'Short stories', 'Media literacy'],
  'French': ['Verb tenses', 'Oral exam', 'Reading', 'Writing'],
  'Coding': ['Loops & logic', 'Functions', 'Data structures', 'Final project'],
  'Test prep': ['EQAO math', 'OSSLT', 'Final exam review', 'SAT math']
};
const TAU = {'Math': 46, 'Sciences': 48, 'English': 56, 'French': 50, 'Coding': 42, 'Test prep': 40};
const prEl = (id) => $('#' + id);
prEl('pr-subj').innerHTML = SUBJ.map(x => `<option>${x.n}</option>`).join('');
prEl('pr-grade').innerHTML = GRADES.map((g, i) => `<option${i === 2 ? ' selected' : ''}>${g}</option>`).join('');
function prUnits() { prEl('pr-unit').innerHTML = UNITS[prEl('pr-subj').value].map((u, i) => `<option value="${i}">${u}</option>`).join(''); }
prUnits();
const MAINT = 3, CEIL = 97;
const markAt = (cur, hrs, wks, tau) => {
  const net = hrs - MAINT;
  return net >= 0 ? cur + (CEIL - cur) * (1 - Math.exp(-net * wks / tau)) : cur - Math.min(cur - 35, -net * wks * .35 * cur / 100);
};
let prAnim = true;
function prCalc(anim) {
  const subj = prEl('pr-subj').value, ui = +prEl('pr-unit').value || 0;
  const num = (id, lo, hi, d) => { let v = parseFloat(prEl(id).value); if (!isFinite(v)) v = d; return Math.min(hi, Math.max(lo, v)); };
  const cur = num('pr-cur', 0, 100, 70), hrs = num('pr-hrs', 0, 40, 3), wk = Math.round(num('pr-wk', 1, 30, 8)), tg = num('pr-tg', 1, 100, 85);
  const tau = TAU[subj] * (1 + ((ui * 7) % 5 - 2) * .05);
  const sc = [{h: hrs, c: '#93a9bd'}, {h: hrs + 2, c: '#6fb0e8'}, {h: hrs + 3.5, c: '#1f5f9e'}];
  const end = sc.map(x => Math.round(Math.max(0, Math.min(100, markAt(cur, x.h, wk, tau)))));
  prEl('pr-a').textContent = end[0] + '%'; prEl('pr-b').textContent = end[1] + '%'; prEl('pr-c').textContent = end[2] + '%';
  let tip;
  if (tg <= cur) tip = `You're already at ${cur}%. About ${MAINT} focused hours a week keeps it there, and the extra time can go to ${UNITS[subj][ui]} practice for a stronger finish.`;
  else {
    const frac = (tg - cur) / (CEIL - cur);
    if (frac >= 1) tip = `${tg}% is above the ceiling this model predicts (${CEIL}%). Try a target a few points lower, or stretch the timeline.`;
    else {
      const need = MAINT + (-tau * Math.log(1 - frac)) / wk, self = Math.max(MAINT, need - 3.5);
      tip = `To reach ${tg}% in ${UNITS[subj][ui]} within ${wk} weeks you'd need about ${need.toFixed(1)} focused study hours a week (you're at ${hrs}). With one tutoring session a week, your own study load drops to about ${self.toFixed(1)} hours.`;
    }
  }
  prEl('pr-tip').textContent = tip;
  // chart
  const svg = prEl('pr-svg'), W = svg.clientWidth || 600, H = 320, L = 40, Rr = W - 16, T = 16, B = H - 34;
  const all = sc.flatMap(x => [markAt(cur, x.h, wk, tau)]).concat([cur, tg]);
  const lo = Math.max(0, Math.floor((Math.min(...all) - 6) / 10) * 10), hi = 100;
  const X = (w) => L + (Rr - L) * w / wk, Y = (m) => B - (B - T) * (m - lo) / (hi - lo);
  let grid = '';
  for (let m = lo; m <= hi; m += 10) grid += `<line x1="${L}" x2="${Rr}" y1="${Y(m)}" y2="${Y(m)}" stroke="rgba(13,31,51,.08)"/><text x="${L - 8}" y="${Y(m) + 4}" text-anchor="end">${m}%</text>`;
  const step = Math.max(1, Math.round(wk / 8));
  for (let w = 0; w <= wk; w += step) grid += `<text x="${X(w)}" y="${H - 10}" text-anchor="middle">${w === 0 ? 'Now' : 'Wk ' + w}</text>`;
  const lines = sc.map((x, i) => {
    const pts = Array.from({length: wk * 2 + 1}, (_, j) => { const w = j / 2; return `${j ? 'L' : 'M'}${X(w).toFixed(1)},${Y(Math.min(100, Math.max(0, markAt(cur, x.h, w, tau)))).toFixed(1)}`; }).join('');
    return `<path class="pl" d="${pts}" fill="none" stroke="${x.c}" stroke-width="${i === 2 ? 4 : 3}" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${X(wk)}" cy="${Y(end[i])}" r="${i === 2 ? 7 : 5}" fill="#fff" stroke="${x.c}" stroke-width="2.5"/>`;
  }).join('');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = grid + `<line x1="${L}" x2="${Rr}" y1="${Y(tg)}" y2="${Y(tg)}" stroke="#0d1f33" stroke-width="1.5" stroke-dasharray="5 6"/><text x="${Rr}" y="${Y(tg) - 8}" text-anchor="end" style="fill:#0d1f33">Target ${tg}%</text>` + lines;
  if (anim && !reduce) $$('.pl', svg).forEach((pa, i) => { const len = pa.getTotalLength(); pa.style.strokeDasharray = len; pa.style.strokeDashoffset = len; requestAnimationFrame(() => requestAnimationFrame(() => { pa.style.transition = `stroke-dashoffset 1.2s var(--ease) ${i * .12}s`; pa.style.strokeDashoffset = 0; })); });
}
prEl('pr-subj').addEventListener('change', () => { prUnits(); prCalc(true); });
$('#pr').addEventListener('input', (e) => { if (e.target.id !== 'pr-subj') prCalc(false); });
$('#pr').addEventListener('change', () => prCalc(false));
$('#pr-book').addEventListener('click', () => { const si = SUBJ.findIndex(x => x.n === prEl('pr-subj').value); if (si >= 0) $('#f-subject').selectedIndex = si; $('#f-grade').selectedIndex = prEl('pr-grade').selectedIndex; $('#f-msg').value = `Mark planner: ${prEl('pr-subj').value}, ${prEl('pr-unit').selectedOptions[0].text}. Now ${prEl('pr-cur').value}%, studying ${prEl('pr-hrs').value} hrs/week, target ${prEl('pr-tg').value}% in ${prEl('pr-wk').value} weeks.`; });
new ResizeObserver(() => { if (current === 'predict') prCalc(false); }).observe(prEl('pr-svg'));

/* ---------- in-person pricing calculator ---------- */
$('#ip-mode').innerHTML = seg('ipm', ['One‑to‑one', 'Small group'], 0);
function ipCalc() {
  const grp = $('input[name=ipm]:checked').value === '1', h = +$('#ip-h').value, n = +$('#ip-sz').value;
  $('#ip-h-o').textContent = h + (h > 1 ? ' hours' : ' hour'); $('#ip-sz-o').textContent = n + ' students';
  $('#ip-sz-w').style.display = grp ? '' : 'none';
  $('#ip-h').style.setProperty('--p', ((h - 1) / 19 * 100) + '%'); $('#ip-sz').style.setProperty('--p', ((n - 2) / 2 * 100) + '%');
  $('#ip-1').classList.toggle('sel', !grp); $('#ip-g').classList.toggle('sel', grp);
  const one = h * 50, per = h * 30;
  $('#ip-out').innerHTML = grp
    ? `${money(per)} <small>per student for ${h} hour${h > 1 ? 's' : ''} in a group of ${n} (${money(per * n)} for the whole group). Saves ${money(one - per)} per student compared with one‑to‑one.</small>`
    : `${money(one)} <small>for ${h} hour${h > 1 ? 's' : ''} one‑to‑one. A group session would be ${money(per)} per student.</small>`;
}
$('.calc').addEventListener('input', ipCalc); ipCalc();

/* ---------- social links (sample) ---------- */
const SOC = [
  ['Instagram', '@studypathguides', 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M17.5 6.5h.01'],
  ['TikTok', '@studypathguides', 'M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5 M14 4c.5 2.5 2 4 5 4'],
  ['YouTube', 'StudyPath Guides', 'M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z M10 9l5 3-5 3z'],
  ['X', '@studypathguides', 'M4 4l16 16 M20 4L4 20'],
  ['Facebook', 'StudyPath Guides', 'M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5'],
  ['Discord', 'Study community', 'M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-4 3v-3H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z M9 12h.01 M15 12h.01'],
  ['LinkedIn', 'StudyPath Guides', 'M5 9v10 M5 5h.01 M10 19V9 M10 13c0-2.5 2-4 4-4s4 1.5 4 4v6'],
  ['Newsletter', 'Weekly study tips', I.contact]
];
$('#soc').innerHTML = SOC.map(x => `<a href="https://example.com/${x[0].toLowerCase()}" target="_blank" rel="noopener nofollow"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${x[2]}"/></svg></span><span><b>${x[0]}</b><small>${x[1]}</small></span></a>`).join('');

/* ---------- routing + circular reveal ---------- */
const pages = $('.pages');
let origin = null, current = '', revealT = 0;
document.addEventListener('click', (e) => {
  const a = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
  if (!a) return;
  if (a.classList.contains('item')) { const r = $('.d', a).getBoundingClientRect(); origin = {x: r.left + r.width / 2, y: r.top + r.height / 2}; }
  else origin = {x: e.clientX || innerWidth / 2, y: e.clientY || innerHeight / 2};
});
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
let prevIdx = 0;
function drawTrail(id) {
  const i = byId[id].i, n = P.length, pv = P[(i - 1 + n) % n], nx = P[(i + 1) % n];
  $('#trail').innerHTML = `<a class="tr-a" href="#${pv.id}" aria-label="Previous stop: ${pv.name}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></a>` +
    `<span class="tr-t"><b>${pad(i + 1)}<i>/${pad(n)}</i></b>${byId[id].name}</span>` +
    `<span class="tr-dots">${P.map((x, k) => `<a class="tr-d${k === i ? ' on' : k < i ? ' past' : ''}" href="#${x.id}" aria-label="${x.name}" title="${x.name}"></a>`).join('')}</span>` +
    `<a class="tr-a" href="#${nx.id}" aria-label="Next stop: ${nx.name}">${ARROW}</a>`;
  $('#next').innerHTML = `<div class="nx-in"><p class="eyebrow"><span class="ey-n">Next stop</span><span class="ey-l"></span>${pad(nx.i + 1)} of ${pad(n)}</p><a class="nx mag" href="#${nx.id}"><span class="nx-t">${nx.name}</span><span class="nx-d">${nx.tip}</span><span class="nx-go">${ARROW}</span></a>` +
    `<div class="chips">${P.filter(x => x.id !== id && x.id !== nx.id).map(x => `<a class="mag" href="#${x.id}">${x.name}</a>`).join('')}</div></div>`;
}
function show(id) {
  $$('.page').forEach(pg => pg.classList.toggle('show', pg.dataset.p === id));
  drawTrail(id);
  pages.scrollTop = 0;
  document.documentElement.classList.remove('at-home');
  document.title = byId[id].name + ' · StudyPath Guides';
  const pg = $('#pg-' + id);
  if (!$('.eyebrow', pg)) { const e = document.createElement('p'); e.className = 'eyebrow'; e.innerHTML = `<span class="ey-n">Stop ${pad(byId[id].i + 1)}</span><span class="ey-l"></span>${byId[id].name}`; $('.ptxt', pg).prepend(e); }
  $$('.split', pg).forEach(reveal);
  if (id === 'method') calc();
  if (id === 'predict') requestAnimationFrame(() => prCalc(true));
  const sealEl = pg && $('.seal', pg);
  if (page3d) { if (sealEl) { sealEl.prepend(page3d.r.domElement); requestAnimationFrame(() => sizeView(page3d, sealEl, .78)); } else page3d.r.domElement.remove(); }
}
function route() {
  const id = decodeURIComponent(location.hash.slice(1));
  clearTimeout(revealT);
  if (byId[id]) {
    if (id === current) return;
    const wasOpen = !!current, dir = byId[id].i >= prevIdx ? 1 : -1; current = id; prevIdx = byId[id].i;
    show(id);
    if (reduce) { pages.hidden = false; running = false; origin = null; return; }
    if (wasOpen) { pages.animate([{opacity: 0, transform: `translateX(${dir * 56}px)`}, {opacity: 1, transform: 'none'}], {duration: 650, easing: 'cubic-bezier(.22,1,.36,1)'}); origin = null; return; }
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

import '@fontsource-variable/newsreader/wght.css';
import '@fontsource-variable/newsreader/wght-italic.css';
import '@fontsource-variable/inter-tight/wght.css';
import '@fontsource/space-mono/400.css';
import '@fontsource/mrs-saint-delafield/400.css';
import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { EMAIL, LINKS, FILMS, PROJECTS, SKILLS, JOURNEY, STATS, CERTS } from './data.js';
import { ring } from './ring.js';
import { balls } from './balls.js';
import { mocks } from './mocks.js';

gsap.registerPlugin(ScrollTrigger);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = document.documentElement.classList.contains('reduced');
const mobile = matchMedia('(max-width:760px)').matches;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const ease = t => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const pad = n => String(n).padStart(2, '0');
const fmt = (v, dec = 0) => v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
const suffix = mobile ? '-m' : '';

/* ---------- static content ---------- */
$$('[data-link]').forEach(a => (a.href = LINKS[a.dataset.link]));
$('#email').textContent = EMAIL;
$('#email').onclick = async () => {
  try { await navigator.clipboard.writeText(EMAIL); $('#toast').textContent = 'Email copied'; }
  catch { $('#toast').textContent = 'Press and hold to copy: ' + EMAIL; }
  $('#toast').classList.add('on'); setTimeout(() => $('#toast').classList.remove('on'), 2200);
};
$('#yr').textContent = new Date().getFullYear();
const tick = () => ($('#clock').textContent = 'My time ' + new Date().toLocaleTimeString('en-GB', { timeZone: 'Africa/Cairo' }) + ' · Cairo');
tick(); setInterval(tick, 1000);

$('#reel').innerHTML = FILMS.map(f => `<figure class="film"><video muted loop playsinline preload="none" poster="./media/${f.id}.webp" data-src="./media/${f.id}${suffix}.mp4" aria-label="${f.title} screen recording" ${still ? 'controls' : ''}></video><canvas width="220" height="62" aria-hidden="true"></canvas>${still ? `<figcaption><p class="mono">${f.kind}</p><h3>${f.title}</h3><p>${f.line}</p></figcaption>` : ''}</figure>`).join('');

$('#projects').innerHTML = PROJECTS.map(p => `<article class="proj">
  <div><p class="mono kind">${p.kind}</p><h3>${p.name}</h3><p class="hook">${p.hook}</p>
    <div class="beats">${['The problem', 'What I built', 'The result'].map((t, i) => `<div class="beat"><p class="mono">${t}</p><p>${p.beats[i]}</p></div>`).join('')}</div>
    <div class="dots"><i></i><i></i><i></i></div><p class="mono stack">${p.stack}</p>
    ${p.repo ? `<a class="gh" href="${p.repo}" target="_blank" rel="noopener">View on GitHub<b>↗</b></a>` : ''}</div>
  <div class="right"><div class="win"><div class="win-bar"><i></i><i></i><i></i><span>${p.url}</span></div><div class="mock">${mocks[p.mock]}</div><p class="note">Illustration, not real data</p></div></div>
</article>`).join('');
$('#tabs').innerHTML = PROJECTS.map((p, i) => `<button><b>${pad(i + 1)}</b> ${p.tab}</button>`).join('');
$('#miles').innerHTML = JOURNEY.map(m => `<article class="mile"><p class="mono">${m.period}</p><h3>${m.title}</h3><p class="place">${m.place}</p><p>${m.line}</p></article>`).join('');
$('#certs').innerHTML = CERTS.map(([n, i], k) => `<li><span class="mono">${pad(k + 1)}</span><div><p>${n}</p><span class="mono">${i}</span></div></li>`).join('');

/* leaves carry a copy of the arch */
$$('.leaf').forEach(l => (l.innerHTML = `<div class="face" aria-hidden="true">${$('#arch').innerHTML}</div><div class="dk"></div>`));

/* dial */
const NS = 'http://www.w3.org/2000/svg', dial = $('#dial');
const ang = y => ((y - 2022) / 4) * 300 - 150; // degrees, 0 = top
const pt = (a, r) => [250 + r * Math.sin(a * Math.PI / 180), 250 - r * Math.cos(a * Math.PI / 180)];
const svg = (tag, attrs, text) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text) e.textContent = text; dial.appendChild(e); return e; };
const arcPath = (a, b, r) => `M${pt(a, r)} A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${pt(b, r)}`;
svg('path', { d: arcPath(-150, 150, 190), fill: 'none', stroke: 'rgba(10,11,15,.2)', 'stroke-width': 14 });
const fill = svg('path', { fill: 'none', stroke: '#fff', 'stroke-width': 14 });
for (let q = 0; q <= 16; q++) {
  const y = 2022 + q / 4, major = q % 4 === 0, [a, b] = [pt(ang(y), 202), pt(ang(y), major ? 222 : 211)];
  svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#0a0b0f', 'stroke-width': major ? 2 : 1 });
  if (major) { const [x, yy] = pt(ang(y), 239); svg('text', { x, y: yy + 4, 'text-anchor': 'middle', 'font-family': 'Space Mono', 'font-size': 13, fill: '#0a0b0f' }, y); }
}
const hand = svg('g', {});
const h = document.createElementNS(NS, 'path'); h.setAttribute('d', 'M246.5 132 L250 56 L253.5 132 Z'); h.setAttribute('fill', '#0a0b0f'); hand.appendChild(h);
const yearText = svg('text', { x: 250, y: 280, 'text-anchor': 'middle', 'font-family': 'Newsreader Variable', 'font-size': 88, fill: '#0a0b0f' }, '2022');

/* ---------- lazy video ---------- */
const load = v => { if (!v.src) v.src = v.dataset.src; };
const play = (v, on) => { if (on) { load(v); if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause(); };

const box = $('#box'), bv = $('video', box);
let current = 0, lenis;
const openFilm = () => { bv.src = `./media/${FILMS[current].id}.mp4`; box.showModal(); lenis?.stop(); bv.play().catch(() => {}); };
$('#wfull').onclick = openFilm;
$('button', box).onclick = () => box.close();
box.onclose = () => { bv.pause(); lenis?.start(); };

const theRing = ring($('#ring'), FILMS.map(f => f.id), { mobile, still });
const pit = balls($('#pit'), SKILLS, still);

/* ---------- static version ---------- */
if (still) {
  $$('.film video').forEach(load);
  $$('.count b').forEach(b => (b.textContent = fmt(+b.dataset.n, +b.dataset.dec || 0) + (b.dataset.suf || '')));
  $$('.scene').forEach(s => s.classList.add('on'));
  $('.ach').innerHTML = STATS.map(s => `<div><b>${fmt(s.n, s.dec)}${s.suf}</b><p>${s.cap}</p><p class="mono">${s.sub}</p></div>`).join('');
  $('#ccn').textContent = `${CERTS.length} / ${CERTS.length}`;
  fill.setAttribute('d', arcPath(-150, 150, 190)); hand.setAttribute('transform', 'rotate(150 250 250)'); yearText.textContent = '2026';
  $$('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const id = a.dataset.go; (id === 'about' ? $('#aboutLayer') : $('#' + id)).scrollIntoView(); }));
} else motion();

function motion() {
  lenis = new Lenis({ lerp: .1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // curved top edge
  $$('.curved').forEach(s => s.insertAdjacentHTML('afterbegin', `<svg class="curve" viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true"><path d="M0 26 C22 -8.6 78 -8.6 100 26 Z" fill="${s.style.getPropertyValue('--c')}"/></svg>`));

  // load
  gsap.from('body', { opacity: 0, duration: .6 });
  gsap.from('.mask>span', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: .12, delay: .25 });
  gsap.from('.hero-left .pill, .quote, .hero-left>.mono', { y: 24, opacity: 0, duration: .9, stagger: .15, delay: .7 });

  /* each section is pinned for `len` screens of story; the next one overlaps its last screen */
  const ids = ['hero', 'door', 'work', 'core', 'skills', 'journey', 'recog', 'contact'];
  const len = { hero: 0, door: 5, work: 4, core: 4.5, skills: 1, journey: 4, recog: 4, contact: 0 };
  const ST = {}, render = {};
  const vh = () => $('#hero .stage').offsetHeight;
  ids.forEach((id, i) => {
    const el = $('#' + id);
    if (i) el.style.marginTop = `-${vh()}px`;
    if (id === 'contact') return;
    ST[id] = ScrollTrigger.create({
      trigger: el, start: 'top top', end: () => '+=' + Math.round((len[id] + 1) * vh()), pin: true, anticipatePin: 1, invalidateOnRefresh: true,
      refreshPriority: 20 - i,
      onUpdate: s => render[id]?.(progress(id, s)), onRefresh: s => render[id]?.(progress(id, s)),
    });
    ST[id].pin.parentNode.style.zIndex = i + 1;
  });
  const last = $('#contact'); last.style.zIndex = ids.length;
  // story progress excludes the final screen, during which the next section rises over this one
  function progress(id, s) { return len[id] ? clamp((s.scroll() - s.start) / (len[id] * vh())) : 0; }

  // the section underneath sinks back
  ids.slice(1).forEach((id, i) => {
    const under = $(`#${ids[i]} .stage`);
    under.insertAdjacentHTML('beforeend', '<div class="shade"></div>');
    if (ids[i] === 'door') return; // the door closes and fades by itself
    gsap.timeline({ scrollTrigger: { trigger: $('#' + id).closest('.pin-spacer') || $('#' + id), start: 'top bottom', end: 'top top', scrub: true, invalidateOnRefresh: true, refreshPriority: -1 } })
      .fromTo(under, { scale: 1 }, { scale: .92, ease: 'none' }, 0)
      .fromTo($('.shade', under), { opacity: 0 }, { opacity: .7, ease: 'none' }, 0);
  });

  /* ----- door ----- */
  const E = { panel: $('#panel'), back: $('#back'), arch: $('#arch'), doors: $('#doors'), l: $('.leaf.l'), r: $('.leaf.r'), about: $('#aboutLayer'), dark: $('.d-dark'), fade: $('#dfade'), hint: $('#hint'), wires: $('#wires') };
  const counts = $$('.count'), door = $('#door .stage');
  let paths = [], geo;
  function measure() {
    const W = door.offsetWidth, H = door.offsetHeight;
    const aw = mobile ? Math.min(W * .74, 300) : Math.min(440, W * .34), ah = mobile ? Math.min(H * .5, 440) : H * .72;
    geo = { W, H, aw, ah, x: (W - aw) / 2, y: (H - ah) / 2 + (mobile ? 6 : 24) };
    Object.assign(E.arch.style, { left: geo.x + 'px', top: geo.y + 'px', width: aw + 'px', height: ah + 'px' });
    [[E.l, geo.x, 0], [E.r, geo.x + aw / 2, -aw / 2]].forEach(([leaf, left, off], i) => {
      Object.assign(leaf.style, { left: left + 'px', top: geo.y + 'px', width: aw / 2 + 'px', height: ah + 'px', borderRadius: i ? `0 ${aw / 2}px 0 0` : `${aw / 2}px 0 0 0` });
      Object.assign($('.face', leaf).style, { left: off + 'px', width: aw + 'px' });
    });
    E.wires.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const box = door.getBoundingClientRect(), s = box.width / W;
    E.wires.innerHTML = counts.map((c, i) => {
      const r = c.getBoundingClientRect(), left = i % 2 === 0, top = i < 2;
      const cx = (r.left - box.left) / s, cy = (r.top - box.top) / s, cw = r.width / s, ch = r.height / s;
      const x1 = mobile ? cx + cw / 2 : left ? cx + cw + 10 : cx - 10, y1 = mobile ? (top ? cy + ch + 4 : cy - 4) : cy + ch / 2;
      const x2 = left ? geo.x + (mobile ? aw * .2 : 0) : geo.x + aw - (mobile ? aw * .2 : 0);
      const y2 = mobile ? (top ? geo.y + aw * .1 : geo.y + ah) : geo.y + ah * (top ? .34 : .76);
      return `<path pathLength="1" d="M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}"/>`;
    }).join('');
    paths = $$('path', E.wires);
  }
  const clip = (t, r, b, l, rad) => `inset(${t}px ${r}px ${b}px ${l}px round ${rad}px ${rad}px 0px 0px)`;
  /* phases of door progress */
  render.door = p => {
    if (!geo) measure();
    const { W, H, aw, ah, x, y } = geo;
    const shrink = ease(seg(p, .02, .17)), count = seg(p, .14, .32), open = ease(seg(p, .38, .53)), walk = ease(seg(p, .48, .63)),
      back = ease(seg(p, .80, .88)), shut = ease(seg(p, .87, .95)), fade = seg(p, .95, 1);
    const rect = t => clip(y * t, (W - x - aw) * t, (H - y - ah) * t, x * t, (aw / 2) * t);
    E.panel.style.clipPath = rect(shrink);
    E.dark.style.opacity = seg(p, .01, .03);
    const opened = p >= .38;
    E.panel.style.visibility = E.arch.style.visibility = opened ? 'hidden' : 'visible';
    E.arch.style.opacity = seg(p, .09, .17);
    E.back.style.opacity = 1 - seg(p, .38, .46);
    const ui = seg(p, .12, .17) * (1 - seg(p, .37, .41));
    counts.forEach((c, i) => {
      c.style.opacity = ui;
      const b = c.firstElementChild;
      b.textContent = fmt(+b.dataset.n * ease(count), +b.dataset.dec || 0) + (b.dataset.suf || '');
      if (paths[i]) { paths[i].style.strokeDasharray = 1; paths[i].style.strokeDashoffset = 1 - ease(count); }
    });
    E.wires.style.opacity = ui;
    E.hint.style.opacity = seg(p, .2, .26) * (1 - seg(p, .37, .4));
    // about, seen through the doorway, then filling the screen
    const inside = walk * (1 - back);
    E.about.style.visibility = opened && p < .995 ? 'visible' : 'hidden';
    E.about.style.clipPath = rect(1 - inside);
    E.about.firstElementChild.style.transform = `scale(${lerp(.86, 1, inside)})`;
    const swing = open * (1 - shut);
    E.doors.style.display = opened && inside < .999 ? 'block' : 'none';
    E.doors.style.transform = `scale(${1 + inside * (Math.max(W / aw, 1.6) - 1)})`;
    E.doors.style.opacity = 1 - seg(inside, .55, 1);
    E.l.style.transform = `rotateY(${-108 * swing}deg)`;
    E.r.style.transform = `rotateY(${108 * swing}deg)`;
    $$('.dk', E.doors).forEach(d => (d.style.opacity = swing * .65));
    E.fade.style.opacity = ease(fade);
    door.parentElement.classList.toggle('gone', p >= 1);
    // once faded, let the studio show through
    door.style.opacity = 1 - seg((ST.door.scroll() - ST.door.start) / vh() - len.door, 0, .55);
  };
  // keep fading and rising in step during the hand-over screen
  ScrollTrigger.create({ trigger: document.body, start: 0, end: 'max', onUpdate: () => ST.door?.isActive && render.door(progress('door', ST.door)) });

  /* ----- work ----- */
  const films = $$('.film');
  let shown = -1, pos = -1;
  function info(i) {
    if (i === shown) return; shown = current = i;
    const f = FILMS[i];
    $('#wcount').textContent = `${pad(i + 1)} / ${pad(FILMS.length)}`;
    $('#wkind').textContent = f.kind; $('#wtitle').textContent = f.title; $('#wline').textContent = f.line;
    gsap.fromTo('#winfo>*', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .45, stagger: .05, overwrite: true });
  }
  render.work = p => {
    const n = films.length, t = p * (n - .4), i = Math.floor(t), f = t - i;
    pos = Math.min(n - 1, i + ease(seg(f, .3, 1))); // rest, then travel
    const rise = 1 - ease(clamp((ST.work.scroll() - ST.work.start + vh() * .5) / (vh() * .5)));
    films.forEach((el, k) => {
      const d = k - pos, a = clamp(d, -1.3, 1.3), w = el.offsetWidth;
      el.style.transform = `translate3d(${d * w * 1.14}px,${k === 0 ? rise * vh() * .25 : 0}px,${-Math.abs(a) * 320}px) rotateY(${a * 46}deg)`;
      el.style.visibility = Math.abs(d) < 1.6 ? 'visible' : 'hidden';
      el.style.opacity = 1 - clamp(Math.abs(d) - .2) * .55;
    });
    info(clamp(Math.round(pos), 0, n - 1));
  };
  films.forEach((el, k) => el.addEventListener('click', () => { current = k; openFilm(); }));
  info(0);

  /* ----- core ----- */
  const projs = $$('.proj'), tabs = $$('#tabs button');
  let key = '';
  render.core = p => {
    const t = Math.min(p * 3, 2.999), i = Math.floor(t), b = Math.min(2, Math.floor((t - i) * 3));
    const on = ST.core.scroll() > ST.core.start - vh() * .45;
    if (key === `${i}${b}${on}`) return; key = `${i}${b}${on}`;
    projs.forEach((el, k) => {
      el.classList.toggle('on', k === i && on); el.classList.toggle('gone', k < i);
      $$('.beat', el).forEach((x, j) => x.classList.toggle('on', j === (k === i ? b : 0)));
      $$('.scene', el).forEach((x, j) => x.classList.toggle('on', on && k === i && j === b));
      $$('.dots i', el).forEach((x, j) => x.classList.toggle('on', k === i && j <= b));
    });
    tabs.forEach((x, k) => x.classList.toggle('on', k === i));
    $('#ccount').textContent = `${pad(i + 1)} / 03`;
  };

  /* ----- journey ----- */
  const miles = $$('.mile');
  render.journey = p => {
    const n = JOURNEY.length, t = p * (n - .5), i = Math.min(n - 1, Math.floor(t)), f = t - i;
    const from = i ? JOURNEY[i - 1].at : 2022, at = lerp(from, JOURNEY[i].at, ease(seg(f, 0, .45))), a = ang(at);
    hand.setAttribute('transform', `rotate(${a} 250 250)`);
    fill.setAttribute('d', a > -149.5 ? arcPath(-150, a, 190) : '');
    yearText.textContent = JOURNEY[i].year; yearText.style.fontSize = JOURNEY[i].year.length > 4 ? '62px' : '';
    miles.forEach((m, k) => m.classList.toggle('on', k === i));
  };

  /* ----- recognition ----- */
  const rows = $$('#certs li'), num = $('#num');
  let stat = -1;
  render.recog = p => {
    const t = Math.min(p * 6.2, 5.999), i = Math.floor(t), f = t - i, s = STATS[i];
    if (i !== stat) {
      stat = i;
      $('#acap').textContent = s.cap; $('#asub').textContent = s.sub; $('#acount').textContent = `${pad(i + 1)} / 06 · Achievements`;
    }
    const k = ease(seg(f, 0, .55));
    num.textContent = fmt(s.n * k, s.dec) + s.suf;
    num.style.transform = `translateY(${(1 - ease(seg(f, 0, .3))) * 100}%)`;
    $('#abar').style.transform = `scaleX(${clamp(p * 6.2 / 6)})`;
    const c = ST.recog.scroll() > ST.recog.start ? Math.min(rows.length, Math.floor(p * 1.12 * rows.length) + 1) : 0;
    rows.forEach((r, j) => { r.classList.toggle('on', j < c); r.classList.toggle('new', j === c - 1); });
    $('#ccn').textContent = `${c} / ${rows.length}`;
  };

  /* ----- menu + tabs ----- */
  const where = {
    hero: () => 0,
    about: () => ST.door.start + .72 * len.door * vh(),
    work: () => ST.work.start + 2,
    core: () => ST.core.start + 2,
    skills: () => ST.skills.start + 2,
    journey: () => ST.journey.start + 2,
    contact: () => ScrollTrigger.maxScroll(window),
  };
  const go = y => lenis.scrollTo(y, { duration: 1.6 });
  $$('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); go(where[a.dataset.go]()); }));
  tabs.forEach((t, k) => (t.onclick = () => go(ST.core.start + ((k + .05) / 3) * len.core * vh())));

  /* ----- only run what is on screen ----- */
  const videos = $$('.film video'), canv = $$('.film canvas');
  gsap.ticker.add(() => {
    const y = scrollY, H = vh();
    theRing.run(y < H * .98 && !document.hidden);
    pit.run(y > ST.skills.start - H * .05 && y < ST.skills.end && !document.hidden);
    const onWork = y > ST.work.start - H && y < ST.work.end && !box.open;
    videos.forEach((v, k) => {
      const near = onWork && Math.abs(k - Math.max(0, pos)) < .9;
      play(v, near);
      if (onWork && Math.abs(k - pos) < 1.5 && v.readyState > 1) {
        const c = canv[k].getContext('2d');
        c.drawImage(v, 0, v.videoHeight * .55, v.videoWidth, v.videoHeight * .45, 0, 0, 220, 62);
      }
    });
  });

  addEventListener('resize', () => { geo = null; });
  ScrollTrigger.addEventListener('refreshInit', () => { geo = null; ids.forEach((id, i) => { if (i) { const el = $('#' + id); (el.closest('.pin-spacer') || el).style.marginTop = el.style.marginTop = `-${vh()}px`; } }); });
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}

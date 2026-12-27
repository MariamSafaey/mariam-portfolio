export function balls(pit, skills, still) {
  const els = skills.map(([name, k]) => {
    const d = document.createElement('div');
    d.className = `ball k${k}`; d.textContent = name; pit.appendChild(d); return d;
  });
  if (still) { els.forEach(e => Object.assign(e.style, { width: '108px', height: '108px', fontSize: '13px' })); return { run() {} }; }
  let W = 0, H = 0, B = [], raf = 0, acc = 0, last = 0, dropped = false, drag = null;
  const ptr = { x: -999, y: -999, vx: 0, vy: 0 };
  const G = 1800, STEP = 1 / 60;

  function size() {
    W = pit.clientWidth; H = pit.clientHeight;
    // weight by the longest word so names fit, then scale to fill about half the area
    const w = skills.map(([n]) => .82 + Math.min(Math.max(...n.split(' ').map(s => s.length)), 13) * .034);
    const k = Math.sqrt((W * H * .5) / (Math.PI * w.reduce((s, v) => s + v * v, 0)));
    B = els.map((el, i) => {
      const r = w[i] * k, o = B[i], word = Math.max(...skills[i][0].split(' ').map(s => s.length));
      el.style.width = el.style.height = r * 2 + 'px'; el.style.top = '0';
      el.style.fontSize = Math.max(7, Math.min(r * .34, (r * 1.75) / (word * .57))) + 'px';
      return { el, r, x: o ? Math.min(o.x, W - r) : r + Math.random() * (W - 2 * r), y: o ? Math.min(o.y, H - r) : -r - Math.random() * H * 1.4, vx: (Math.random() - .5) * 120, vy: 0 };
    });
    paint();
  }
  function step() {
    for (const b of B) {
      if (b === drag) continue;
      b.vy += G * STEP; b.vx *= .995;
      b.x += b.vx * STEP; b.y += b.vy * STEP;
      const dx = b.x - ptr.x, dy = b.y - ptr.y, d = Math.hypot(dx, dy), min = b.r + 34;
      if (d < min && d > 0 && !drag) {
        const push = (min - d);
        b.x += dx / d * push * .5; b.y += dy / d * push * .5;
        b.vx += dx / d * push * 9 + ptr.vx * .06; b.vy += dy / d * push * 9 + ptr.vy * .06;
      }
    }
    for (let it = 0; it < 6; it++) {
      for (let i = 0; i < B.length; i++) {
        const a = B[i];
        for (let j = i + 1; j < B.length; j++) {
          const b = B[j]; let dx = b.x - a.x, dy = b.y - a.y; const min = a.r + b.r, d2 = dx * dx + dy * dy;
          if (d2 >= min * min) continue;
          const d = Math.sqrt(d2) || .01; dx /= d; dy /= d;
          const ma = a === drag ? 0 : b === drag ? 1 : .5, over = min - d;
          a.x -= dx * over * ma; a.y -= dy * over * ma; b.x += dx * over * (1 - ma); b.y += dy * over * (1 - ma);
          const rel = (b.vx - a.vx) * dx + (b.vy - a.vy) * dy;
          if (rel < 0) { const p = rel * 1.2; a.vx += p * dx * ma; a.vy += p * dy * ma; b.vx -= p * dx * (1 - ma); b.vy -= p * dy * (1 - ma); }
        }
        if (a.x < a.r) { a.x = a.r; a.vx = Math.abs(a.vx) * .5; }
        if (a.x > W - a.r) { a.x = W - a.r; a.vx = -Math.abs(a.vx) * .5; }
        if (a.y > H - a.r) { a.y = H - a.r; if (a.vy > 0) a.vy = a.vy > 90 ? -a.vy * .35 : 0; a.vx *= .98; }
      }
    }
    ptr.vx *= .8; ptr.vy *= .8;
  }
  const paint = () => B.forEach(b => (b.el.style.transform = `translate3d(${b.x - b.r}px,${b.y - b.r}px,0)`));
  function loop(t) {
    acc += Math.min(.1, (t - last) / 1000); last = t;
    while (acc >= STEP) { step(); acc -= STEP; }
    paint(); raf = requestAnimationFrame(loop);
  }
  const local = e => { const r = pit.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
  let lt = 0;
  pit.addEventListener('pointermove', e => {
    const [x, y] = local(e), dt = Math.max(.008, (e.timeStamp - lt) / 1000); lt = e.timeStamp;
    const vx = (x - ptr.x) / dt, vy = (y - ptr.y) / dt;
    if (ptr.x > -900) { ptr.vx = vx; ptr.vy = vy; }
    ptr.x = x; ptr.y = y;
    if (drag) { drag.vx = Math.max(-2500, Math.min(2500, ptr.vx)); drag.vy = Math.max(-2500, Math.min(2500, ptr.vy)); drag.x = x; drag.y = y; }
  });
  pit.addEventListener('pointerdown', e => {
    const b = B.find(b => b.el === e.target); if (!b) return;
    drag = b; b.vx = b.vy = 0; [ptr.x, ptr.y] = local(e); b.el.setPointerCapture(e.pointerId);
  });
  const end = () => { drag = null; ptr.x = ptr.y = -999; };
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => pit.addEventListener(n, end));
  addEventListener('resize', () => dropped && size());
  return {
    run(on) {
      if (on && !dropped) { dropped = true; size(); }
      if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
      if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
    },
  };
}

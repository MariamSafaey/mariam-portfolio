import { Scene, PerspectiveCamera, WebGLRenderer, CylinderGeometry, MeshBasicMaterial, Mesh, VideoTexture, TextureLoader, Group, BackSide, SRGBColorSpace, RepeatWrapping } from 'three';

export function ring(canvas, ids, { mobile, still }) {
  let renderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true }); }
  catch { return { run() {} }; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 1.75));
  const scene = new Scene(), group = new Group(), cam = new PerspectiveCamera(58, 1, .1, 100);
  scene.add(group);
  const N = mobile ? 6 : 8, R = 10, arc = (Math.PI * 2 / N) * .84;
  const videos = [];
  for (let i = 0; i < N; i++) {
    const h = R * arc * 320 / 512;
    const geo = new CylinderGeometry(R, R, h, 24, 1, true, i * Math.PI * 2 / N, arc);
    const mat = new MeshBasicMaterial({ side: BackSide, color: 0x8b8f99 });
    const id = ids[i % ids.length];
    const set = t => { t.colorSpace = SRGBColorSpace; t.wrapS = RepeatWrapping; t.repeat.x = -1; t.offset.x = 1; return t; };
    mat.map = set(new TextureLoader().load(`./media/${id}.webp`, () => draw()));
    if (!still) {
      const v = document.createElement('video');
      Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'auto', src: `./media/${id}-ring${mobile ? 'm' : ''}.mp4` });
      v.defaultPlaybackRate = v.playbackRate = 1.35;
      v.addEventListener('playing', () => { mat.map = set(new VideoTexture(v)); mat.needsUpdate = true; }, { once: true });
      if (i >= ids.length) v.addEventListener('loadedmetadata', () => (v.currentTime = v.duration / 2), { once: true });
      videos.push(v);
    }
    group.add(new Mesh(geo, mat));
  }
  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    cam.fov = w < h ? 68 : 52;
    cam.position.set(0, .3, w < h ? R * .75 : R * .55);
    cam.updateProjectionMatrix();
    draw();
  }
  const draw = () => renderer.render(scene, cam);
  addEventListener('resize', size); size();
  let raf = 0, last = 0;
  const loop = t => {
    group.rotation.y += Math.min(t - last, 50) * .00006; last = t;
    draw(); raf = requestAnimationFrame(loop);
  };
  return {
    run(on) {
      if (still) return;
      if (on && !raf) { videos.forEach(v => v.play().catch(() => {})); last = performance.now(); raf = requestAnimationFrame(loop); }
      if (!on && raf) { videos.forEach(v => v.pause()); cancelAnimationFrame(raf); raf = 0; }
    },
  };
}

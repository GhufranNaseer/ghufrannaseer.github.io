/* ==========================================================
   Hero, 3D rotating ring of 13 live Brand, Store, Fitness,
   Clinic & 3D Product UI/UX showcases by Muhammad Ghufran.
   ========================================================== */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js';

const PROJECTS = [
  { name: 'Quellume Nº 7 · WebGL Fragrance', img: '../assets/uiux/quellume.webp', url: '../showcase/quellume/index.html' },
  { name: 'ZERO/KNOT Streetwear Drop UX', img: '../assets/uiux/zeroknot.webp', url: '../showcase/zeroknot/index.html' },
  { name: 'Ivory & Oak · Dental Clinic UX', img: '../assets/uiux/dental.webp', url: '../showcase/dental/index.html' },
  { name: 'Maison Ten · Nail Atelier Booking', img: '../assets/uiux/nails.webp', url: '../showcase/nails/index.html' },
  { name: 'Casa Clara · Instant Quote UX', img: '../assets/uiux/cleaning.webp', url: '../showcase/cleaning/index.html' },
  { name: 'Gold Chair · Grooming & Booking', img: '../assets/uiux/barber.webp', url: '../showcase/barber/index.html' },
  { name: 'Pecan & Pour · Specialty Coffee', img: '../assets/uiux/coffee.webp', url: '../showcase/coffee/index.html' },
  { name: 'Blue Norther · 3D Smart HVAC', img: '../assets/uiux/hvac.webp', url: '../showcase/hvac/index.html' },
  { name: 'KILN Athletic Club · 3D Fitness', img: '../assets/uiux/gym.webp', url: '../showcase/gym/index.html' },
  { name: 'Solenne Skin Atelier · 3D MedSpa', img: '../assets/uiux/medspa.webp', url: '../showcase/medspa/index.html' },
  { name: 'HUSH Bathhouse & Spa', img: '../assets/uiux/spa.webp', url: '../showcase/spa/index.html' },
  { name: 'Kore Glide 1 · 3D Footwear Launch', img: '../assets/uiux/kore.webp', url: '../showcase/kore/index.html' },
  { name: 'Brim Cola · 3D Flavour Experience', img: '../assets/uiux/brim.webp', url: '../showcase/brim/index.html' },
];

const canvas = document.getElementById('ring');
const tip = document.getElementById('ringTip');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) {
  document.documentElement.classList.add('no-webgl');
}

if (renderer) {
  const go = () => run();
  if (document.readyState === 'complete') (window.requestIdleCallback || setTimeout)(go, { timeout: 600 });
  else addEventListener('load', () => (window.requestIdleCallback || setTimeout)(go, { timeout: 600 }), { once: true });
}

function run() {
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x08080b, 14, 30);
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

  const N = PROJECTS.length, R = 6;
  const SLOT = (Math.PI * 2) / N, TL = SLOT * 0.84;
  const H = (R * TL) * (474 / 1024);

  const world = new THREE.Group(); scene.add(world);
  const ring = new THREE.Group(); world.add(ring);

  const loader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const gold = new THREE.Color(0xd4b07a);
  const panels = [];
  const panelGeo = new THREE.CylinderGeometry(R, R, H, 32, 1, true, -TL / 2, TL);
  const frameGeo = new THREE.CylinderGeometry(R - 0.015, R - 0.015, H + 0.07, 32, 1, true, -TL / 2 - 0.006, TL + 0.012);

  PROJECTS.forEach((p, i) => {
    const pivot = new THREE.Group(); pivot.rotation.y = i * SLOT; ring.add(pivot);
    const rawUrl = innerWidth < 760 ? p.img.replace('.webp', '-640.webp') : p.img;
    const texUrl = (location.protocol === 'file:' && window.__STUDIO_TEXTURES && window.__STUDIO_TEXTURES[p.img])
      ? window.__STUDIO_TEXTURES[p.img]
      : rawUrl;
    const tex = loader.load(texUrl);
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
    const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, transparent: true, opacity: 0, fog: true });
    const mesh = new THREE.Mesh(panelGeo, mat);
    const frame = new THREE.Mesh(frameGeo, new THREE.MeshBasicMaterial({ color: gold, side: THREE.DoubleSide, transparent: true, opacity: 0, fog: true }));
    const holder = new THREE.Group(); holder.add(frame); holder.add(mesh); pivot.add(holder);
    mesh.userData = { i };
    panels.push({ p, pivot, holder, mesh, frame, push: 0, lift: 0 });
  });

  const railMat = new THREE.MeshBasicMaterial({ color: 0xd4b07a, transparent: true, opacity: 0.55, fog: true });
  [-1, 1].forEach((s) => {
    const rail = new THREE.Mesh(new THREE.TorusGeometry(R + 0.02, 0.012, 6, 240), railMat);
    rail.rotation.x = Math.PI / 2; rail.position.y = s * (H / 2 + 0.32); ring.add(rail);
  });
  const ticks = new THREE.Group();
  for (let i = 0; i < 120; i++) {
    const t = new THREE.Mesh(new THREE.BoxGeometry(0.012, i % 15 === 0 ? 0.16 : 0.06, 0.012), railMat);
    const a = (i / 120) * Math.PI * 2;
    t.position.set(Math.sin(a) * (R + 0.02), H / 2 + 0.32 + (i % 15 === 0 ? 0.08 : 0.03), Math.cos(a) * (R + 0.02));
    ticks.add(t);
  }
  ring.add(ticks);

  const core = new THREE.Group(); world.add(core);
  const lattice = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.25, 1)),
    new THREE.LineBasicMaterial({ color: 0xe8c992, transparent: true, opacity: 0.45, fog: true })
  );
  core.add(lattice);
  const lattice2 = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.62, 0)),
    new THREE.LineBasicMaterial({ color: 0xf6e2b8, transparent: true, opacity: 0.7, fog: true })
  );
  core.add(lattice2);
  const glowTex = radialTexture([[0, 'rgba(255,226,170,1)'], [0.25, 'rgba(230,190,120,.55)'], [1, 'rgba(212,176,122,0)']]);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.75 }));
  glow.scale.setScalar(4.2); core.add(glow);

  const halo = new THREE.Mesh(
    new THREE.PlaneGeometry(26, 26),
    new THREE.MeshBasicMaterial({ map: radialTexture([[0, 'rgba(212,176,122,.38)'], [0.42, 'rgba(212,176,122,.08)'], [0.46, 'rgba(212,176,122,.22)'], [0.48, 'rgba(212,176,122,.04)'], [1, 'rgba(212,176,122,0)']]), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  halo.rotation.x = -Math.PI / 2; halo.position.y = -H / 2 - 1.3; world.add(halo);

  const small = innerWidth < 700;
  const COUNT = small ? 380 : 900;
  const pos = new Float32Array(COUNT * 3), seed = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) {
    const r = 3 + Math.pow(Math.random(), 0.7) * 13, a = Math.random() * Math.PI * 2;
    pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = (Math.random() - 0.4) * 9; pos[i * 3 + 2] = Math.sin(a) * r;
    seed[i] = Math.random();
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dustMat = new THREE.PointsMaterial({
    size: 0.07, map: radialTexture([[0, 'rgba(255,236,200,1)'], [0.3, 'rgba(240,205,140,.6)'], [1, 'rgba(212,176,122,0)']]),
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85, sizeAttenuation: true, fog: true,
  });
  const dust = new THREE.Points(dustGeo, dustMat); scene.add(dust);

  let mobile = false;
  function layout() {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    mobile = camera.aspect < 0.9;
    if (mobile) {
      camera.fov = 36; camera.position.set(0, 3.6, 23); camera.lookAt(0, 0.4, 0);
      world.position.set(0, 3.95 + Math.min(0, camera.aspect - 0.46) * 4, 0);
    } else {
      camera.fov = 30; camera.position.set(0, 2.8, 18.8); camera.lookAt(0, 0.3, 0);
      world.position.set(0, 2.45 - Math.max(0, 1.6 - camera.aspect) * 0.9, 0);
    }
    camera.updateProjectionMatrix();
  }
  layout();
  addEventListener('resize', layout);

  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(9, 9);
  let rot = -1.0, vel = 0, drag = null, moved = 0, hovered = -1, lastX = 0, px = 0, py = 0, mx = 0, my = 0;
  const auto = reduce ? 0 : 0.075;

  canvas.addEventListener('pointerdown', (e) => {
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; lastX = e.clientX; moved = 0;
  });
  addEventListener('pointermove', (e) => {
    px = e.clientX; py = e.clientY;
    mx = (e.clientX / innerWidth) * 2 - 1; my = (e.clientY / innerHeight) * 2 - 1;
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - lastX; lastX = e.clientX;
    moved += Math.abs(dx);
    if (moved > 6) {
      if (!canvas.classList.contains('is-drag')) { canvas.classList.add('is-drag'); try { canvas.setPointerCapture(e.pointerId); } catch (_) {} }
      const k = mobile ? 0.008 : 0.0045;
      rot += dx * k; vel = dx * k * 60;
    }
  }, { passive: true });

  const end = (e) => {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    const wasClick = moved <= 6 && e && e.type === 'pointerup';
    canvas.classList.remove('is-drag'); drag = null;
    if (wasClick) {
      const r = canvas.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      const i = pick();
      if (i >= 0) window.open(PROJECTS[i].url, '_blank', 'noopener');
    }
  };
  addEventListener('pointerup', end);
  addEventListener('pointercancel', end);
  canvas.addEventListener('pointerleave', () => { ndc.set(9, 9); });

  let lastScroll = scrollY;
  addEventListener('scroll', () => { const d = scrollY - lastScroll; lastScroll = scrollY; if (!reduce) vel += d * 0.012; }, { passive: true });

  const meshes = panels.map((p) => p.mesh);
  const tmp = new THREE.Vector3();
  function pick() {
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(meshes, false);
    for (const h of hits) {
      tmp.copy(h.point); world.worldToLocal(tmp);
      if (tmp.z > -0.5) return h.object.userData.i;
    }
    return -1;
  }

  let onScreen = true;
  new IntersectionObserver((es) => { onScreen = es[0].isIntersecting; if (onScreen) loopStart(); }, { threshold: 0 }).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) loopStart(); });

  const clock = new THREE.Clock();
  const t0 = performance.now();
  let running = false;
  const wp = new THREE.Vector3();
  function loopStart() { if (!running) { running = true; clock.getDelta(); requestAnimationFrame(frame); } }

  function frame() {
    if (!onScreen || document.hidden) { running = false; return; }
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = (performance.now() - t0) / 1000;
    const intro = Math.min(1, t / 2.2), ie = 1 - Math.pow(1 - intro, 3);
    const lvl = window.__audioLevel || 0;

    if (!drag) { vel *= Math.pow(0.04, dt); rot += (vel + auto * (hovered >= 0 ? 0.25 : 1)) * dt; }
    else vel *= 0.9;
    ring.rotation.y = rot + (1 - ie) * -0.9;

    const tx = reduce ? 0.06 : 0.06 + my * 0.05, tz = reduce ? 0 : -mx * 0.035;
    world.rotation.x += (tx - world.rotation.x) * 0.05;
    world.rotation.z += (tz - world.rotation.z) * 0.05;
    const s = (0.86 + 0.14 * ie) * (1 + lvl * 0.035);
    world.scale.setScalar(s);

    const hit = (!drag && ndc.x < 2) ? pick() : -1;
    if (hit !== hovered) {
      hovered = hit;
      canvas.classList.toggle('is-hover', hit >= 0);
      if (hit >= 0) { tip.querySelector('.hero__tip-name').textContent = PROJECTS[hit].name; tip.classList.add('is-on'); }
      else tip.classList.remove('is-on');
    }
    if (hovered >= 0) tip.style.transform = `translate(${px}px, ${py}px) translate(-50%, -150%)`;

    panels.forEach((pn, i) => {
      pn.mesh.getWorldPosition(wp);
      const a = ring.rotation.y + i * SLOT;
      const facing = Math.cos(a);
      const b = THREE.MathUtils.smoothstep(facing, -1, 1);
      const bright = 0.16 + 0.84 * Math.pow(b, 1.4);
      pn.mesh.material.color.setScalar(bright * (1 + lvl * 0.25));
      const stagger = THREE.MathUtils.clamp((t - 0.2 - i * 0.12) / 0.9, 0, 1);
      pn.mesh.material.opacity = stagger;
      pn.frame.material.opacity = stagger * (0.12 + 0.5 * b) * (i === hovered ? 1.6 : 1);
      const target = i === hovered ? 1 : 0;
      pn.push += (target - pn.push) * 0.12;
      pn.holder.position.z = pn.push * 0.55 + Math.sin(t * 1.3 + i) * 0.03 + lvl * 0.25 * (0.5 + 0.5 * Math.sin(i * 1.7 + t * 4));
      pn.holder.position.y = Math.sin(t * 0.9 + i * 0.8) * 0.06 + pn.push * 0.1;
      pn.holder.scale.setScalar(1 + pn.push * 0.04);
    });

    lattice.rotation.y = t * 0.18; lattice.rotation.x = t * 0.11;
    lattice2.rotation.y = -t * 0.3; lattice2.rotation.z = t * 0.2;
    core.scale.setScalar((0.9 + 0.1 * ie) * (1 + lvl * 0.45 + Math.sin(t * 1.6) * 0.02));
    glow.material.opacity = 0.55 + lvl * 0.45;
    railMat.opacity = 0.45 + lvl * 0.4;
    halo.material.opacity = 0.75 + lvl * 0.5;

    const arr = dustGeo.attributes.position.array;
    for (let i = 0; i < COUNT; i++) {
      arr[i * 3 + 1] += dt * (0.08 + seed[i] * 0.18) * (1 + lvl * 3);
      if (arr[i * 3 + 1] > 6) arr[i * 3 + 1] = -4;
    }
    dustGeo.attributes.position.needsUpdate = true;
    dust.rotation.y = t * 0.02;
    dustMat.size = (mobile ? 0.09 : 0.07) * (1 + lvl * 0.8);

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  loopStart();
}

function radialTexture(stops) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  stops.forEach(([o, col]) => gr.addColorStop(o, col));
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

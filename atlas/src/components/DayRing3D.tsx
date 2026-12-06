'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/** Today as a tilted 24-hour ring: each timed item is a glowing arc in its track colour, a dot marks the current time. */
export type RingArc = { key: string; s: number; dur: number; c: string; done: boolean };
const R0 = 5;
const ang = (m: number) => Math.PI / 2 - (m / 1440) * Math.PI * 2;
const basic = (color: THREE.ColorRepresentation, opacity: number, add = false) =>
  new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: !add, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending });

function glowTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d')!, r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
function label(text: string) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 64;
  const g = c.getContext('2d')!; g.fillStyle = 'rgba(200,214,240,.75)'; g.font = '500 34px Inter, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 64, 34);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  s.scale.set(1.3, 0.65, 1);
  return s;
}

export default function DayRing3D({ arcs, onPick }: { arcs: RingArc[]; onPick: (key: string) => void }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const api = useRef<{ set: (a: RingArc[]) => void } | null>(null);
  const pick = useRef(onPick); pick.current = onPick;
  const sig = arcs.map(a => `${a.key}:${a.s}:${a.dur}:${a.c}:${+a.done}`).join(',');

  useEffect(() => {
    const canvas = cv.current!, host = canvas.parentElement!;
    const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    R.setPixelRatio(Math.min(devicePixelRatio, 2));
    const Sc = new THREE.Scene(), Cam = new THREE.PerspectiveCamera(40, 1, 0.1, 200); Cam.position.set(0, -0.6, 18.5);
    const G = new THREE.Group(); Sc.add(G);
    const tex = glowTex();
    G.add(new THREE.Mesh(new THREE.TorusGeometry(R0, 0.05, 8, 240), basic(0x8fb4ff, 0.22)));
    G.add(new THREE.Mesh(new THREE.TorusGeometry(R0 + 1.05, 0.012, 6, 240), basic(0x8fb4ff, 0.14)));
    G.add(new THREE.Mesh(new THREE.TorusGeometry(R0 - 1.05, 0.012, 6, 240), basic(0x8fb4ff, 0.1)));
    for (let h = 0; h < 24; h++) {
      const a = ang(h * 60), big = h % 6 === 0;
      const t = new THREE.Mesh(new THREE.BoxGeometry(big ? 0.42 : 0.22, 0.035, 0.035), basic(0xc7d7ff, big ? 0.6 : 0.28));
      t.position.set(Math.cos(a) * (R0 + 0.62), Math.sin(a) * (R0 + 0.62), 0); t.rotation.z = a; G.add(t);
      if (big) { const l = label(String(h).padStart(2, '0') + ':00'); l.position.set(Math.cos(a) * (R0 + 1.7), Math.sin(a) * (R0 + 1.7), 0); G.add(l); }
    }
    const sp: number[] = [];
    for (let i = 0; i < 500; i++) { const a = Math.random() * 6.283, r = 2.5 + Math.random() * 9; sp.push(Math.cos(a) * r, Math.sin(a) * r, (Math.random() - 0.5) * 3); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
    const dust = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x9db4ff, size: 0.05, transparent: true, opacity: 0.5 })); G.add(dust);

    const arcsG = new THREE.Group(); G.add(arcsG);
    let hits: THREE.Mesh[] = [], hover: THREE.Mesh | null = null;
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 20), basic(0xffffff, 1));
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0x93c5fd, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    const handG = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(R0, 0, 0)]);
    const hand = new THREE.Line(handG, new THREE.LineBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.35 }));
    G.add(hand, dot, halo);

    const clear = () => { arcsG.children.slice().forEach(o => { arcsG.remove(o); o.traverse(x => { if (x instanceof THREE.Mesh) { x.geometry.dispose(); (x.material as THREE.Material).dispose(); } }); }); hits = []; hover = null; };
    api.current = {
      set(list) {
        clear();
        list.forEach((x, i) => {
          const L = (Math.max(x.dur, 12) / 1440) * Math.PI * 2, seg = Math.max(8, Math.ceil(L * 50));
          const m = new THREE.Mesh(new THREE.TorusGeometry(R0, x.done ? 0.13 : 0.22, 14, seg, L), basic(x.c, x.done ? 0.35 : 0.95));
          const glow = new THREE.Mesh(new THREE.TorusGeometry(R0, 0.55, 10, seg, L), basic(x.c, x.done ? 0.05 : 0.16, true));
          m.add(glow); m.rotation.z = ang(x.s + x.dur); m.position.z = (i % 3) * 0.02;
          m.userData = { key: x.key, glow, base: x.done ? 0.05 : 0.16, grow: 0 };
          arcsG.add(m); hits.push(m);
        });
      },
    };

    const rs = () => { const w = host.clientWidth, h = host.clientHeight; R.setSize(w, h, false); Cam.aspect = w / h; Cam.position.z = w / h < 1.1 ? 21 : 17; Cam.updateProjectionMatrix(); };
    const ro = new ResizeObserver(rs); ro.observe(host); rs();
    const ray = new THREE.Raycaster(), mp = new THREE.Vector2();
    let tx = 0, ty = 0, raf = 0;
    const at = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mp.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(mp, Cam); return ray.intersectObjects(hits, false)[0]?.object as THREE.Mesh | undefined; };
    const move = (e: PointerEvent) => { tx = mp.x; ty = mp.y; hover = at(e) || null; tx = mp.x; ty = mp.y; canvas.style.cursor = hover ? 'pointer' : 'grab'; };
    const leave = () => { tx = ty = 0; hover = null; };
    const click = (e: PointerEvent) => { const h = at(e); if (h) pick.current(h.userData.key); };
    canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerleave', leave); canvas.addEventListener('pointerup', click);

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t0 = performance.now();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const t = (performance.now() - t0) / 1000, d = new Date(), m = d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60, a = ang(m);
      const wob = reduce ? 0 : Math.sin(t * 0.5) * 0.05;
      G.rotation.x += (-0.95 + ty * 0.22 + wob - G.rotation.x) * 0.06;
      G.rotation.y += (tx * 0.35 + (reduce ? 0 : Math.cos(t * 0.4) * 0.06) - G.rotation.y) * 0.06;
      dust.rotation.z = reduce ? 0 : t * 0.02;
      dot.position.set(Math.cos(a) * R0, Math.sin(a) * R0, 0.05); halo.position.copy(dot.position);
      halo.scale.setScalar(1.8 + Math.sin(t * 3) * 0.35);
      const p = handG.attributes.position as THREE.BufferAttribute; p.setXYZ(1, dot.position.x, dot.position.y, 0); p.needsUpdate = true;
      hits.forEach(h => { const u = h.userData, g = h === hover ? 1 : 0; u.grow += (g - u.grow) * 0.15; (u.glow.material as THREE.MeshBasicMaterial).opacity = u.base + u.grow * 0.3; });
      R.render(Sc, Cam);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); clear();
      canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerleave', leave); canvas.removeEventListener('pointerup', click);
      Sc.traverse(o => { if (o instanceof THREE.Mesh || o instanceof THREE.Points || o instanceof THREE.Line) { o.geometry.dispose(); const mt = o.material as THREE.Material; mt.dispose(); } if (o instanceof THREE.Sprite) { o.material.map?.dispose(); o.material.dispose(); } });
      tex.dispose(); R.dispose(); api.current = null;
    };
  }, []);

  useEffect(() => { api.current?.set(arcs); }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps
  return <canvas ref={cv} className="t3gl" aria-label="Today as a 24-hour ring" />;
}

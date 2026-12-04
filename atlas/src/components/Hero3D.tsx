'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { TASKS, TR, TrackKey } from '@/lib/data';
import { Progress, overall, pct, val } from '@/lib/logic';

interface Api { paint: (S: Progress) => void; focus: (k: TrackKey | null) => void; pulse: (id: string) => void }

export default function Hero3D({ S, focus, pulse }: { S: Progress; focus: TrackKey | null; pulse: { id: string; n: number } | null }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const api = useRef<Api | null>(null);

  useEffect(() => {
    const canvas = cv.current!, host = canvas.parentElement!;
    const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    R.setPixelRatio(Math.min(devicePixelRatio, 2));
    const Sc = new THREE.Scene(), Cam = new THREE.PerspectiveCamera(50, 1, 0.1, 300); Cam.position.set(0, 4, 24);
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 1), new THREE.MeshBasicMaterial({ color: 0x8fb4ff, wireframe: true, transparent: true, opacity: 0.3 })); Sc.add(core);
    const sp: THREE.Vector3[] = [];
    for (let i = 0; i < 600; i++) { const u = Math.random() * 6.28, z = Math.random() * 2 - 1, r = Math.sqrt(1 - z * z), d = 30 + Math.random() * 40; sp.push(new THREE.Vector3(Math.cos(u) * r * d, z * d, Math.sin(u) * r * d)); }
    Sc.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(sp), new THREE.PointsMaterial({ color: 0x9db4ff, size: 0.12, transparent: true, opacity: 0.45 })));

    const fib = (i: number, n: number, r: number) => { const y = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - y * y), a = i * 2.39996; return new THREE.Vector3(Math.cos(a) * q * r, y * r, Math.sin(a) * q * r); };
    const keys = Object.keys(TR) as TrackKey[];
    const centers = {} as Record<TrackKey, THREE.Vector3>, nodes: Record<string, THREE.Mesh> = {}, scales: Record<string, number> = {};
    const lines: [TrackKey, THREE.LineSegments][] = [];
    keys.forEach((k, i) => {
      const a = (i / keys.length) * Math.PI * 2, c = new THREE.Vector3(Math.cos(a) * 8.5, i % 2 ? 1.6 : -1.2, Math.sin(a) * 8.5); centers[k] = c;
      const A = TASKS.filter(t => t.tr === k), n = A.length, rad = Math.max(1.3, Math.sqrt(n) * 0.42), col = new THREE.Color(TR[k].c), pts: THREE.Vector3[] = [];
      A.forEach((t, j) => { const p = fib(j, n, rad).add(c); pts.push(p); const m = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 12), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.2 })); m.position.copy(p); Sc.add(m); nodes[t.id] = m; scales[t.id] = 0.7; });
      const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts.flatMap((p, j) => (j ? [pts[j - 1], p] : []))), new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.12 })); Sc.add(l); lines.push([k, l]);
      Sc.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), c]), new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.1 })));
    });

    let focusKey: TrackKey | null = null, ang = 0, drag = 0, flash = 0, coreTarget = 1, raf = 0, px: number | null = null;
    let pulses: { r: THREE.Mesh; t: number; id: string }[] = [];
    const look = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);

    const rs = () => { const w = host.clientWidth, h = host.clientHeight; R.setSize(w, h, false); Cam.aspect = w / h; Cam.updateProjectionMatrix(); };
    const ro = new ResizeObserver(rs); ro.observe(host); rs();
    const down = (e: PointerEvent) => { px = e.clientX; canvas.setPointerCapture(e.pointerId); };
    const upE = () => { px = null; };
    const move = (e: PointerEvent) => { if (px !== null) { drag += (e.clientX - px) * 0.006; px = e.clientX; } };
    canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointerup', upE); canvas.addEventListener('pointermove', move);

    api.current = {
      paint(S) {
        const o = overall(S) / 100; (core.material as THREE.MeshBasicMaterial).opacity = 0.25 + o * 0.6; coreTarget = 0.9 + o * 0.8;
        TASKS.forEach(t => { const v = val(S, t), m = nodes[t.id]; (m.material as THREE.MeshBasicMaterial).opacity = v === 2 ? 1 : v === 1 ? 0.65 : 0.18; scales[t.id] = v === 2 ? 1.5 : v === 1 ? 1.1 : 0.7; });
        lines.forEach(([k, l]) => ((l.material as THREE.LineBasicMaterial).opacity = 0.1 + (pct(S, k) / 100) * 0.5));
      },
      focus(k) { focusKey = k; },
      pulse(id) {
        const m = nodes[id]; if (!m) return;
        const r = new THREE.Mesh(new THREE.RingGeometry(0.22, 0.3, 32), new THREE.MeshBasicMaterial({ color: (m.material as THREE.MeshBasicMaterial).color, transparent: true, side: THREE.DoubleSide }));
        r.position.copy(m.position); Sc.add(r); pulses.push({ r, t: 0, id }); flash = 1;
      },
    };

    const loop = () => {
      raf = requestAnimationFrame(loop); ang += 0.0016;
      const A = ang + drag, z = Math.max(1, 1.2 / Cam.aspect); let tp: THREE.Vector3, tl: THREE.Vector3;
      if (focusKey) { const c = centers[focusKey]; tl = c.clone(); tp = c.clone().add(c.clone().setY(0).normalize().multiplyScalar(7 * z)).add(new THREE.Vector3(0, 2.5, 0)); tp.applyAxisAngle(up, Math.sin(ang * 3) * 0.12 + drag * 0.3); }
      else { tl = new THREE.Vector3(0, -1, 0); tp = new THREE.Vector3(Math.sin(A) * 23 * z, 5, Math.cos(A) * 23 * z); }
      Cam.position.lerp(tp, 0.04); look.lerp(tl, 0.05); Cam.lookAt(look);
      core.rotation.y += 0.004; core.rotation.x += 0.002; flash *= 0.94;
      const cs = coreTarget * (1 + flash * 0.5); core.scale.setScalar(core.scale.x + (cs - core.scale.x) * 0.1);
      for (const id in nodes) { const m = nodes[id]; m.scale.setScalar(m.scale.x + (scales[id] - m.scale.x) * 0.12); }
      pulses = pulses.filter(p => {
        p.t += 0.025;
        if (p.t > 1) { Sc.remove(p.r); p.r.geometry.dispose(); (p.r.material as THREE.Material).dispose(); return false; }
        p.r.scale.setScalar(1 + p.t * 9); (p.r.material as THREE.MeshBasicMaterial).opacity = 1 - p.t; p.r.lookAt(Cam.position); nodes[p.id].scale.setScalar(2.4 - p.t); return true;
      });
      R.render(Sc, Cam);
    };
    loop();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointerup', upE); canvas.removeEventListener('pointermove', move); R.dispose(); api.current = null; };
  }, []);

  useEffect(() => { api.current?.paint(S); }, [S]);
  useEffect(() => { api.current?.focus(focus); }, [focus]);
  useEffect(() => { if (pulse) api.current?.pulse(pulse.id); }, [pulse]);
  return <canvas id="gl" ref={cv} aria-label="3D progress core" />;
}

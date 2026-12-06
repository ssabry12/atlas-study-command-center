'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { TASKS, TR, TrackKey } from '@/lib/data';
import { Progress, overall, pct } from '@/lib/logic';

type Props = { S: Progress; selected: TrackKey | null; onSelect: (track: TrackKey) => void };
type Planet = {
  key: TrackKey;
  orbitRadius: number;
  angle: number;
  speed: number;
  pivot: THREE.Group;
  mesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  halo: THREE.Sprite;
  baseRing: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>;
  progressRing: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>;
  label: THREE.Sprite;
  updateLabel: (progress: number) => void;
  color: THREE.Color;
  size: number;
  orbit: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>;
};

function makeLabel(name: string, color: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 112;
  const context = canvas.getContext('2d')!;
  context.textAlign = 'center';
  context.font = '600 30px Inter, system-ui, sans-serif';
  context.fillStyle = 'rgba(255,255,255,.92)';
  context.fillText(name.split(/[·→:]/)[0].trim(), 256, 42);
  context.font = '500 29px Inter, system-ui, sans-serif';
  context.fillStyle = color;
  context.fillText('0%', 256, 86);
  const texture = new THREE.CanvasTexture(canvas);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
  }));
  sprite.scale.set(4.2, 0.92, 1);
  const update = (progress: number) => {
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.textAlign = 'center';
    context.font = '600 30px Inter, system-ui, sans-serif';
    context.fillStyle = 'rgba(255,255,255,.92)';
    context.fillText(name.split(/[·→:]/)[0].trim(), 256, 42);
    context.font = '500 29px Inter, system-ui, sans-serif';
    context.fillStyle = color;
    context.fillText(`${progress}%`, 256, 86);
    texture.needsUpdate = true;
  };
  return {
    sprite,
    update,
  };
}

function makeGlow() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const context = canvas.getContext('2d')!;
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(255,255,255,.85)');
  gradient.addColorStop(0.25, 'rgba(255,255,255,.35)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

export default function TrackOrbit3D({ S, selected, onSelect }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onSelectRef = useRef(onSelect);
  const selectionRef = useRef(selected);
  onSelectRef.current = onSelect;
  selectionRef.current = selected;

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 240);
    camera.position.set(0, 9, 23);
    camera.lookAt(0, 0, 0);
    const system = new THREE.Group();
    scene.add(system);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const glow = makeGlow();
    const tracks = Object.keys(TR) as TrackKey[];

    const stars = Array.from({ length: 420 }, () => {
      const theta = Math.random() * Math.PI * 2;
      const z = Math.random() * 2 - 1;
      const radius = 30 + Math.random() * 45;
      const planar = Math.sqrt(1 - z * z);
      return new THREE.Vector3(Math.cos(theta) * planar * radius, z * radius, Math.sin(theta) * planar * radius);
    });
    const starGeometry = new THREE.BufferGeometry().setFromPoints(stars);
    const starMaterial = new THREE.PointsMaterial({ color: 0x9db4ff, size: 0.11, transparent: true, opacity: 0.45 });
    scene.add(new THREE.Points(starGeometry, starMaterial));

    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0x8fb4ff,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    });
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, 1), coreMaterial);
    system.add(core);
    const coreGlowMaterial = new THREE.SpriteMaterial({
      map: glow,
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const coreGlow = new THREE.Sprite(coreGlowMaterial);
    coreGlow.scale.setScalar(5.8);
    system.add(coreGlow);

    const centerLabel = makeLabel('Overall progress', '#93c5fd');
    centerLabel.sprite.scale.set(3.6, 0.82, 1);
    centerLabel.sprite.position.set(0, -2.05, 0);
    system.add(centerLabel.sprite);

    const planets: Planet[] = tracks.map((key, index) => {
      const color = new THREE.Color(TR[key].c);
      const orbitRadius = 3.55 + index * 1.48;
      const orbit = new THREE.Mesh(
        new THREE.TorusGeometry(orbitRadius, 0.012, 6, 160),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.17 }),
      );
      orbit.rotation.x = Math.PI / 2;
      system.add(orbit);

      const pivot = new THREE.Group();
      system.add(pivot);
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(1, 32, 24),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.7 }),
      );
      pivot.add(mesh);
      const shell = new THREE.Mesh(
        new THREE.SphereGeometry(1.025, 20, 16),
        new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.1 }),
      );
      mesh.add(shell);
      const haloMaterial = new THREE.SpriteMaterial({
        map: glow,
        color,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const halo = new THREE.Sprite(haloMaterial);
      pivot.add(halo);
      const baseRing = new THREE.Mesh(
        new THREE.TorusGeometry(1, 0.035, 6, 72),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.13 }),
      );
      pivot.add(baseRing);
      const progressRing = new THREE.Mesh(
        new THREE.TorusGeometry(1, 0.065, 7, 96, 0.01),
        new THREE.MeshBasicMaterial({ color }),
      );
      pivot.add(progressRing);
      const label = makeLabel(TR[key].n, TR[key].c);
      pivot.add(label.sprite);
      mesh.userData.track = key;
      return {
        key,
        orbitRadius,
        angle: (index / tracks.length) * Math.PI * 2 + index * 0.35,
        speed: 0.05 / Math.sqrt(orbitRadius),
        pivot,
        mesh,
        halo,
        baseRing,
        progressRing,
        label: label.sprite,
        updateLabel: label.update,
        color,
        size: 0.62,
        orbit,
      };
    });
    const setProgress = (progress: Progress) => {
      const total = overall(progress);
      coreMaterial.opacity = 0.3 + (total / 100) * 0.55;
      centerLabel.update(total);
      planets.forEach(planet => {
        const value = pct(progress, planet.key);
        const taskCount = TASKS.filter(task => task.tr === planet.key).length;
        planet.size = Math.min(0.94, 0.38 + Math.sqrt(taskCount) * 0.075);
        planet.mesh.material.opacity = 0.45 + (value / 100) * 0.55;
        (planet.halo.material as THREE.SpriteMaterial).opacity = 0.32 + (value / 100) * 0.62;
        planet.pivot.remove(planet.progressRing);
        planet.progressRing.geometry.dispose();
        planet.progressRing = new THREE.Mesh(
          new THREE.TorusGeometry(1, 0.065, 7, 96, Math.max(0.01, (value / 100) * Math.PI * 2)),
          new THREE.MeshBasicMaterial({ color: planet.color }),
        );
        planet.pivot.add(planet.progressRing);
        planet.updateLabel(value);
      });
    };
    setProgress(S);
    const onProgress = (event: Event) => setProgress((event as CustomEvent<Progress>).detail);
    canvas.addEventListener('track-orbit-progress', onProgress);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let dragX: number | null = null;
    let dragDistance = 0;
    let rotation = 0;
    let rotationSpeed = 0;
    let hovered: TrackKey | null = null;
    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.set(0, 9, width < 600 ? 31 : 23);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    const hit = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const found = raycaster.intersectObjects(planets.map(planet => planet.mesh), false)[0];
      return (found?.object.userData.track as TrackKey | undefined) ?? null;
    };
    const onPointerDown = (event: PointerEvent) => {
      dragX = event.clientX;
      dragDistance = 0;
      canvas.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (dragX !== null) {
        const delta = event.clientX - dragX;
        dragDistance += Math.abs(delta);
        rotation += delta * 0.004;
        rotationSpeed = delta * 0.004;
        dragX = event.clientX;
      }
      hovered = hit(event);
      canvas.style.cursor = hovered ? 'pointer' : dragX !== null ? 'grabbing' : 'grab';
    };
    const onPointerUp = (event: PointerEvent) => {
      const track = hit(event);
      if (dragDistance < 6 && track) onSelectRef.current(track);
      dragX = null;
    };
    const onPointerCancel = () => {
      dragX = null;
      hovered = null;
    };
    const onPointerLeave = () => { if (dragX === null) hovered = null; };
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerCancel);
    canvas.addEventListener('pointerleave', onPointerLeave);

    let animationFrame = 0;
    let last = performance.now();
    const animate = (time: number) => {
      const delta = Math.min(0.05, (time - last) / 1000);
      last = time;
      if (dragX === null) {
        rotationSpeed *= 0.95;
        rotation += rotationSpeed + (reducedMotion ? 0 : delta * 0.025);
      }
      system.rotation.y = rotation;
      core.rotation.y += reducedMotion ? 0 : delta * 0.28;
      core.rotation.x += reducedMotion ? 0 : delta * 0.1;
      planets.forEach(planet => {
        if (!reducedMotion) planet.angle += delta * planet.speed * (hovered === planet.key ? 0.15 : 1);
        planet.pivot.position.set(
          Math.cos(planet.angle) * planet.orbitRadius,
          0,
          Math.sin(planet.angle) * planet.orbitRadius,
        );
        const focused = selectionRef.current === planet.key;
        const targetScale = focused ? 1.32 : hovered === planet.key ? 1.18 : selectionRef.current ? 0.86 : 1;
        planet.mesh.scale.setScalar(planet.size * targetScale);
        planet.mesh.rotation.y += delta * 0.4;
        planet.halo.scale.setScalar(planet.size * targetScale * 5);
        planet.baseRing.scale.setScalar(planet.size * targetScale * 1.5);
        planet.progressRing.scale.setScalar(planet.size * targetScale * 1.5);
        planet.baseRing.quaternion.copy(camera.quaternion);
        planet.progressRing.quaternion.copy(camera.quaternion);
        planet.progressRing.rotateZ(Math.PI / 2);
        planet.label.position.set(0, planet.size * targetScale * 1.7 + 0.72, 0);
        (planet.label.material as THREE.SpriteMaterial).opacity =
          selectionRef.current && !focused && hovered !== planet.key ? 0.35 : 1;
        planet.orbit.material.opacity = focused || hovered === planet.key ? 0.48 : 0.16;
      });
      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(animate);
    };
    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerCancel);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('track-orbit-progress', onProgress);
      scene.traverse(object => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach(material => material.dispose());
        } else if (object instanceof THREE.Sprite) {
          const texture = object.material.map;
          texture?.dispose();
          object.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const event = new CustomEvent<Progress>('track-orbit-progress', { detail: S });
    canvas.dispatchEvent(event);
  }, [S]);

  return (
    <div className="track-orbit-wrap">
      <canvas ref={canvasRef} className="track-orbit" aria-label="Interactive 3D orbit of your study tracks" />
      <div className="track-orbit-caption">
        <span className="track-orbit-live"><i /> LIVE PROGRESS</span>
        <span>Drag to rotate · Select a planet to explore</span>
      </div>
    </div>
  );
}

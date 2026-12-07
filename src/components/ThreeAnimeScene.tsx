"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface ThreeAnimeSceneProps {
  primaryColor: string;
  secondaryColor: string;
  currentScreen: number;
}

/** Generate a soft radial glow texture on an offscreen canvas for crisp 3D particles. */
function createGlowSpriteTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.28, "rgba(255, 255, 255, 0.78)");
  grad.addColorStop(0.65, "rgba(255, 255, 255, 0.18)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function ThreeAnimeScene({
  primaryColor,
  secondaryColor,
  currentScreen,
}: ThreeAnimeSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef(currentScreen);
  const boostRef = useRef(1);

  useEffect(() => {
    screenRef.current = currentScreen;
    boostRef.current = 1.9; // Temporary speed & energy pulse on screen transitions
  }, [currentScreen]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      54,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.25, 8.2);

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      // Gracefully fall back to 2D CSS background when WebGL is unavailable
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const primary = new THREE.Color(primaryColor || "#38bdf8");
    const secondary = new THREE.Color(secondaryColor || "#8b5cf6");
    const gold = new THREE.Color("#facc15");

    // 1. Cyber Portal Rings (background centerpiece)
    const portalGroup = new THREE.Group();
    portalGroup.position.set(0, 0.4, -2.5);
    scene.add(portalGroup);

    const outerRingGeo = new THREE.TorusGeometry(2.85, 0.025, 12, 84);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: primary,
      transparent: true,
      opacity: 0.42,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = Math.PI * 0.18;
    portalGroup.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(2.15, 0.02, 10, 72);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: secondary,
      transparent: true,
      opacity: 0.48,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.x = -Math.PI * 0.24;
    portalGroup.add(innerRing);

    const hexRingGeo = new THREE.RingGeometry(3.25, 3.3, 6);
    const hexRingMat = new THREE.MeshBasicMaterial({
      color: primary,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.18,
    });
    const hexRing = new THREE.Mesh(hexRingGeo, hexRingMat);
    portalGroup.add(hexRing);

    // 2. Floating 3D Anime Spirit Crystals
    const crystalGeo = new THREE.OctahedronGeometry(0.24, 0);
    const crystalWireGeo = new THREE.EdgesGeometry(crystalGeo);
    const crystals: {
      group: THREE.Group;
      basePos: THREE.Vector3;
      speed: number;
      phase: number;
    }[] = [];

    const crystalConfigs = [
      { x: -2.4, y: 2.3, z: -0.6, color: primary, scale: 1.0, speed: 0.9, phase: 0.2 },
      { x: 2.3, y: 2.0, z: -1.1, color: secondary, scale: 1.15, speed: 1.1, phase: 1.4 },
      { x: -2.5, y: -1.5, z: -0.8, color: secondary, scale: 0.9, speed: 1.0, phase: 2.6 },
      { x: 2.4, y: -1.8, z: -0.5, color: primary, scale: 0.95, speed: 0.85, phase: 3.8 },
      { x: 0.0, y: 3.1, z: -1.8, color: gold, scale: 0.75, speed: 1.25, phase: 4.9 },
      { x: -1.3, y: 0.4, z: -2.2, color: primary, scale: 0.7, speed: 1.15, phase: 5.5 },
    ];

    const crystalMaterials: THREE.Material[] = [];

    for (const cfg of crystalConfigs) {
      const grp = new THREE.Group();
      const fillMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.18,
      });
      const wireMat = new THREE.LineBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.72,
      });
      crystalMaterials.push(fillMat, wireMat);

      grp.add(new THREE.Mesh(crystalGeo, fillMat));
      grp.add(new THREE.LineSegments(crystalWireGeo, wireMat));
      grp.scale.setScalar(cfg.scale);
      grp.position.set(cfg.x, cfg.y, cfg.z);
      scene.add(grp);

      crystals.push({
        group: grp,
        basePos: new THREE.Vector3(cfg.x, cfg.y, cfg.z),
        speed: cfg.speed,
        phase: cfg.phase,
      });
    }

    // 3. Receding 3D Cyber Grid Floor
    const grid = new THREE.GridHelper(24, 24, primary, secondary);
    grid.position.set(0, -3.55, -2.5);
    const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    for (const m of gridMats) {
      m.transparent = true;
      m.opacity = 0.2;
    }
    scene.add(grid);

    // 4. Rising Neon Starfield / Embers
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1.5;
      speeds[i] = 0.35 + Math.random() * 0.85;

      const pick = i % 5 === 0 ? gold : i % 2 === 0 ? primary : secondary;
      colors[i * 3] = pick.r;
      colors[i * 3 + 1] = pick.g;
      colors[i * 3 + 2] = pick.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const glowTexture = createGlowSpriteTexture();
    const particlesMat = new THREE.PointsMaterial({
      size: 0.22,
      map: glowTexture ?? undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Pointer / touch parallax target
    const targetParallax = { x: 0, y: 0 };
    const updateParallax = (clientX: number, clientY: number) => {
      const nx = (clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      targetParallax.x = THREE.MathUtils.clamp(nx, -1, 1) * 0.55;
      targetParallax.y = THREE.MathUtils.clamp(-ny, -1, 1) * 0.35;
    };

    const onPointerMove = (e: PointerEvent) => updateParallax(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        updateParallax(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container || !renderer) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let lastTime = performance.now();
    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = now * 0.001;

      // Decay transition boost smoothly back to 1
      boostRef.current += (1 - boostRef.current) * Math.min(dt * 3.5, 1);
      const energy = boostRef.current;

      // Subtle idle camera sway + pointer/touch parallax
      const idleX = Math.sin(elapsed * 0.45) * 0.16;
      const idleY = Math.cos(elapsed * 0.35) * 0.1 + 0.25;
      camera.position.x += (targetParallax.x + idleX - camera.position.x) * 0.05;
      camera.position.y += (targetParallax.y + idleY - camera.position.y) * 0.05;
      camera.lookAt(0, 0.15, -1.5);

      // Animate portal rings
      const screenAngleOffset = screenRef.current * 0.35;
      outerRing.rotation.z += dt * 0.28 * energy;
      outerRing.rotation.y = Math.sin(elapsed * 0.4 + screenAngleOffset) * 0.32;
      innerRing.rotation.z -= dt * 0.42 * energy;
      innerRing.rotation.y = Math.cos(elapsed * 0.45 + screenAngleOffset) * 0.35;
      hexRing.rotation.z += dt * 0.14 * energy;

      const pulseScale = 1 + Math.sin(elapsed * 1.4) * 0.03 + (energy - 1) * 0.08;
      portalGroup.scale.setScalar(pulseScale);

      // Animate floating 3D spirit crystals
      for (const c of crystals) {
        c.group.rotation.x += dt * 0.65 * c.speed * energy;
        c.group.rotation.y += dt * 0.85 * c.speed * energy;
        c.group.position.y = c.basePos.y + Math.sin(elapsed * c.speed + c.phase) * 0.25;
      }

      // Scroll cyber grid gently toward viewer
      grid.position.z = -2.5 + ((elapsed * 0.45 * energy) % 1);

      // Float particles upward like anime spirit embers
      const posAttr = particlesGeo.getAttribute("position") as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        arr[i * 3 + 1] += dt * speeds[i] * 0.55 * energy;
        arr[i * 3] += Math.sin(elapsed * 0.8 + i) * dt * 0.08;
        if (arr[i * 3 + 1] > 6) {
          arr[i * 3 + 1] = -6;
          arr[i * 3] = (Math.random() - 0.5) * 10;
        }
      }
      posAttr.needsUpdate = true;

      renderer?.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);

      outerRingGeo.dispose();
      outerRingMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      hexRingGeo.dispose();
      hexRingMat.dispose();
      crystalGeo.dispose();
      crystalWireGeo.dispose();
      for (const m of crystalMaterials) m.dispose();
      grid.geometry.dispose();
      for (const m of gridMats) m.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      glowTexture?.dispose();

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, [primaryColor, secondaryColor]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}

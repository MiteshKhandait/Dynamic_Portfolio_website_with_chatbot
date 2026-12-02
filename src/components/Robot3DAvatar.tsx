'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useTheme } from '@/context/ThemeContext';

interface Robot3DAvatarProps {
  onClick?: () => void;
  className?: string;
}

const ROBOT_THEME_PALETTES = {
  dark: {
    body: 0xf4f7fc,
    accent: 0xd0dae8,
    neck: 0xb6c1d2,
    torsoTint: 0xf5f8fd,
  },
  light: {
    body: 0xf9a1b0,
    accent: 0xe37d8f,
    neck: 0xc26979,
    torsoTint: 0xf9a1b0,
  },
} as const;

/**
 * Generates a subtle radial navy-obsidian vignette texture for the front visor glass
 */
function createVisorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(256, 240, 24, 256, 256, 270);
  grad.addColorStop(0, '#0a2538');
  grad.addColorStop(0.55, '#051524');
  grad.addColorStop(1, '#020912');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle top-left curved highlight crescent matching illustration
  const sheen = ctx.createLinearGradient(70, 35, 220, 170);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.10)');
  sheen.addColorStop(0.6, 'rgba(255, 255, 255, 0.02)');
  sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sheen;
  ctx.beginPath();
  ctx.ellipse(160, 100, 115, 42, -0.35, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Generates high-res diffuse & bump textures for the hovering torso's mid-body panel seam.
 * Uses LatheGeometry UV convention with phiStart = -Math.PI so u = 0.50 is dead-center front (+Z).
 */
function createTorsoTextures(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const width = 2048;
  const height = 1024;

  const diffuseCanvas = document.createElement('canvas');
  diffuseCanvas.width = width;
  diffuseCanvas.height = height;
  const dCtx = diffuseCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext('2d')!;

  // Neutral sculpted shading gradient vertically so material color tint preserves exact palette hue
  const baseGrad = dCtx.createLinearGradient(0, 0, 0, height);
  baseGrad.addColorStop(0, '#ffffff');
  baseGrad.addColorStop(0.52, '#f6f7fa');
  baseGrad.addColorStop(1, '#dce0e8');
  dCtx.fillStyle = baseGrad;
  dCtx.fillRect(0, 0, width, height);

  bCtx.fillStyle = '#ffffff';
  bCtx.fillRect(0, 0, width, height);

  // Seam path: wraps around middle chest with clean rectangular dip in front (u = 0.50)
  const seamY = Math.round(height * 0.53);
  const dipY = Math.round(height * 0.595);
  const halfInner = 115;
  const halfOuter = 135;
  const center = width * 0.5;

  const drawSeamPath = (ctx: CanvasRenderingContext2D, stroke: string, lineWidth: number) => {
    ctx.beginPath();
    ctx.moveTo(0, seamY);
    ctx.lineTo(center - halfOuter, seamY);
    ctx.lineTo(center - halfInner, dipY);
    ctx.lineTo(center + halfInner, dipY);
    ctx.lineTo(center + halfOuter, seamY);
    ctx.lineTo(width, seamY);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
  };

  // Crisp recessed panel seam + deeper bump indentation
  drawSeamPath(dCtx, '#9da4b2', 11);
  drawSeamPath(bCtx, '#303030', 14);

  const map = new THREE.CanvasTexture(diffuseCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 8;

  return { map, bumpMap };
}

/**
 * Generates soft radial cyan glow sprite texture for the glowing eyes & mouth aura
 */
function createCyanGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 125);
  grad.addColorStop(0, 'rgba(92, 246, 255, 0.72)');
  grad.addColorStop(0.4, 'rgba(34, 211, 238, 0.28)');
  grad.addColorStop(1, 'rgba(34, 211, 238, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Creates a happy cyan arch eye shape matching the smiling half-moon eyes (◠)
 */
function createHappyEyeGeometry(): THREE.ShapeGeometry {
  const shape = new THREE.Shape();
  // Smooth arch dome with gentle upward crescent bottom
  shape.moveTo(-0.125, -0.025);
  shape.bezierCurveTo(-0.125, 0.085, -0.055, 0.13, 0, 0.13);
  shape.bezierCurveTo(0.055, 0.13, 0.125, 0.085, 0.125, -0.025);
  shape.bezierCurveTo(0.125, -0.055, 0.095, -0.058, 0.075, -0.042);
  shape.bezierCurveTo(0.03, -0.012, -0.03, -0.012, -0.075, -0.042);
  shape.bezierCurveTo(-0.095, -0.058, -0.125, -0.055, -0.125, -0.025);

  return new THREE.ShapeGeometry(shape, 28);
}

/**
 * Creates a cute happy cyan D-smile shape (◡)
 */
function createSmileGeometry(): THREE.ShapeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.095, 0.022);
  shape.quadraticCurveTo(0, 0.03, 0.095, 0.022);
  shape.bezierCurveTo(0.105, 0.02, 0.108, 0.002, 0.098, -0.018);
  shape.bezierCurveTo(0.072, -0.082, -0.072, -0.082, -0.098, -0.018);
  shape.bezierCurveTo(-0.108, 0.002, -0.105, 0.02, -0.095, 0.022);

  return new THREE.ShapeGeometry(shape, 24);
}

export default function Robot3DAvatar({ onClick, className = '' }: Robot3DAvatarProps) {
  const { theme } = useTheme();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const isHoveredRef = useRef(false);
  const themeRef = useRef(theme);
  const materialsRef = useRef<{
    body: THREE.MeshPhysicalMaterial;
    accent: THREE.MeshPhysicalMaterial;
    neck: THREE.MeshPhysicalMaterial;
    torso: THREE.MeshPhysicalMaterial;
  } | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    const mats = materialsRef.current;
    if (!mats) return;
    const palette = ROBOT_THEME_PALETTES[theme];
    mats.body.color.setHex(palette.body);
    mats.accent.color.setHex(palette.accent);
    mats.neck.color.setHex(palette.neck);
    mats.torso.color.setHex(palette.torsoTint);
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 168;
    const height = container.clientHeight || 200;

    // Renderer with transparent background and crisp MSAA + high-DPI scaling
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Soft studio HDR-like environment reflections for Pixar-grade smooth ceramic lighting
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Camera framed tightly around full floating robot
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 50);
    camera.position.set(0, -0.05, 5.55);

    // Three-point studio lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(-3.4, 4.6, 5.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xcfe4ff, 0.50);
    fillLight.position.set(3.5, 0.5, 2.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x88f3ff, 0.65);
    rimLight.position.set(0, 3.0, -4.5);
    scene.add(rimLight);

    // --- MATERIALS ---
    const initialPalette = ROBOT_THEME_PALETTES[themeRef.current];

    const ceramicWhiteMat = new THREE.MeshPhysicalMaterial({
      color: initialPalette.body,
      roughness: 0.28,
      metalness: 0.04,
      clearcoat: 0.72,
      clearcoatRoughness: 0.16,
      envMapIntensity: 0.58,
    });

    const accentSilverMat = new THREE.MeshPhysicalMaterial({
      color: initialPalette.accent,
      roughness: 0.35,
      metalness: 0.12,
      clearcoat: 0.45,
      clearcoatRoughness: 0.22,
      envMapIntensity: 0.55,
    });

    const neckMat = new THREE.MeshPhysicalMaterial({
      color: initialPalette.neck,
      roughness: 0.38,
      metalness: 0.18,
      clearcoat: 0.35,
    });

    const visorTex = createVisorTexture();
    const visorMat = new THREE.MeshPhysicalMaterial({
      map: visorTex,
      color: 0xffffff,
      roughness: 0.10,
      metalness: 0.08,
      clearcoat: 0.35,
      clearcoatRoughness: 0.10,
      envMapIntensity: 0.22,
    });

    const cyanFaceMat = new THREE.MeshStandardMaterial({
      color: 0x52f4ff,
      emissive: 0x1ee3ff,
      emissiveIntensity: 1.55,
      roughness: 0.15,
      metalness: 0.0,
    });

    const torsoTex = createTorsoTextures();
    const torsoMat = new THREE.MeshPhysicalMaterial({
      map: torsoTex.map,
      bumpMap: torsoTex.bumpMap,
      bumpScale: 0.018,
      color: initialPalette.torsoTint,
      roughness: 0.27,
      metalness: 0.04,
      clearcoat: 0.72,
      clearcoatRoughness: 0.16,
      envMapIntensity: 0.58,
    });

    materialsRef.current = {
      body: ceramicWhiteMat,
      accent: accentSilverMat,
      neck: neckMat,
      torso: torsoMat,
    };

    const glowTex = createCyanGlowTexture();
    const glowSpriteMat = new THREE.SpriteMaterial({
      map: glowTex,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    // --- ROBOT RIG ---
    const robotRoot = new THREE.Group();
    scene.add(robotRoot);

    const bodyFloatGroup = new THREE.Group();
    robotRoot.add(bodyFloatGroup);

    // 1. Torso: Smooth inverted-egg profile (legless hovering body)
    const torsoCurve = new THREE.SplineCurve([
      new THREE.Vector2(0.0, -0.58),
      new THREE.Vector2(0.19, -0.55),
      new THREE.Vector2(0.38, -0.43),
      new THREE.Vector2(0.54, -0.18),
      new THREE.Vector2(0.61, 0.12),
      new THREE.Vector2(0.57, 0.36),
      new THREE.Vector2(0.41, 0.49),
      new THREE.Vector2(0.22, 0.53),
      new THREE.Vector2(0.0, 0.54),
    ]);
    const torsoPoints = torsoCurve.getPoints(36);
    const torsoGeo = new THREE.LatheGeometry(torsoPoints, 56, -Math.PI, Math.PI * 2);
    const torsoMesh = new THREE.Mesh(torsoGeo, torsoMat);
    torsoMesh.position.set(0, -0.56, 0);
    bodyFloatGroup.add(torsoMesh);

    // 2. Neck Collar
    const neckGeo = new THREE.CylinderGeometry(0.25, 0.28, 0.26, 36);
    const neckMesh = new THREE.Mesh(neckGeo, neckMat);
    neckMesh.position.set(0, 0.03, 0);
    bodyFloatGroup.add(neckMesh);

    // 3. Arms: Smooth tapered pill capsules angled outward
    const armCurve = new THREE.SplineCurve([
      new THREE.Vector2(0.0, -0.42),
      new THREE.Vector2(0.11, -0.40),
      new THREE.Vector2(0.16, -0.26),
      new THREE.Vector2(0.155, -0.02),
      new THREE.Vector2(0.135, 0.22),
      new THREE.Vector2(0.105, 0.36),
      new THREE.Vector2(0.0, 0.41),
    ]);
    const armPoints = armCurve.getPoints(28);
    const armGeo = new THREE.LatheGeometry(armPoints, 40, -Math.PI, Math.PI * 2);

    const leftArmGroup = new THREE.Group();
    leftArmGroup.position.set(-0.72, -0.45, 0.04);
    leftArmGroup.rotation.z = -0.30;
    const leftArmMesh = new THREE.Mesh(armGeo, ceramicWhiteMat);
    leftArmGroup.add(leftArmMesh);
    bodyFloatGroup.add(leftArmGroup);

    const rightArmGroup = new THREE.Group();
    rightArmGroup.position.set(0.72, -0.45, 0.04);
    rightArmGroup.rotation.z = 0.30;
    const rightArmMesh = new THREE.Mesh(armGeo, ceramicWhiteMat);
    rightArmGroup.add(rightArmMesh);
    bodyFloatGroup.add(rightArmGroup);

    // 4. Head Group (cursor tracks independently with neck pivot)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.62, 0.02);
    bodyFloatGroup.add(headGroup);

    // Outer white squircle helmet
    const helmetGeo = new RoundedBoxGeometry(1.58, 1.06, 0.96, 14, 0.36);
    const helmetMesh = new THREE.Mesh(helmetGeo, ceramicWhiteMat);
    headGroup.add(helmetMesh);

    // Top antenna cap bump
    const topCapGeo = new RoundedBoxGeometry(0.56, 0.22, 0.40, 10, 0.10);
    const topCapMesh = new THREE.Mesh(topCapGeo, accentSilverMat);
    topCapMesh.position.set(0, 0.54, -0.02);
    headGroup.add(topCapMesh);

    // Side ear cushions
    const earGeo = new RoundedBoxGeometry(0.24, 0.46, 0.36, 10, 0.11);
    const leftEarMesh = new THREE.Mesh(earGeo, accentSilverMat);
    leftEarMesh.position.set(-0.79, -0.01, -0.02);
    headGroup.add(leftEarMesh);

    const rightEarMesh = new THREE.Mesh(earGeo, accentSilverMat);
    rightEarMesh.position.set(0.79, -0.01, -0.02);
    headGroup.add(rightEarMesh);

    // Front recessed glossy dark visor (embeds cleanly into rounded helmet front)
    const visorGeo = new RoundedBoxGeometry(1.24, 0.80, 0.88, 14, 0.24);
    const visorMesh = new THREE.Mesh(visorGeo, visorMat);
    visorMesh.position.set(0, -0.01, 0.075);
    headGroup.add(visorMesh);

    // Glowing Cyan Facial Features (flush on front of visor at z = 0.525)
    const faceZ = 0.524;
    const eyeGeo = createHappyEyeGeometry();
    const smileGeo = createSmileGeometry();

    const leftEyeGroup = new THREE.Group();
    leftEyeGroup.position.set(-0.26, 0.05, faceZ);
    const leftEyeMesh = new THREE.Mesh(eyeGeo, cyanFaceMat);
    leftEyeGroup.add(leftEyeMesh);
    const leftEyeGlow = new THREE.Sprite(glowSpriteMat);
    leftEyeGlow.scale.set(0.46, 0.40, 1);
    leftEyeGlow.position.set(0, 0.02, -0.005);
    leftEyeGroup.add(leftEyeGlow);
    headGroup.add(leftEyeGroup);

    const rightEyeGroup = new THREE.Group();
    rightEyeGroup.position.set(0.26, 0.05, faceZ);
    const rightEyeMesh = new THREE.Mesh(eyeGeo, cyanFaceMat);
    rightEyeGroup.add(rightEyeMesh);
    const rightEyeGlow = new THREE.Sprite(glowSpriteMat);
    rightEyeGlow.scale.set(0.46, 0.40, 1);
    rightEyeGlow.position.set(0, 0.02, -0.005);
    rightEyeGroup.add(rightEyeGlow);
    headGroup.add(rightEyeGroup);

    const smileMesh = new THREE.Mesh(smileGeo, cyanFaceMat);
    smileMesh.position.set(0, -0.145, faceZ);
    headGroup.add(smileMesh);
    const smileGlow = new THREE.Sprite(glowSpriteMat);
    smileGlow.scale.set(0.38, 0.28, 1);
    smileGlow.position.set(0, -0.16, faceZ - 0.005);
    headGroup.add(smileGlow);

    // Initial slight welcoming front-facing turn
    robotRoot.rotation.y = -0.05;

    // --- GLOBAL CURSOR TRACKING ---
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.42;

      // Normalized relative offset clamped smoothly so head doesn't twist too far
      const dx = THREE.MathUtils.clamp((e.clientX - cx) / 520, -1, 1);
      const dy = THREE.MathUtils.clamp((e.clientY - cy) / 520, -1, 1);
      pointerTargetRef.current = { x: dx, y: dy };
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Handle Resize
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 168;
      const h = container.clientHeight || 200;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // --- ANIMATION LOOP ---
    let animId = 0;
    const startTime = performance.now();
    let lastTime = startTime;
    let nextBlinkTime = 2.8;
    let isBlinking = false;
    let blinkProgress = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      // Smooth levitation bob
      const hoverBoost = isHoveredRef.current ? 0.08 : 0;
      const bob = Math.sin(elapsed * 2.2) * 0.075 + hoverBoost;
      bodyFloatGroup.position.y = bob;

      // Subtle breathing tilt on arms + cheerful wave when hovered
      const waveOffset = isHoveredRef.current ? Math.sin(elapsed * 7.5) * 0.14 : 0;
      leftArmGroup.rotation.z = -0.30 - Math.sin(elapsed * 2.2 - 0.4) * 0.04;
      leftArmGroup.position.y = -0.45 + Math.sin(elapsed * 2.2 - 0.5) * 0.025;
      rightArmGroup.rotation.z = 0.30 + Math.sin(elapsed * 2.2 - 0.4) * 0.04 + waveOffset;
      rightArmGroup.position.y = -0.45 + Math.sin(elapsed * 2.2 - 0.5) * 0.025 + (isHoveredRef.current ? 0.05 : 0);

      // Head & body smooth cursor follow
      const targetHeadRotY = pointerTargetRef.current.x * 0.34 - 0.03;
      const targetHeadRotX = pointerTargetRef.current.y * 0.18 + Math.sin(elapsed * 1.5) * 0.025;
      headGroup.rotation.y += (targetHeadRotY - headGroup.rotation.y) * 0.08;
      headGroup.rotation.x += (targetHeadRotX - headGroup.rotation.x) * 0.08;

      const targetRootRotY = pointerTargetRef.current.x * 0.10 - 0.04;
      robotRoot.rotation.y += (targetRootRotY - robotRoot.rotation.y) * 0.05;

      // Emissive intensity boost on hover
      const targetEmissive = isHoveredRef.current ? 1.95 : 1.45;
      cyanFaceMat.emissiveIntensity += (targetEmissive - cyanFaceMat.emissiveIntensity) * 0.12;

      // Periodic natural eye blink
      if (!isBlinking && elapsed >= nextBlinkTime) {
        isBlinking = true;
        blinkProgress = 0;
      }
      if (isBlinking) {
        blinkProgress += dt * 7.5;
        // Squash Y -> 0.12 at midpoint (PI/2) and back to 1
        const squash = Math.max(0.12, Math.abs(Math.cos(blinkProgress * Math.PI * 0.5)));
        leftEyeGroup.scale.y = squash;
        rightEyeGroup.scale.y = squash;
        if (blinkProgress >= 2.0) {
          leftEyeGroup.scale.y = 1;
          rightEyeGroup.scale.y = 1;
          isBlinking = false;
          nextBlinkTime = elapsed + 3.0 + Math.random() * 2.5;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      // Dispose Three.js resources cleanly
      torsoGeo.dispose();
      neckGeo.dispose();
      armGeo.dispose();
      helmetGeo.dispose();
      topCapGeo.dispose();
      earGeo.dispose();
      visorGeo.dispose();
      eyeGeo.dispose();
      smileGeo.dispose();

      ceramicWhiteMat.dispose();
      accentSilverMat.dispose();
      neckMat.dispose();
      visorMat.dispose();
      cyanFaceMat.dispose();
      torsoMat.dispose();
      glowSpriteMat.dispose();

      visorTex.dispose();
      torsoTex.map.dispose();
      torsoTex.bumpMap.dispose();
      glowTex.dispose();
      envTarget.dispose();

      materialsRef.current = null;
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      onClick={onClick}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
      aria-label="Open Mitesh's AI Assistant"
      className={`cursor-pointer select-none ${className}`}
    />
  );
}

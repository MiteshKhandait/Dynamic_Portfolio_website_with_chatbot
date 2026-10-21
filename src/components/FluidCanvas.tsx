'use client';

import React, { useEffect, useRef } from 'react';
import { useTheme } from '@/context/ThemeContext';

interface TrailPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
  width: number;
  waveOffset: number;
}

export default function FluidCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Pointer state with smooth spring interpolation
    let mouse = { x: width / 2, y: height / 2 };
    let smooth = { x: width / 2, y: height / 2 };
    let prevMouse = { x: width / 2, y: height / 2 };
    let isMoving = false;
    let stopTimeout: NodeJS.Timeout;
    let glowIntensity = 0;

    // Trail points - capped to ~1.5 inches (120-160px max length)
    const points: TrailPoint[] = [];
    const maxTrailPoints = 18;
    const maxPixelDistance = 150; // Strictly restricts length to 1.5 inches (~144px at 96 DPI)

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      isMoving = true;
      glowIntensity = Math.min(glowIntensity + 0.15, 0.95);

      clearTimeout(stopTimeout);
      stopTimeout = setTimeout(() => {
        isMoving = false;
      }, 90);

      const dist = Math.hypot(mouse.x - prevMouse.x, mouse.y - prevMouse.y);
      if (dist < 2) return;

      const steps = Math.min(Math.max(Math.floor(dist / 16), 1), 3);

      for (let i = 0; i < steps; i++) {
        const t = (i + 1) / steps;
        const px = prevMouse.x + (mouse.x - prevMouse.x) * t;
        const py = prevMouse.y + (mouse.y - prevMouse.y) * t;
        const vx = (mouse.x - prevMouse.x) * 0.06;
        const vy = (mouse.y - prevMouse.y) * 0.06;

        points.unshift({
          x: px,
          y: py,
          vx: vx + (Math.random() - 0.5) * 0.5,
          vy: vy + (Math.random() - 0.5) * 0.5,
          age: 0,
          maxAge: 18 + Math.random() * 6,
          width: Math.min(Math.max(dist * 0.38, 10), 22),
          waveOffset: Math.random() * Math.PI * 2,
        });

        if (points.length > maxTrailPoints) {
          points.pop();
        }
      }

      prevMouse.x = mouse.x;
      prevMouse.y = mouse.y;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationId: number;
    let time = 0;

    const render = () => {
      time++;
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer interpolation
      smooth.x += (mouse.x - smooth.x) * 0.15;
      smooth.y += (mouse.y - smooth.y) * 0.15;

      // Glow decay when stationary
      if (!isMoving) {
        glowIntensity = Math.max(glowIntensity - 0.02, 0.08);
      }

      // ==========================================
      // 1. SUBTLE BACKGROUND RADIAL GLOW
      // ==========================================
      if (glowIntensity > 0.01) {
        const glowRadius = theme === 'dark' ? 360 : 300;
        const radialGlow = ctx.createRadialGradient(
          smooth.x,
          smooth.y,
          0,
          smooth.x,
          smooth.y,
          glowRadius
        );

        if (theme === 'dark') {
          radialGlow.addColorStop(0, `rgba(82, 183, 136, ${0.14 * glowIntensity})`); // Forest Green
          radialGlow.addColorStop(0.4, `rgba(217, 136, 108, ${0.08 * glowIntensity})`); // Muted Clay
          radialGlow.addColorStop(0.75, `rgba(45, 106, 79, ${0.03 * glowIntensity})`);
          radialGlow.addColorStop(1, 'rgba(24, 18, 14, 0)');
        } else {
          radialGlow.addColorStop(0, `rgba(27, 67, 50, ${0.09 * glowIntensity})`); // Deep Forest Green
          radialGlow.addColorStop(0.4, `rgba(191, 106, 75, ${0.06 * glowIntensity})`); // Muted Clay
          radialGlow.addColorStop(0.75, `rgba(104, 83, 70, ${0.02 * glowIntensity})`);
          radialGlow.addColorStop(1, 'rgba(251, 249, 246, 0)');
        }

        ctx.fillStyle = radialGlow;
        ctx.fillRect(0, 0, width, height);
      }

      // ==========================================
      // 2. SHORT (1-2 INCH) FLUID RIBBON TRAIL
      // ==========================================
      // Update points with thermal drift & age
      const ageSpeed = isMoving ? 1 : 2.2;
      for (let i = points.length - 1; i >= 0; i--) {
        const p = points[i];
        p.age += ageSpeed;

        const curl = Math.sin(time * 0.06 + p.waveOffset) * 0.4;
        p.x += p.vx * 0.35 + curl;
        p.y += p.vy * 0.35 - 0.2; // Gentle smoke drift
        p.vx *= 0.92;
        p.vy *= 0.92;

        if (p.age >= p.maxAge) {
          points.splice(i, 1);
        }
      }

      // STRICT 1-2 INCH ENFORCEMENT:
      // Truncate trail as soon as cumulative distance exceeds maxPixelDistance (~150px)
      if (points.length > 1) {
        let cumulativeDist = 0;
        let cutIndex = points.length;
        for (let i = 0; i < points.length - 1; i++) {
          cumulativeDist += Math.hypot(points[i + 1].x - points[i].x, points[i + 1].y - points[i].y);
          if (cumulativeDist > maxPixelDistance) {
            cutIndex = i + 1;
            break;
          }
        }
        if (cutIndex < points.length) {
          points.splice(cutIndex);
        }
      }

      if (points.length >= 3) {
        // Pass A: Broad atmospheric soft glow wisp
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        for (let i = 0; i < points.length - 1; i++) {
          const p1 = points[i];
          const p2 = points[i + 1];
          const progress = Math.max(1 - p1.age / p1.maxAge, 0);
          const alpha = Math.pow(progress, 1.8) * 0.25;

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.lineWidth = p1.width * 1.5 * progress;

          if (theme === 'dark') {
            ctx.strokeStyle = `rgba(82, 183, 136, ${alpha})`;
          } else {
            ctx.strokeStyle = `rgba(27, 67, 50, ${alpha * 0.75})`;
          }
          ctx.stroke();
        }
        ctx.restore();

        // Pass B: Fluid colorful energy ribbon (Forest Green -> Muted Clay -> Warm White)
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        for (let i = 0; i < points.length - 1; i++) {
          const p1 = points[i];
          const p2 = points[i + 1];
          const progress = Math.max(1 - p1.age / p1.maxAge, 0);
          const alpha = Math.pow(progress, 1.6) * 0.55;

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          const midX = (p1.x + p2.x) / 2;
          const midY = (p1.y + p2.y) / 2;
          ctx.quadraticCurveTo(p1.x, p1.y, midX, midY);

          ctx.lineWidth = Math.max(p1.width * Math.pow(progress, 1.2), 1.2);

          // Dynamic multi-stop gradient along short ribbon
          const trailGrad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
          if (theme === 'dark') {
            trailGrad.addColorStop(0, `rgba(82, 183, 136, ${alpha})`); // luminous forest green
            trailGrad.addColorStop(0.55, `rgba(217, 136, 108, ${alpha * 0.95})`); // muted clay
            trailGrad.addColorStop(1, `rgba(253, 251, 247, ${alpha * 0.6})`); // warm white
          } else {
            trailGrad.addColorStop(0, `rgba(27, 67, 50, ${alpha * 0.8})`); // deep forest green
            trailGrad.addColorStop(0.55, `rgba(191, 106, 75, ${alpha * 0.75})`); // muted clay
            trailGrad.addColorStop(1, `rgba(34, 21, 12, ${alpha * 0.45})`); // dark roasted brown
          }

          ctx.strokeStyle = trailGrad;
          ctx.stroke();
        }
        ctx.restore();

        // Pass C: Delicate Core Filament (Smoothly tapered, strictly within 1-2 inches)
        ctx.save();
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);

        for (let i = 1; i < points.length - 1; i++) {
          const xc = (points[i].x + points[i + 1].x) / 2;
          const yc = (points[i].y + points[i + 1].y) / 2;
          ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
        }

        const coreProgress = Math.max(1 - points[0].age / points[0].maxAge, 0);
        ctx.lineWidth = Math.max(coreProgress * 1.8, 0.5);
        ctx.strokeStyle =
          theme === 'dark'
            ? `rgba(255, 255, 255, ${coreProgress * 0.75})`
            : `rgba(27, 67, 50, ${coreProgress * 0.6})`;
        ctx.stroke();
        ctx.restore();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
      clearTimeout(stopTimeout);
    };
  }, [theme]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}

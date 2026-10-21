'use client';

import React, { useEffect, useRef } from 'react';
import { useTheme } from '@/context/ThemeContext';

export default function WireframeGlobe({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = 700);
    let height = (canvas.height = 700);

    // 3D Wireframe sphere parameters
    const radius = 260;
    const latLines = 14;
    const lonLines = 18;
    let rotX = 0.35;
    let rotY = 0;
    let targetRotY = 0;
    let targetRotX = 0.35;

    // Mouse parallax
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = (e.clientX - centerX) / (rect.width / 2);
      const dy = (e.clientY - centerY) / (rect.height / 2);
      targetRotY += dx * 0.0005;
      targetRotX = 0.35 + dy * 0.2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationId: number;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      rotY += 0.003 + (targetRotY - rotY) * 0.05;
      rotX += (targetRotX - rotX) * 0.05;

      const cx = width / 2;
      const cy = height / 2;

      // Color scheme based on theme (Forest Green coordinates & Muted Clay nodes)
      const strokeColor =
        theme === 'dark'
          ? 'rgba(82, 183, 136, 0.22)'
          : 'rgba(27, 67, 50, 0.18)';
      const nodeColor =
        theme === 'dark'
          ? 'rgba(217, 136, 108, 0.65)'
          : 'rgba(191, 106, 75, 0.55)';

      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1;

      // 3D projection math
      function project(x: number, y: number, z: number) {
        // Rotate Y
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const x1 = x * cosY - z * sinY;
        const z1 = z * cosY + x * sinY;

        // Rotate X
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        const y2 = y * cosX - z1 * sinX;
        const z2 = z1 * cosX + y * sinX;

        // Perspective scale
        const fov = 600;
        const scale = fov / (fov + z2);
        return {
          px: cx + x1 * scale,
          py: cy + y2 * scale,
          scale,
          z: z2,
        };
      }

      // Draw Longitude Rings
      for (let i = 0; i < lonLines; i++) {
        const phi = (i * Math.PI * 2) / lonLines;
        ctx.beginPath();
        let first = true;
        for (let j = 0; j <= 60; j++) {
          const theta = (j * Math.PI * 2) / 60;
          const x = radius * Math.sin(theta) * Math.cos(phi);
          const y = radius * Math.cos(theta);
          const z = radius * Math.sin(theta) * Math.sin(phi);
          const p = project(x, y, z);

          if (first) {
            ctx.moveTo(p.px, p.py);
            first = false;
          } else {
            ctx.lineTo(p.px, p.py);
          }
        }
        ctx.stroke();
      }

      // Draw Latitude Rings
      for (let i = 1; i < latLines; i++) {
        const theta = (i * Math.PI) / latLines;
        const r = radius * Math.sin(theta);
        const y = radius * Math.cos(theta);

        ctx.beginPath();
        let first = true;
        for (let j = 0; j <= 60; j++) {
          const phi = (j * Math.PI * 2) / 60;
          const x = r * Math.cos(phi);
          const z = r * Math.sin(phi);
          const p = project(x, y, z);

          if (first) {
            ctx.moveTo(p.px, p.py);
            first = false;
          } else {
            ctx.lineTo(p.px, p.py);
          }
        }
        ctx.stroke();
      }

      // Draw glowing orbit vertices / neural nodes
      for (let i = 0; i < 30; i++) {
        const theta = (i * 1.618 * Math.PI * 2) % Math.PI;
        const phi = (i * 2.718 * Math.PI * 2) % (Math.PI * 2);
        const x = radius * Math.sin(theta) * Math.cos(phi);
        const y = radius * Math.cos(theta);
        const z = radius * Math.sin(theta) * Math.sin(phi);
        const p = project(x, y, z);

        if (p.z > -100) {
          ctx.beginPath();
          ctx.arc(p.px, p.py, Math.max(1, 3 * p.scale), 0, Math.PI * 2);
          ctx.fillStyle = nodeColor;
          ctx.fill();
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, [theme]);

  return (
    <div className={`relative flex items-center justify-center pointer-events-none select-none ${className}`}>
      {/* Central Ambient Glow */}
      <div className="absolute w-[450px] h-[450px] rounded-full bg-gradient-to-r from-purple-600/20 via-fuchsia-500/15 to-cyan-500/20 blur-3xl" />
      <canvas ref={canvasRef} className="w-[600px] h-[600px] max-w-full opacity-70 dark:opacity-80" />
    </div>
  );
}

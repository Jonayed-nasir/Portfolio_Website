import { useEffect, useRef } from 'react';

interface Node3D {
  x: number;
  y: number;
  z: number;
  color: string;
  size: number;
  phase: number;
}

const NODE_COLORS = [
  '#E11D24',
  '#FF4D54',
  '#EA4B71',
  '#0F9B8E',
  '#2DD4BF',
  '#38BDF8',
  '#818CF8',
  '#F59E0B',
  '#FFFFFF',
];

/**
 * Zero-dependency 3D-projected glowing constellation sphere rendered on HTML5 Canvas.
 * Rotates continuously at 60fps and tilts toward the visitor's pointer.
 */
export function ConstellationSphere({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = 46;
    const nodes: Node3D[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      nodes.push({
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
        color: NODE_COLORS[i % NODE_COLORS.length],
        size: i % 5 === 0 ? 4.2 : i % 3 === 0 ? 3.2 : 2.3,
        phase: i * 0.55,
      });
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rotY = 0;
    let rotX = 0.22;
    let targetRotX = 0.22;
    let pointerOffsetY = 0;
    let rafId = 0;
    let time = 0;
    let inView = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      if (width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const sphereRadius = Math.min(width, height) * 0.39;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Subtle core atmospheric glow
      const halo = ctx.createRadialGradient(cx, cy, sphereRadius * 0.1, cx, cy, sphereRadius * 1.25);
      halo.addColorStop(0, 'rgba(225, 29, 36, 0.16)');
      halo.addColorStop(0.55, 'rgba(15, 155, 142, 0.08)');
      halo.addColorStop(1, 'rgba(10, 13, 18, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      const projected = nodes.map((n) => {
        // Rotate around Y then X
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.z * cosY + n.x * sinY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.y * sinX;

        const perspective = 2.6 / (2.6 - z2);
        return {
          sx: cx + x1 * sphereRadius * perspective,
          sy: cy + y2 * sphereRadius * perspective,
          z: z2,
          scale: perspective,
          color: n.color,
          size: n.size,
          phase: n.phase,
        };
      });

      // Connecting luminous filaments between close points
      ctx.lineWidth = 0.85;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const distSq = dx * dx + dy * dy;
          const maxDist = sphereRadius * 0.66;
          if (distSq < maxDist * maxDist) {
            const dist = Math.sqrt(distSq);
            const depthAlpha = Math.max(0.08, (Math.min(a.z, b.z) + 1.2) / 2.2);
            const alpha = (1 - dist / maxDist) * 0.24 * depthAlpha;
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Draw back-to-front for real 3D depth sorting
      projected.sort((a, b) => a.z - b.z);
      for (const p of projected) {
        const pulse = 0.9 + Math.sin(time * 2.2 + p.phase) * 0.14;
        const r = Math.max(1.2, p.size * p.scale * 0.72 * pulse);
        const alpha = Math.max(0.28, Math.min(1, (p.z + 1.3) / 2.1));

        // Soft glowing aura (no save/restore overhead)
        ctx.globalAlpha = alpha * 0.55;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r * 2.3, 0, Math.PI * 2);
        ctx.fill();

        // Crisp luminous core
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      if (!inView) {
        rafId = 0;
        return;
      }
      time += 0.016;
      rotY += 0.0045 + pointerOffsetY * 0.009;
      rotX += (targetRotX - rotX) * 0.06;
      draw();
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!prefersReduced && !rafId && inView) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      pointerOffsetY = Math.max(-1, Math.min(1, nx));
      targetRotX = 0.22 + Math.max(-0.6, Math.min(0.6, ny * 0.55));
    };

    const onLeave = () => {
      pointerOffsetY = 0;
      targetRotX = 0.22;
    };

    resize();
    draw();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const viewObserver = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView) {
          startLoop();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: '100px 0px' }
    );
    viewObserver.observe(canvas);

    if (!prefersReduced) {
      canvas.addEventListener('mousemove', onMove);
      canvas.addEventListener('mouseleave', onLeave);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block w-full h-full ${className}`}
    />
  );
}

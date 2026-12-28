import React, { useEffect, useRef } from "react";

interface Star3D {
  x: number;
  y: number;
  z: number;
  size: number;
  gold: boolean;
  twinklePhase: number;
  speed: number;
}

export default function Celestial3DBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const STAR_COUNT = Math.min(130, Math.max(70, Math.floor((width * height) / 14000)));
    const depth = 900;

    const stars: Star3D[] = Array.from({ length: STAR_COUNT }, () => ({
      x: (Math.random() - 0.5) * width * 1.8,
      y: (Math.random() - 0.5) * height * 1.8,
      z: Math.random() * depth + 80,
      size: Math.random() * 1.7 + 0.5,
      gold: Math.random() < 0.35,
      twinklePhase: Math.random() * Math.PI * 2,
      speed: 0.18 + Math.random() * 0.28,
    }));

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / width - 0.5) * 42;
      targetY = (e.clientY / height - 0.5) * 28;
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    let tick = 0;

    const draw = () => {
      tick += 0.016;
      mouseX += (targetX - mouseX) * 0.04;
      mouseY += (targetY - mouseY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Soft mystical nebula aura gradients
      const g1 = ctx.createRadialGradient(
        width * 0.22 - mouseX * 0.6,
        height * 0.18 - mouseY * 0.6,
        0,
        width * 0.22,
        height * 0.18,
        Math.max(width, height) * 0.55
      );
      g1.addColorStop(0, "rgba(200, 162, 90, 0.08)");
      g1.addColorStop(0.5, "rgba(67, 56, 128, 0.05)");
      g1.addColorStop(1, "rgba(11, 14, 20, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * 0.82 + mouseX * 0.5,
        height * 0.72 + mouseY * 0.5,
        0,
        width * 0.82,
        height * 0.72,
        Math.max(width, height) * 0.5
      );
      g2.addColorStop(0, "rgba(56, 130, 168, 0.07)");
      g2.addColorStop(0.55, "rgba(140, 82, 168, 0.04)");
      g2.addColorStop(1, "rgba(11, 14, 20, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      for (const s of stars) {
        if (!prefersReduced) {
          s.z -= s.speed;
          if (s.z <= 40) {
            s.z = depth;
            s.x = (Math.random() - 0.5) * width * 1.8;
            s.y = (Math.random() - 0.5) * height * 1.8;
          }
        }

        const scale = 360 / s.z;
        const sx = cx + (s.x - mouseX * 2.2) * scale;
        const sy = cy + (s.y - mouseY * 2.2) * scale;

        if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) continue;

        const r = Math.max(0.4, s.size * scale * 0.9);
        const depthFade = Math.min(1, (depth - s.z) / 260);
        const twinkle = 0.55 + 0.45 * Math.sin(tick * 1.8 + s.twinklePhase);
        const alpha = depthFade * twinkle * (s.gold ? 0.78 : 0.48);

        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(232, 198, 122, ${alpha.toFixed(3)})`
          : `rgba(218, 228, 248, ${alpha.toFixed(3)})`;
        ctx.fill();

        if (s.gold && r > 1.4) {
          ctx.beginPath();
          ctx.arc(sx, sy, r * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200, 162, 90, ${(alpha * 0.18).toFixed(3)})`;
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none w-full h-full"
    />
  );
}

import React, { useEffect, useRef } from "react";
import { ElementName } from "../utils/fiveElements";

interface ArmillarySphere3DProps {
  accentElement?: ElementName;
  size?: number;
}

const ELEMENT_GLOW: Record<ElementName, { core: string; halo: string }> = {
  Kim: { core: "#F2F5FA", halo: "rgba(226, 232, 240, 0.35)" },
  Mộc: { core: "#6EE7B7", halo: "rgba(52, 211, 153, 0.35)" },
  Thủy: { core: "#7DD3FC", halo: "rgba(56, 189, 248, 0.35)" },
  Hỏa: { core: "#FDA4AF", halo: "rgba(244, 63, 94, 0.35)" },
  Thổ: { core: "#FCD34D", halo: "rgba(245, 158, 11, 0.35)" },
};

const TRIGRAMS = ["☰", "☱", "☲", "☳", "☴", "☵", "☶", "☷"];
const ELEMENT_ORBS: Array<{ label: string; color: string; angleOffset: number }> = [
  { label: "Kim", color: "#E2E8F0", angleOffset: 0 },
  { label: "Thủy", color: "#38BDF8", angleOffset: (Math.PI * 2) / 5 },
  { label: "Mộc", color: "#34D399", angleOffset: (Math.PI * 4) / 5 },
  { label: "Hỏa", color: "#FB7185", angleOffset: (Math.PI * 6) / 5 },
  { label: "Thổ", color: "#FBBF24", angleOffset: (Math.PI * 8) / 5 },
];

type Vec3 = [number, number, number];

function rotatePoint(p: Vec3, ax: number, ay: number, az: number): Vec3 {
  let [x, y, z] = p;
  // Rotate X
  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const y1 = y * cosX - z * sinX;
  const z1 = y * sinX + z * cosX;
  y = y1;
  z = z1;

  // Rotate Y
  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  const x2 = x * cosY + z * sinY;
  const z2 = -x * sinY + z * cosY;
  x = x2;
  z = z2;

  // Rotate Z
  const cosZ = Math.cos(az);
  const sinZ = Math.sin(az);
  const x3 = x * cosZ - y * sinZ;
  const y3 = x * sinZ + y * cosZ;
  return [x3, y3, z];
}

export default function ArmillarySphere3D({
  accentElement = "Thổ",
  size = 240,
}: ArmillarySphere3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragRef = useRef({
    dragging: false,
    lastX: 0,
    lastY: 0,
    rotX: 0.42,
    rotY: 0.3,
    velX: 0,
    velY: 0.006,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const baseRadius = size * 0.37;
    const perspective = size * 2.1;
    const glow = ELEMENT_GLOW[accentElement] || ELEMENT_GLOW.Thổ;

    const project = (p: Vec3) => {
      const scale = perspective / (perspective + p[2]);
      return {
        x: cx + p[0] * scale,
        y: cy + p[1] * scale,
        z: p[2],
        scale,
      };
    };

    const drawRing = (
      radius: number,
      tiltX: number,
      tiltY: number,
      tiltZ: number,
      strokeColor: string,
      lineWidth: number,
      dashed = false
    ) => {
      const steps = 64;
      const pts: Array<{ x: number; y: number; z: number }> = [];
      for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * Math.PI * 2;
        const local: Vec3 = [Math.cos(theta) * radius, Math.sin(theta) * radius, 0];
        const tilted = rotatePoint(local, tiltX, tiltY, tiltZ);
        const world = rotatePoint(tilted, dragRef.current.rotX, dragRef.current.rotY, 0);
        pts.push(project(world));
      }

      ctx.save();
      if (dashed) ctx.setLineDash([4, 5]);
      for (let i = 0; i < steps; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const avgZ = (a.z + b.z) / 2;
        const depthAlpha = Math.max(0.18, Math.min(1, 0.65 - avgZ / (radius * 2.2)));
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = strokeColor.replace("ALPHA", depthAlpha.toFixed(2));
        ctx.lineWidth = lineWidth * (0.75 + depthAlpha * 0.45);
        ctx.stroke();
      }
      ctx.restore();
    };

    let rafId = 0;
    let t = 0;

    const render = () => {
      t += 0.012;
      const state = dragRef.current;

      if (!state.dragging) {
        state.rotY += state.velY;
        state.rotX += state.velX;
        state.velX *= 0.94;
        state.velY = state.velY * 0.96 + 0.0055 * 0.04;
      }

      ctx.clearRect(0, 0, size, size);

      // Outer mystical radial glow
      const haloGrad = ctx.createRadialGradient(cx, cy, baseRadius * 0.1, cx, cy, baseRadius * 1.3);
      haloGrad.addColorStop(0, glow.halo);
      haloGrad.addColorStop(0.55, "rgba(200, 162, 90, 0.09)");
      haloGrad.addColorStop(1, "rgba(11, 14, 20, 0)");
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 1.3, 0, Math.PI * 2);
      ctx.fill();

      // 3 Intersecting 3D Celestial Armillary Rings
      drawRing(baseRadius * 1.06, Math.PI * 0.5, 0, t * 0.35, "rgba(218, 178, 98, ALPHA)", 1.6);
      drawRing(baseRadius * 0.92, 0.55, t * 0.5, 0.3, "rgba(232, 202, 138, ALPHA)", 1.35);
      drawRing(baseRadius * 0.78, -0.75, -t * 0.4, 0.85, "rgba(169, 178, 194, ALPHA)", 1.0, true);

      // Collect 3D glyphs & orbiting 5-element spheres for proper z-sorting
      const drawables: Array<{ z: number; draw: () => void }> = [];

      // Central luminous core (Thái Cực energy sphere)
      const corePulse = 1 + Math.sin(t * 2.4) * 0.07;
      drawables.push({
        z: 0,
        draw: () => {
          const coreR = baseRadius * 0.24 * corePulse;
          const cg = ctx.createRadialGradient(
            cx - coreR * 0.3,
            cy - coreR * 0.3,
            coreR * 0.1,
            cx,
            cy,
            coreR
          );
          cg.addColorStop(0, "#FFFDF7");
          cg.addColorStop(0.45, glow.core);
          cg.addColorStop(1, "rgba(200, 162, 90, 0.15)");
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = "rgba(255, 240, 200, 0.65)";
          ctx.lineWidth = 1;
          ctx.stroke();
        },
      });

      // 8 Trigrams (Bát Quái) orbiting the equatorial ring
      TRIGRAMS.forEach((glyph, idx) => {
        const theta = (idx / TRIGRAMS.length) * Math.PI * 2 + t * 0.35;
        const local: Vec3 = [Math.cos(theta) * baseRadius * 1.06, Math.sin(theta) * baseRadius * 1.06, 0];
        const tilted = rotatePoint(local, Math.PI * 0.5, 0, 0);
        const world = rotatePoint(tilted, state.rotX, state.rotY, 0);
        const p = project(world);
        const alpha = Math.max(0.25, Math.min(1, 0.72 - p.z / (baseRadius * 2.1)));
        drawables.push({
          z: p.z,
          draw: () => {
            ctx.save();
            ctx.font = `${Math.round(12 * p.scale)}px serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = `rgba(243, 212, 138, ${alpha.toFixed(2)})`;
            ctx.fillText(glyph, p.x, p.y);
            ctx.restore();
          },
        });
      });

      // 5-Element orbiting glowing planets
      ELEMENT_ORBS.forEach((orb) => {
        const theta = orb.angleOffset + t * 0.7;
        const local: Vec3 = [
          Math.cos(theta) * baseRadius * 0.92,
          Math.sin(theta) * baseRadius * 0.92,
          0,
        ];
        const tilted = rotatePoint(local, 0.55, t * 0.5, 0.3);
        const world = rotatePoint(tilted, state.rotX, state.rotY, 0);
        const p = project(world);
        const alpha = Math.max(0.3, Math.min(1, 0.85 - p.z / (baseRadius * 2.4)));
        const r = Math.max(2.6, 4.4 * p.scale);
        drawables.push({
          z: p.z,
          draw: () => {
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(p.x, p.y, r * 2.2, 0, Math.PI * 2);
            ctx.fillStyle = `${orb.color}33`;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
            ctx.fillStyle = orb.color;
            ctx.fill();
            ctx.restore();
          },
        });
      });

      // Painter's algorithm: far -> near
      drawables.sort((a, b) => b.z - a.z);
      drawables.forEach((d) => d.draw());

      rafId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [accentElement, size]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current.dragging = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.dragging) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.rotY += dx * 0.012;
    dragRef.current.rotX += dy * 0.012;
    dragRef.current.velY = dx * 0.008;
    dragRef.current.velX = dy * 0.008;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
  };

  const handlePointerUp = () => {
    dragRef.current.dragging = false;
  };

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      <canvas
        ref={canvasRef}
        style={{ width: size, height: size }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-label="Thiên Cầu Nghi 3D tương tác — kéo để xoay"
        className="cursor-grab active:cursor-grabbing touch-none"
      />
      <span className="text-[10px] tracking-[0.14em] uppercase text-[#C8A25A]/75 -mt-2">
        Kéo để xoay Thiên Cầu 3D
      </span>
    </div>
  );
}

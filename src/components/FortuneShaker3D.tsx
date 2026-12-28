import React, { useEffect, useRef } from "react";

export type ShakerAnimPhase = "idle" | "shaking" | "dropped";

interface FortuneShaker3DProps {
  phase: ShakerAnimPhase;
  stickNumber: number;
  stampLabel: string;
  triggerId: number;
  onShakeTrigger: () => void;
}

interface InnerStick {
  angle: number; // position inside oval rim
  depth: number; // -1 back to +1 front
  baseHeight: number;
  tilt: number;
  phaseOffset: number;
  bounceY: number;
  velY: number;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

interface FlyingStick {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  bounces: number;
  landed: boolean;
  glow: number;
}

export default function FortuneShaker3D({
  phase,
  stickNumber,
  stampLabel,
  triggerId,
  onShakeTrigger,
}: FortuneShaker3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({
    phase,
    stickNumber,
    stampLabel,
    animStart: 0,
    hoverX: 0,
    hoverY: 0,
    isHovering: false,
    ejectedForTrigger: -1,
    currentTriggerId: triggerId,
  });

  stateRef.current.phase = phase;
  stateRef.current.stickNumber = stickNumber;
  stateRef.current.stampLabel = stampLabel;

  useEffect(() => {
    if (phase === "shaking") {
      stateRef.current.animStart = performance.now();
    }
    stateRef.current.currentTriggerId = triggerId;
  }, [phase, triggerId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 360;
    const H = 290;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    // 13 bamboo sticks arranged in 3D inside the elliptical tube opening
    const sticks: InnerStick[] = Array.from({ length: 13 }, (_, i) => {
      const frac = i / 12;
      const spreadX = (frac - 0.5) * 2; // -1 to 1
      const depth = Math.sin(i * 2.35); // back-to-front variety
      return {
        angle: spreadX,
        depth,
        baseHeight: 54 + ((i * 17) % 24),
        tilt: spreadX * 0.24 + (depth * 0.05),
        phaseOffset: i * 0.72,
        bounceY: 0,
        velY: 0,
      };
    }).sort((a, b) => a.depth - b.depth);

    const sparks: SparkParticle[] = [];
    const ambientMotes: Array<{ x: number; y: number; r: number; vy: number; phase: number }> =
      Array.from({ length: 18 }, () => ({
        x: 60 + Math.random() * (W - 120),
        y: 40 + Math.random() * (H - 80),
        r: 1 + Math.random() * 1.8,
        vy: 0.18 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
      }));

    const flying: FlyingStick = {
      active: false,
      x: W / 2,
      y: 95,
      vx: 0,
      vy: 0,
      rot: 0,
      vRot: 0,
      bounces: 0,
      landed: false,
      glow: 0,
    };

    const spawnBurst = (bx: number, by: number, count: number, power = 3.6) => {
      const palette = ["#FFF3C4", "#F5CF7E", "#E5B24C", "#FF9A76"];
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 0.8 + Math.random() * power;
        sparks.push({
          x: bx,
          y: by,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1.4,
          size: 1.5 + Math.random() * 2.8,
          alpha: 1,
          decay: 0.018 + Math.random() * 0.02,
          color: palette[i % palette.length],
        });
      }
    };

    const drawSingleBambooStick = (
      x: number,
      y: number,
      len: number,
      width: number,
      rot: number,
      isGoldenWinner = false,
      labelNum?: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);

      if (isGoldenWinner) {
        ctx.shadowColor = "rgba(245, 207, 126, 0.75)";
        ctx.shadowBlur = 16;
      }

      // Stick body with 3D cylindrical bamboo gradient
      const g = ctx.createLinearGradient(-width / 2, 0, width / 2, 0);
      if (isGoldenWinner) {
        g.addColorStop(0, "#B87A1E");
        g.addColorStop(0.35, "#FFE8A8");
        g.addColorStop(0.7, "#E8B752");
        g.addColorStop(1, "#9B6215");
      } else {
        g.addColorStop(0, "#9E6A25");
        g.addColorStop(0.35, "#F3D38D");
        g.addColorStop(0.72, "#CFA04A");
        g.addColorStop(1, "#7F5118");
      }

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(-width / 2, -len, width, len, [width / 2, width / 2, 2, 2]);
      ctx.fill();

      // Vermilion lacquered tip
      const tipH = Math.min(18, len * 0.24);
      const tipGrad = ctx.createLinearGradient(-width / 2, 0, width / 2, 0);
      tipGrad.addColorStop(0, "#8B1D1A");
      tipGrad.addColorStop(0.4, "#DF483B");
      tipGrad.addColorStop(1, "#6E1513");
      ctx.fillStyle = tipGrad;
      ctx.beginPath();
      ctx.roundRect(-width / 2, -len, width, tipH, [width / 2, width / 2, 0, 0]);
      ctx.fill();

      // Subtle gold collar ring
      ctx.fillStyle = "#F5D98E";
      ctx.fillRect(-width / 2, -len + tipH, width, 2);

      // Subtle bamboo node & optional number on landed stick
      if (isGoldenWinner && labelNum) {
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#5A240B";
        ctx.font = "bold 9px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(`#${labelNum}`, 0, -len * 0.42);
      }

      ctx.restore();
    };

    let rafId = 0;
    let time = 0;

    const render = (now: number) => {
      time += 0.016;
      const st = stateRef.current;
      ctx.clearRect(0, 0, W, H);

      const cx = W / 2;
      const baseTubeY = 176;

      // Trigger flying stick ejection right as phase transitions to "dropped"
      if (st.phase === "dropped" && st.ejectedForTrigger !== st.currentTriggerId) {
        st.ejectedForTrigger = st.currentTriggerId;
        flying.active = true;
        flying.landed = false;
        flying.bounces = 0;
        flying.x = cx + (Math.random() - 0.5) * 16;
        flying.y = baseTubeY - 70;
        flying.vx = (Math.random() < 0.5 ? -1 : 1) * (1.2 + Math.random() * 0.8);
        flying.vy = -6.8;
        flying.rot = (Math.random() - 0.5) * 0.4;
        flying.vRot = (flying.vx >= 0 ? 1 : -1) * 0.14;
        flying.glow = 1;
        spawnBurst(cx, baseTubeY - 72, 20, 4.2);
      } else if (st.phase === "shaking") {
        flying.active = false;
      }

      // Compute tube 3D shake & tilt motion
      let tubeTilt = st.isHovering ? st.hoverX * 0.09 : Math.sin(time * 1.4) * 0.025;
      let tubeLift = st.isHovering ? -4 : Math.sin(time * 2.1) * 2.5;
      let tubeOffsetX = 0;

      if (st.phase === "shaking") {
        const elapsed = (now - st.animStart) / 1000;
        const intensity = Math.min(1, elapsed * 4) * Math.max(0.25, 1 - elapsed * 0.25);
        tubeTilt = Math.sin(elapsed * 30) * 0.32 * intensity;
        tubeLift = -12 - Math.abs(Math.sin(elapsed * 22)) * 12 * intensity;
        tubeOffsetX = Math.sin(elapsed * 30) * 10 * intensity;

        // Emit subtle golden embers while shaking
        if (Math.random() < 0.45) {
          sparks.push({
            x: cx + tubeOffsetX + (Math.random() - 0.5) * 60,
            y: baseTubeY + tubeLift - 72,
            vx: (Math.random() - 0.5) * 2.4,
            vy: -1.6 - Math.random() * 2.2,
            size: 1.4 + Math.random() * 2,
            alpha: 0.9,
            decay: 0.028,
            color: "#F5CF7E",
          });
        }
      }

      // 1. Background warm mystic glow behind the tube
      const auraR = st.phase === "shaking" ? 132 : 112;
      const aura = ctx.createRadialGradient(cx, baseTubeY - 24, 14, cx, baseTubeY - 24, auraR);
      aura.addColorStop(0, st.phase === "shaking" ? "rgba(232, 182, 86, 0.34)" : "rgba(200, 162, 90, 0.18)");
      aura.addColorStop(0.55, "rgba(152, 43, 38, 0.12)");
      aura.addColorStop(1, "rgba(11, 14, 20, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, baseTubeY - 24, auraR, 0, Math.PI * 2);
      ctx.fill();

      // Ambient drifting golden incense motes
      for (const m of ambientMotes) {
        m.y -= m.vy;
        if (m.y < 18) {
          m.y = H - 30;
          m.x = 60 + Math.random() * (W - 120);
        }
        const mx = m.x + Math.sin(time * 1.4 + m.phase) * 8;
        const ma = 0.15 + 0.25 * Math.sin(time * 2 + m.phase);
        ctx.fillStyle = `rgba(240, 204, 126, ${ma.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(mx, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Dynamic 3D floor shadow beneath the tube
      const shadowScale = Math.max(0.68, 1 + tubeLift * 0.012);
      const shadowGrad = ctx.createRadialGradient(
        cx + tubeOffsetX * 0.6,
        baseTubeY + 56,
        6,
        cx + tubeOffsetX * 0.6,
        baseTubeY + 56,
        68 * shadowScale
      );
      shadowGrad.addColorStop(0, "rgba(0, 0, 0, 0.62)");
      shadowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(
        cx + tubeOffsetX * 0.6,
        baseTubeY + 56,
        66 * shadowScale,
        16 * shadowScale,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      // 3. Draw 3D Cylindrical Lacquered Tube + Internal Rattling Sticks
      ctx.save();
      ctx.translate(cx + tubeOffsetX, baseTubeY + tubeLift);
      ctx.rotate(tubeTilt);

      const tubeW = 104;
      const tubeH = 114;
      const topY = -56;
      const botY = topY + tubeH;
      const rx = tubeW / 2;
      const ry = 16;

      // 3a. Back rim interior (dark hollow cylinder inside)
      ctx.fillStyle = "#1E0707";
      ctx.beginPath();
      ctx.ellipse(0, topY, rx - 3, ry - 2, 0, 0, Math.PI * 2);
      ctx.fill();

      // 3b. Bamboo sticks inside the elliptical mouth (sorted back -> front)
      for (const sk of sticks) {
        if (st.phase === "shaking") {
          const wave = Math.sin(time * 34 + sk.phaseOffset);
          sk.bounceY = -Math.abs(wave) * (14 + (sk.depth + 1) * 5);
        } else {
          sk.bounceY += (0 - sk.bounceY) * 0.16;
        }
        const sx = sk.angle * (rx - 13);
        const sy = topY + sk.depth * (ry - 6) + sk.bounceY;
        const stickScale = 0.88 + (sk.depth + 1) * 0.08;
        drawSingleBambooStick(
          sx,
          sy + 14,
          sk.baseHeight * stickScale,
          8.5 * stickScale,
          sk.tilt + (st.phase === "shaking" ? Math.sin(time * 28 + sk.phaseOffset) * 0.08 : 0),
          false
        );
      }

      // 3c. Front cylindrical body with realistic 3D lacquered red shading
      const bodyGrad = ctx.createLinearGradient(-rx, 0, rx, 0);
      bodyGrad.addColorStop(0, "#3D0C0B");
      bodyGrad.addColorStop(0.22, "#7C1D1A");
      bodyGrad.addColorStop(0.44, "#B2322B");
      bodyGrad.addColorStop(0.62, "#87201C");
      bodyGrad.addColorStop(0.86, "#541110");
      bodyGrad.addColorStop(1, "#2E0807");

      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.moveTo(-rx, topY);
      ctx.ellipse(0, topY, rx, ry, 0, Math.PI, 0, true); // front half of top oval
      ctx.lineTo(rx, botY);
      ctx.ellipse(0, botY, rx, ry * 0.92, 0, 0, Math.PI, false); // curved bottom edge
      ctx.closePath();
      ctx.fill();

      // Vertical glossy specular reflection streak on the curved lacquer
      const glossGrad = ctx.createLinearGradient(-rx * 0.55, topY, -rx * 0.15, topY);
      glossGrad.addColorStop(0, "rgba(255, 225, 185, 0)");
      glossGrad.addColorStop(0.5, "rgba(255, 232, 200, 0.16)");
      glossGrad.addColorStop(1, "rgba(255, 225, 185, 0)");
      ctx.fillStyle = glossGrad;
      ctx.fillRect(-rx * 0.55, topY + 12, rx * 0.4, tubeH - 18);

      // Curved gold band (upper)
      const goldBand = ctx.createLinearGradient(-rx, 0, rx, 0);
      goldBand.addColorStop(0, "#75531C");
      goldBand.addColorStop(0.32, "#F6DC97");
      goldBand.addColorStop(0.55, "#D9AA4E");
      goldBand.addColorStop(0.85, "#8E6624");
      goldBand.addColorStop(1, "#5C3F12");

      ctx.strokeStyle = goldBand;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, topY + 12, rx - 1, ry * 0.94, 0, 0.08 * Math.PI, 0.92 * Math.PI, false);
      ctx.stroke();

      // Curved gold band (lower)
      ctx.beginPath();
      ctx.ellipse(0, botY - 12, rx - 1, ry * 0.92, 0, 0.08 * Math.PI, 0.92 * Math.PI, false);
      ctx.stroke();

      // Front gold lip rim around top mouth
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.ellipse(0, topY, rx, ry, 0, 0, Math.PI, false);
      ctx.stroke();

      // Back lip rim subtle highlight
      ctx.strokeStyle = "rgba(232, 194, 114, 0.45)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, topY, rx, ry, 0, Math.PI, Math.PI * 2, false);
      ctx.stroke();

      // Central embossed golden medallion ("VẬN")
      const medY = topY + tubeH * 0.56;
      const medR = 23;
      const medBg = ctx.createRadialGradient(-5, medY - 5, 2, 0, medY, medR);
      medBg.addColorStop(0, "#272C3D");
      medBg.addColorStop(1, "#0E111A");
      ctx.fillStyle = medBg;
      ctx.beginPath();
      ctx.arc(0, medY, medR, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = goldBand;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      ctx.strokeStyle = "rgba(246, 220, 151, 0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, medY, medR - 4, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#F5D98E";
      ctx.font = "700 16px 'Lora', Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Vận", 0, medY + 1);

      ctx.restore();

      // 4. Flying / Dropped Golden Fortune Stick with Real Gravity & Bounce
      if (flying.active) {
        const floorY = H - 34;
        if (!flying.landed) {
          flying.vy += 0.36; // gravity
          flying.x += flying.vx;
          flying.y += flying.vy;
          flying.rot += flying.vRot;

          // Spark trail while airborne
          if (Math.random() < 0.7) {
            sparks.push({
              x: flying.x,
              y: flying.y,
              vx: (Math.random() - 0.5) * 1.2,
              vy: (Math.random() - 0.5) * 1.2,
              size: 1.6 + Math.random() * 1.8,
              alpha: 0.9,
              decay: 0.035,
              color: "#FFE7A0",
            });
          }

          // Hit the altar floor -> bounce!
          if (flying.y >= floorY) {
            flying.y = floorY;
            flying.bounces += 1;
            if (flying.bounces === 1) {
              spawnBurst(flying.x, floorY, 26, 4.4);
            }
            if (flying.bounces >= 2 || Math.abs(flying.vy) < 1.8) {
              flying.landed = true;
              flying.vy = 0;
              flying.vx = 0;
              flying.vRot = 0;
            } else {
              flying.vy = -flying.vy * 0.42;
              flying.vx *= 0.6;
              flying.vRot *= 0.5;
            }
          }
        } else {
          // Gently settle horizontally at center-bottom like a presented golden fortune stick
          flying.x += (cx - flying.x) * 0.1;
          const targetRot = Math.PI / 2;
          flying.rot += (targetRot - flying.rot) * 0.14;
        }

        // Floor shadow under the dropped stick
        ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
        ctx.beginPath();
        ctx.ellipse(flying.x, floorY + 7, 54, 7, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw the golden winning stick centered on its midpoint
        ctx.save();
        ctx.translate(flying.x, flying.y);
        ctx.rotate(flying.rot);
        drawSingleBambooStick(0, 52, 104, 13, 0, true, st.stickNumber);
        ctx.restore();
      }

      // 5. Render golden sparkle particles
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.06;
        sp.alpha -= sp.decay;
        if (sp.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = sp.alpha;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    stateRef.current.hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    stateRef.current.hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    stateRef.current.isHovering = true;
  };

  const handlePointerLeave = () => {
    stateRef.current.isHovering = false;
  };

  return (
    <div className="relative flex flex-col items-center">
      <canvas
        ref={canvasRef}
        onClick={() => {
          if (phase !== "shaking") onShakeTrigger();
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ width: 340, height: 274 }}
        role="button"
        tabIndex={0}
        aria-label="Chạm vào ống xăm 3D để lắc rớt quẻ"
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && phase !== "shaking") {
            e.preventDefault();
            onShakeTrigger();
          }
        }}
        className={`max-w-full h-auto select-none touch-manipulation ${
          phase === "shaking" ? "cursor-wait" : "cursor-pointer"
        }`}
      />
    </div>
  );
}

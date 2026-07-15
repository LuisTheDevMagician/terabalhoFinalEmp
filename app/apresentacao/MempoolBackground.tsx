"use client";

import { useEffect, useRef } from "react";
import Box from "@mui/material/Box";

const PALETTE = [
  "#3b82f6",
  "#2563eb",
  "#3b82f6",
  "#22c55e",
  "#16a34a",
  "#22c55e",
  "#06b6d4",
  "#14b8a6",
  "#6366f1",
  "#8b5cf6",
  "#0ea5e9",
  "#f59e0b",
];

const MARGIN = 40;
const GAP = 28;
const PARTICLES_PER_QUADRANT = 58;
const EASE_TAU = 900; // ms para percorrer ~63% da distância até o alvo
const ARRIVE_THRESHOLD = 3;

interface Particle {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  w: number;
  h: number;
  color: string;
  phase: number;
}

interface Quadrant {
  x: number;
  y: number;
  w: number;
  h: number;
  particles: Particle[];
}

function randomTarget(boundW: number, boundH: number, pw: number, ph: number) {
  return {
    x: Math.random() * Math.max(boundW - pw, 0),
    y: Math.random() * Math.max(boundH - ph, 0),
  };
}

function makeParticle(boundW: number, boundH: number): Particle {
  const w = Math.round(8 + Math.random() ** 2 * 44);
  const h = Math.round(8 + Math.random() ** 2 * 44);
  const start = randomTarget(boundW, boundH, w, h);
  const target = randomTarget(boundW, boundH, w, h);
  return {
    x: start.x,
    y: start.y,
    targetX: target.x,
    targetY: target.y,
    w,
    h,
    color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
    phase: Math.random() * Math.PI * 2,
  };
}

function makeQuadrant(x: number, y: number, w: number, h: number): Quadrant {
  return {
    x,
    y,
    w,
    h,
    particles: Array.from({ length: PARTICLES_PER_QUADRANT }, () => makeParticle(w, h)),
  };
}

function layoutQuadrants(viewW: number, viewH: number): Quadrant[] {
  const blockW = (viewW - MARGIN * 2 - GAP) / 2;
  const blockH = (viewH - MARGIN * 2 - GAP) / 2;
  const xs = [MARGIN, MARGIN + blockW + GAP];
  const ys = [MARGIN, MARGIN + blockH + GAP];
  const quadrants: Quadrant[] = [];
  for (const qy of ys) {
    for (const qx of xs) {
      quadrants.push(makeQuadrant(qx, qy, blockW, blockH));
    }
  }
  return quadrants;
}

export default function MempoolBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let quadrants: Quadrant[] = [];
    let raf = 0;
    let lastTime = performance.now();

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      canvas!.width = canvas!.clientWidth * dpr;
      canvas!.height = canvas!.clientHeight * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      quadrants = layoutQuadrants(canvas!.clientWidth, canvas!.clientHeight);
    }

    function draw(time: number) {
      const w = canvas!.clientWidth;
      const h = canvas!.clientHeight;
      ctx!.clearRect(0, 0, w, h);

      quadrants.forEach((q) => {
        ctx!.globalAlpha = 1;
        ctx!.strokeStyle = "rgba(148, 163, 184, 0.25)";
        ctx!.lineWidth = 1;
        ctx!.strokeRect(q.x, q.y, q.w, q.h);

        q.particles.forEach((p) => {
          const pulse = reduceMotion ? 0.3 : 0.25 + 0.15 * Math.sin(time / 1400 + p.phase);
          ctx!.globalAlpha = pulse;
          ctx!.fillStyle = p.color;
          ctx!.fillRect(q.x + p.x, q.y + p.y, p.w, p.h);
        });
      });
      ctx!.globalAlpha = 1;
    }

    function tick(time: number) {
      const dt = time - lastTime;
      lastTime = time;

      if (!reduceMotion) {
        const ease = 1 - Math.exp(-dt / EASE_TAU);
        quadrants.forEach((q) => {
          q.particles.forEach((p) => {
            p.x += (p.targetX - p.x) * ease;
            p.y += (p.targetY - p.y) * ease;
            const dx = p.targetX - p.x;
            const dy = p.targetY - p.y;
            if (Math.hypot(dx, dy) < ARRIVE_THRESHOLD) {
              const next = randomTarget(q.w, q.h, p.w, p.h);
              p.targetX = next.x;
              p.targetY = next.y;
            }
          });
        });
      }

      draw(time);
      raf = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);

    if (reduceMotion) {
      draw(performance.now());
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("resize", resize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        bgcolor: "#050b14",
      }}
    >
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%", display: "block" }} />
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 40%, rgba(5,11,20,0.4) 0%, rgba(5,11,20,0.88) 75%)",
        }}
      />
    </Box>
  );
}

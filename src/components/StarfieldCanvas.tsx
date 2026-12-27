import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  length: number;
}

interface ConstellationBurst {
  nodes: Array<{ x: number; y: number; r: number }>;
  life: number;
  maxLife: number;
}

interface StarfieldCanvasProps {
  /** Cantidad relativa de estrellas */
  density?: 'subtle' | 'rich';
  /** Tinte de luz ambiental */
  tint?: 'obsidian' | 'wine' | 'sanctuary';
  /** Permite tocar o hacer clic para encender una constelación temporal */
  interactive?: boolean;
  className?: string;
}

const STAR_COLORS = ['#F6EFEA', '#E8B8C0', '#E6CCA0', '#FBF6F2'];

export function StarfieldCanvas({
  density = 'subtle',
  tint = 'obsidian',
  interactive = false,
  className = '',
}: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstsRef = useRef<ConstellationBurst[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars: Star[] = [];
    let shootingStars: ShootingStar[] = [];
    let rafId = 0;
    let nextShootAt = performance.now() + 2600;

    const buildStars = () => {
      const area = width * height;
      const factor = density === 'rich' ? 1 / 5200 : 1 / 11000;
      const count = Math.max(36, Math.min(density === 'rich' ? 190 : 110, Math.round(area * factor)));
      stars = Array.from({ length: count }, (_, idx) => {
        // Semilla suave determinista con dispersión natural
        const r1 = Math.sin(idx * 12.9898) * 43758.5453;
        const r2 = Math.sin(idx * 78.233) * 43758.5453;
        const r3 = Math.sin(idx * 39.425) * 43758.5453;
        const frac = (n: number) => n - Math.floor(n);
        return {
          x: frac(r1) * width,
          y: frac(r2) * height,
          radius: 0.45 + frac(r3) * (density === 'rich' ? 1.75 : 1.25),
          alpha: 0.25 + frac(r1 + r2) * 0.65,
          twinkleSpeed: 0.0007 + frac(r2 + r3) * 0.0018,
          phase: frac(r1 + r3) * Math.PI * 2,
          color: STAR_COLORS[idx % STAR_COLORS.length],
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    let ambientGradient: CanvasGradient | null = null;
    const buildGradient = () => {
      if (tint !== 'wine' && tint !== 'sanctuary') {
        ambientGradient = null;
        return;
      }
      const g1 = ctx.createRadialGradient(
        width * 0.5,
        height * (tint === 'wine' ? 0.55 : 0.42),
        10,
        width * 0.5,
        height * (tint === 'wine' ? 0.55 : 0.42),
        Math.max(width, height) * 0.62,
      );
      if (tint === 'wine') {
        g1.addColorStop(0, 'rgba(140, 29, 53, 0.24)');
        g1.addColorStop(0.55, 'rgba(107, 20, 38, 0.1)');
        g1.addColorStop(1, 'rgba(8, 5, 7, 0)');
      } else {
        g1.addColorStop(0, 'rgba(201, 164, 107, 0.12)');
        g1.addColorStop(0.42, 'rgba(140, 29, 53, 0.16)');
        g1.addColorStop(1, 'rgba(8, 5, 7, 0)');
      }
      ambientGradient = g1;
    };
    buildGradient();

    const resizeWithGradient = () => {
      resize();
      buildGradient();
    };
    resizeObserver.disconnect();
    resizeObserver.observe(canvas);
    const onWindowResize = () => resizeWithGradient();
    window.addEventListener('resize', onWindowResize, { passive: true });

    let isVisible = true;
    let lastDraw = 0;
    const minFrameMs = 33; // ~30 fps suave, ahorra batería y GPU en Android
    const drawFrame = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      if (lastDraw !== 0 && now - lastDraw < minFrameMs) {
        rafId = window.requestAnimationFrame(drawFrame);
        return;
      }
      lastDraw = now;

      ctx.clearRect(0, 0, width, height);

      if (ambientGradient) {
        ctx.fillStyle = ambientGradient;
        ctx.fillRect(0, 0, width, height);
      }

      // Estrellas titilantes
      for (const star of stars) {
        const pulse = reducedMotion ? 1 : 0.58 + 0.42 * Math.sin(now * star.twinkleSpeed + star.phase);
        ctx.globalAlpha = star.alpha * pulse;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        if (star.radius > 1.45) {
          ctx.globalAlpha = star.alpha * pulse * 0.22;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Estrellas fugaces ocasionales
      if (!reducedMotion && density === 'rich' && now >= nextShootAt) {
        shootingStars.push({
          x: Math.random() * width * 0.72,
          y: Math.random() * height * 0.35,
          vx: 7.5 + Math.random() * 3.5,
          vy: 3.1 + Math.random() * 2.1,
          life: 0,
          maxLife: 38 + Math.random() * 14,
          length: 65 + Math.random() * 45,
        });
        nextShootAt = now + 4200 + Math.random() * 4800;
      }

      shootingStars = shootingStars.filter((s) => s.life < s.maxLife);
      for (const s of shootingStars) {
        s.life += 1;
        s.x += s.vx;
        s.y += s.vy;
        const progress = s.life / s.maxLife;
        const fade = Math.sin(progress * Math.PI);
        const tailX = s.x - (s.vx / 8) * s.length;
        const tailY = s.y - (s.vy / 8) * s.length;
        const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        grad.addColorStop(0, `rgba(246, 239, 234, ${0.85 * fade})`);
        grad.addColorStop(0.5, `rgba(230, 204, 160, ${0.35 * fade})`);
        grad.addColorStop(1, 'rgba(230, 204, 160, 0)');
        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }

      // Constelaciones interactivas al tocar el cielo
      burstsRef.current = burstsRef.current.filter((b) => b.life < b.maxLife);
      for (const burst of burstsRef.current) {
        burst.life += 1;
        const t = burst.life / burst.maxLife;
        const fade = t < 0.2 ? t / 0.2 : 1 - (t - 0.2) / 0.8;
        ctx.strokeStyle = `rgba(230, 204, 160, ${0.34 * fade})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        for (let i = 0; i < burst.nodes.length - 1; i += 1) {
          ctx.moveTo(burst.nodes[i].x, burst.nodes[i].y);
          ctx.lineTo(burst.nodes[i + 1].x, burst.nodes[i + 1].y);
        }
        ctx.stroke();

        for (const node of burst.nodes) {
          ctx.globalAlpha = fade * 0.92;
          ctx.fillStyle = '#F6EFEA';
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      if (!reducedMotion && isVisible) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const nextVisible = entries.some((entry) => entry.isIntersecting);
        isVisible = nextVisible;
        if (nextVisible && !reducedMotion && !rafId) {
          rafId = window.requestAnimationFrame(drawFrame);
        }
      },
      { threshold: 0.01 },
    );
    visibilityObserver.observe(canvas);

    drawFrame(performance.now());

    return () => {
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('resize', onWindowResize);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [density, tint]);

  const spawnConstellation = (clientX: number, clientY: number) => {
    if (!interactive || !canvasRef.current) {
      return;
    }
    const rect = canvasRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const count = 5;
    const nodes = Array.from({ length: count }, (_, i) => {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.7;
      const dist = i === 0 ? 0 : 28 + Math.random() * 54;
      return {
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist,
        r: i === 0 ? 2.6 : 1.5 + Math.random() * 1.1,
      };
    });
    burstsRef.current = [...burstsRef.current.slice(-5), { nodes, life: 0, maxLife: 185 }];
  };

  return (
    <canvas
      ref={canvasRef}
      data-testid="starfield-canvas"
      onClick={interactive ? (e) => spawnConstellation(e.clientX, e.clientY) : undefined}
      onTouchStart={
        interactive
          ? (e) => {
              const touch = e.touches[0];
              if (touch) {
                spawnConstellation(touch.clientX, touch.clientY);
              }
            }
          : undefined
      }
      aria-hidden={interactive ? undefined : 'true'}
      className={`block h-full w-full ${interactive ? 'cursor-pointer' : 'pointer-events-none'} ${className}`}
    />
  );
}

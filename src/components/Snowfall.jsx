import { useEffect, useRef, useState } from "react";

const INTERACTIVE_CLICK_SELECTOR =
  'a, button, input, textarea, select, [role="button"], .navbar-snow-popover';

const INTENSITY_COUNTS = {
  low: { desktop: 45, mobile: 24 },
  medium: { desktop: 85, mobile: 46 },
  high: { desktop: 140, mobile: 75 },
};

function createFlake(w, h, randomY = true) {
  const layerRoll = Math.random();
  // 0: small/fast, 1: medium/moderate, 2: large/slow foreground
  const layer = layerRoll < 0.48 ? 0 : layerRoll < 0.84 ? 1 : 2;
  const radius =
    layer === 0
      ? 1.0 + Math.random() * 0.9
      : layer === 1
      ? 2.0 + Math.random() * 1.2
      : 3.3 + Math.random() * 1.5;

  const baseSpeed =
    layer === 0
      ? 115 + Math.random() * 60
      : layer === 1
      ? 72 + Math.random() * 45
      : 45 + Math.random() * 30;

  const opacity =
    layer === 0
      ? 0.3 + Math.random() * 0.32
      : layer === 1
      ? 0.44 + Math.random() * 0.32
      : 0.56 + Math.random() * 0.3;

  return {
    x: Math.random() * w,
    y: randomY ? Math.random() * h : -10 - Math.random() * 40,
    vx: 0,
    vy: 0,
    radius,
    baseSpeed,
    opacity,
    layer,
    swayAmp: 12 + Math.random() * 24,
    swayFreq: 0.6 + Math.random() * 1.1,
    phase: Math.random() * Math.PI * 2,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 1.2,
    tone: Math.random() < 0.5 ? 0 : Math.random() < 0.7 ? 1 : 2,
  };
}

export default function Snowfall({
  enabled,
  intensity = "medium",
  windEnabled = true,
  cursorInteraction = true,
}) {
  const canvasRef = useRef(null);
  const configRef = useRef({ intensity, windEnabled, cursorInteraction });
  configRef.current = { intensity, windEnabled, cursorInteraction };

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!enabled || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isLight = document.documentElement.getAttribute("data-theme") === "light";

    const getTargetCount = () => {
      const preset = INTENSITY_COUNTS[configRef.current.intensity] || INTENSITY_COUNTS.medium;
      return width < 768 ? preset.mobile : preset.desktop;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Reusable particle pool
    const pool = Array.from({ length: INTENSITY_COUNTS.high.desktop }, () =>
      createFlake(width, height, true)
    );
    const burstPool = [];

    // Theme observer (no React re-render needed)
    const themeObserver = new MutationObserver(() => {
      isLight = document.documentElement.getAttribute("data-theme") === "light";
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    // Pointer & touch airflow state
    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };
    let lastPX = 0;
    let lastPY = 0;
    let lastPTime = performance.now();

    const updatePointer = (x, y) => {
      if (!configRef.current.cursorInteraction) return;
      const now = performance.now();
      const pDt = Math.max(0.008, (now - lastPTime) / 1000);
      if (pointer.active) {
        const instVx = Math.max(-900, Math.min(900, (x - lastPX) / pDt));
        const instVy = Math.max(-900, Math.min(900, (y - lastPY) / pDt));
        // Smooth velocity interpolation for natural airflow
        pointer.vx = pointer.vx * 0.45 + instVx * 0.55;
        pointer.vy = pointer.vy * 0.45 + instVy * 0.55;
      }
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
      lastPX = x;
      lastPY = y;
      lastPTime = now;
    };

    const onPointerMove = (e) => {
      if (e.pointerType === "touch") return; // handled by touchmove to avoid duplicate events
      updatePointer(e.clientX, e.clientY);
    };

    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onPointerClear = () => {
      pointer.active = false;
    };

    const onPointerDown = (e) => {
      const target = e.target;
      if (target && target.closest && target.closest(INTERACTIVE_CLICK_SELECTOR)) {
        return;
      }
      const count = 10;
      for (let i = 0; i < count; i++) {
        if (burstPool.length >= 24) burstPool.shift();
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = 45 + Math.random() * 75;
        burstPool.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 20,
          radius: 1.5 + Math.random() * 2.0,
          life: 0,
          maxLife: 0.75 + Math.random() * 0.45,
        });
      }
    };

    // Wind gust state
    let currentWind = 10;
    let targetWind = 12;
    let nextGustAt = performance.now() + 5000;

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const frame = (now) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      // Natural wind gusts
      if (configRef.current.windEnabled) {
        if (now >= nextGustAt) {
          const dir = Math.random() > 0.35 ? 1 : -1;
          targetWind = dir * (25 + Math.random() * 65);
          nextGustAt = now + 4500 + Math.random() * 6500;
        }
      } else {
        targetWind = 0;
      }
      currentWind += (targetWind - currentWind) * Math.min(1, dt * 1.4);

      // Smoothly dissipate cursor-generated airflow when stationary
      const pointerDamp = Math.pow(0.018, dt);
      pointer.vx *= pointerDamp;
      pointer.vy *= pointerDamp;

      const pointerSpeed = Math.hypot(pointer.vx, pointer.vy);
      const airflowActive =
        configRef.current.cursorInteraction && pointer.active && pointerSpeed > 14;
      const interactRadius = airflowActive
        ? Math.min(195, 135 + pointerSpeed * 0.08)
        : 0;
      const interactSq = interactRadius * interactRadius;

      ctx.clearRect(0, 0, width, height);

      const activeCount = getTargetCount();

      for (let i = 0; i < activeCount; i++) {
        const f = pool[i];

        // Localized directional airflow + subtle wake swirl
        if (airflowActive) {
          const dx = f.x - pointer.x;
          const dy = f.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < interactSq) {
            const dist = Math.sqrt(distSq);
            const falloff = Math.pow(1 - dist / interactRadius, 1.5);
            const layerFactor = 0.65 + f.layer * 0.28;

            // Directional push matching cursor movement vector
            const flowGain = falloff * layerFactor * Math.min(1, dt * 9);
            f.vx += (pointer.vx * 0.45 - f.vx * 0.15) * flowGain;
            f.vy += (pointer.vy * 0.35 - f.vy * 0.15) * flowGain;

            // Subtle tangential swirl around cursor wake
            if (dist > 4) {
              const swirlSign = pointer.vx >= 0 ? 1 : -1;
              const swirlMag = Math.min(90, pointerSpeed * 0.12) * falloff * layerFactor * dt * 4;
              f.vx += (-dy / dist) * swirlMag * swirlSign;
              f.vy += (dx / dist) * swirlMag * swirlSign;
            }
          }
        }

        // Smoothly damp velocity offsets back to natural falling trajectory
        const velDamp = Math.pow(0.14, dt);
        f.vx *= velDamp;
        f.vy *= velDamp;

        const sway = Math.sin(elapsed * f.swayFreq + f.phase) * f.swayAmp;
        const windFactor = 0.65 + f.layer * 0.25;

        f.x += (currentWind * windFactor + sway + f.vx) * dt;
        f.y += (f.baseSpeed + f.vy) * dt;
        f.angle += f.spin * dt;

        // Wrap horizontally & reset cleanly above viewport
        if (f.x < -16) f.x = width + 14;
        else if (f.x > width + 16) f.x = -14;

        if (f.y > height + 14) {
          f.y = -12;
          f.x = Math.random() * width;
          f.vx = 0;
          f.vy = 0;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);

        if (isLight) {
          ctx.fillStyle =
            f.tone === 0
              ? `rgba(100, 116, 139, ${(f.opacity * 0.78).toFixed(2)})`
              : f.tone === 1
              ? `rgba(71, 85, 105, ${(f.opacity * 0.68).toFixed(2)})`
              : `rgba(40, 125, 152, ${(f.opacity * 0.55).toFixed(2)})`;
        } else {
          ctx.fillStyle =
            f.tone === 0
              ? `rgba(243, 248, 252, ${f.opacity.toFixed(2)})`
              : f.tone === 1
              ? `rgba(200, 212, 223, ${(f.opacity * 0.85).toFixed(2)})`
              : `rgba(141, 189, 211, ${(f.opacity * 0.78).toFixed(2)})`;
          if (f.layer === 2) {
            ctx.shadowColor = "rgba(121, 215, 232, 0.24)";
            ctx.shadowBlur = 4;
          }
        }

        ctx.fill();
        if (f.layer === 2 && !isLight) {
          ctx.shadowBlur = 0;
        }
      }

      // Click burst particles
      for (let i = burstPool.length - 1; i >= 0; i--) {
        const b = burstPool[i];
        b.life += dt;
        if (b.life >= b.maxLife) {
          burstPool.splice(i, 1);
          continue;
        }
        b.vy += 90 * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        const alpha = (1 - b.life / b.maxLife) * 0.65;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? `rgba(71, 85, 105, ${alpha.toFixed(2)})`
          : `rgba(241, 245, 249, ${alpha.toFixed(2)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(frame);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        lastTime = performance.now();
        if (!rafId) rafId = requestAnimationFrame(frame);
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onPointerClear, { passive: true });
    window.addEventListener("touchcancel", onPointerClear, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("mouseleave", onPointerClear);
    document.addEventListener("visibilitychange", onVisibilityChange);

    rafId = requestAnimationFrame(frame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onPointerClear);
      window.removeEventListener("touchcancel", onPointerClear);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("mouseleave", onPointerClear);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [enabled, reducedMotion]);

  if (!enabled || reducedMotion) return null;

  return <canvas ref={canvasRef} className="snowfall-canvas" aria-hidden="true" />;
}

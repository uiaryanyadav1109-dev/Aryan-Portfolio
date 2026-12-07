import { useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";

/**
 * ARYAN YADAV — REAL 3D INTERACTIVE WAVE BACKGROUND
 *
 * Samples /images/bg-hero-wave.jpg into a 3D vertex mesh and renders
 * true perspective-projected 3D particles with:
 * - Smooth damped 3D camera tilt following pointer movement
 * - Real-time Z-axis wave undulation & cursor proximity ripple
 * - Subtle scroll-depth Z-shift
 * - Automatic dark (Obsidian + Lime) / light (Warm Ivory + Olive) adaptation
 * - Tab-visibility pause & static-frame fallback for mobile / reduced-motion
 */
function InteractiveBackground() {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const { isLight } = useTheme();
  const isLightRef = useRef(isLight);

  useEffect(() => {
    isLightRef.current = isLight;
  }, [isLight]);

  const basePrefix =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/aryan-portfolio")
      ? "/aryan-portfolio"
      : "";
  const waveImageSrc = `${basePrefix}/images/bg-hero-wave.jpg`;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isTouch =
      window.matchMedia &&
      window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const isSmall =
      window.matchMedia && window.matchMedia("(max-width: 768px)").matches;
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const staticOnly = isTouch || isSmall || prefersReduced;

    let rafId = null;
    let isDisposed = false;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    // 3D grid vertices sampled from bg-hero-wave.jpg
    const COLS = staticOnly ? 44 : 68;
    const ROWS = staticOnly ? 24 : 38;
    const vertices = [];

    const camera = {
      targetRotY: 0,
      targetRotX: 0,
      rotY: 0,
      rotX: 0,
      ptrX: 0.5,
      ptrY: 0.5,
      scrollZ: 0,
    };

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const buildMeshFromImage = (img) => {
      vertices.length = 0;
      const off = document.createElement("canvas");
      off.width = COLS;
      off.height = ROWS;
      const octx = off.getContext("2d");
      let imgData = null;

      if (octx && img && img.naturalWidth > 0) {
        octx.drawImage(img, 0, 0, COLS, ROWS);
        imgData = octx.getImageData(0, 0, COLS, ROWS).data;
      }

      const spreadX = 1100;
      const spreadY = 580;

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const u = c / (COLS - 1) - 0.5;
          const v = r / (ROWS - 1) - 0.5;

          let luminance = 0.2;
          if (imgData) {
            const idx = (r * COLS + c) * 4;
            const red = imgData[idx];
            const green = imgData[idx + 1];
            const blue = imgData[idx + 2];
            luminance = (0.25 * red + 0.65 * green + 0.1 * blue) / 255;
          } else {
            luminance =
              0.35 + 0.35 * Math.sin(u * 6.5) * Math.cos(v * 4.5);
          }

          // Map bright lime crests forward in 3D Z-space
          const baseZ = (0.5 - luminance) * 260;
          vertices.push({
            x: u * spreadX,
            y: v * spreadY + 35,
            baseZ,
            lum: luminance,
            phase: u * 5.2 + v * 3.8,
          });
        }
      }
    };

    const renderFrame = (timeMs) => {
      if (isDisposed) return;
      const t = timeMs * 0.001;

      // Smoothly damp 3D camera rotation toward pointer
      camera.rotY += (camera.targetRotY - camera.rotY) * 0.06;
      camera.rotX += (camera.targetRotX - camera.rotX) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const cosY = Math.cos(camera.rotY);
      const sinY = Math.sin(camera.rotY);
      const cosX = Math.cos(camera.rotX);
      const sinX = Math.sin(camera.rotX);

      const fov = 720;
      const camZ = 620 - camera.scrollZ;
      const cx = width * 0.5;
      const cy = height * 0.52;
      const lightMode = isLightRef.current;

      const ptrWorldX = (camera.ptrX - 0.5) * 900;
      const ptrWorldY = (camera.ptrY - 0.5) * 520;

      for (let i = 0; i < vertices.length; i++) {
        const pt = vertices[i];
        if (pt.lum < 0.06) continue; // Skip pure black background areas for crispness

        // Gentle organic 3D wave undulation + pointer Z-ripple
        const wave = staticOnly
          ? 0
          : Math.sin(t * 0.9 + pt.phase) * 16 +
            Math.cos(t * 0.6 + pt.x * 0.004) * 10;

        let ripple = 0;
        if (!staticOnly) {
          const dx = pt.x - ptrWorldX;
          const dy = pt.y - ptrWorldY;
          const distSq = dx * dx + dy * dy;
          if (distSq < 48400) {
            // 220px radius 3D push
            ripple = (1 - distSq / 48400) * -65;
          }
        }

        const z0 = pt.baseZ + wave + ripple;

        // Rotate around Y axis
        const x1 = pt.x * cosY - z0 * sinY;
        const z1 = z0 * cosY + pt.x * sinY;

        // Rotate around X axis
        const y2 = pt.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + pt.y * sinX;

        const depth = fov + z2 + camZ;
        if (depth <= 40) continue;

        const scale = fov / depth;
        const sx = cx + x1 * scale;
        const sy = cy + y2 * scale;

        if (sx < -10 || sx > width + 10 || sy < -10 || sy > height + 10) continue;

        const radius = Math.max(0.7, (0.9 + pt.lum * 1.9) * scale);
        const alpha = Math.min(0.88, (0.14 + pt.lum * 0.72) * scale);

        if (lightMode) {
          ctx.fillStyle = `rgba(56, 107, 11, ${(alpha * 0.55).toFixed(3)})`;
        } else if (pt.lum > 0.42) {
          ctx.fillStyle = `rgba(182, 243, 106, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(148, 178, 110, ${(alpha * 0.65).toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now) => {
      if (isDisposed) return;
      if (document.visibilityState !== "hidden") {
        renderFrame(now);
      }
      if (!staticOnly) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e) => {
      if (staticOnly) return;
      const nx = e.clientX / Math.max(width, 1);
      const ny = e.clientY / Math.max(height, 1);
      camera.ptrX = nx;
      camera.ptrY = ny;
      camera.targetRotY = (nx - 0.5) * 0.26;
      camera.targetRotX = (0.5 - ny) * 0.18;

      if (wrapperRef.current) {
        wrapperRef.current.style.setProperty("--ptr-x", `${e.clientX}px`);
        wrapperRef.current.style.setProperty("--ptr-y", `${e.clientY}px`);
        wrapperRef.current.style.setProperty("--ptr-nx", ((nx - 0.5) * 2).toFixed(3));
        wrapperRef.current.style.setProperty("--ptr-ny", ((ny - 0.5) * 2).toFixed(3));
      }
    };

    const handleScroll = () => {
      const y = Math.min(window.scrollY || 0, 4000);
      camera.scrollZ = y * 0.045;
      if (wrapperRef.current) {
        wrapperRef.current.style.setProperty("--scroll-y", `${y.toFixed(1)}`);
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    const img = new Image();
    img.onload = () => {
      if (isDisposed) return;
      buildMeshFromImage(img);
      if (staticOnly) {
        renderFrame(0);
      } else if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };
    img.onerror = () => {
      if (isDisposed) return;
      buildMeshFromImage(null);
      if (staticOnly) {
        renderFrame(0);
      } else if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };
    img.src = waveImageSrc;

    return () => {
      isDisposed = true;
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      img.onload = null;
      img.onerror = null;
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [waveImageSrc]);

  return (
    <div ref={wrapperRef} className="interactive-bg-wrapper" aria-hidden="true">
      <div className="bg-base-tonal" />
      <img
        src={waveImageSrc}
        alt=""
        className="bg-page-wave"
        loading="eager"
        decoding="async"
      />
      <canvas ref={canvasRef} className="bg-3d-canvas" />
      <div className="bg-pointer-spotlight" />
      <div className="bg-grain-overlay" />
    </div>
  );
}

export default InteractiveBackground;

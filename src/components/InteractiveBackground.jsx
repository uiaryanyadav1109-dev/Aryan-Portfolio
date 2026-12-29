import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useTheme } from "../context/ThemeContext";

const VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uPointerActive;
  uniform float uDpr;
  uniform float uReducedMotion;

  attribute float aSeed;
  attribute float aLayer;

  varying float vElevation;
  varying float vDepth;
  varying float vPointerGlow;
  varying float vLayer;

  void main() {
    vec3 pos = position;
    float t = uReducedMotion > 0.5 ? 0.0 : uTime;

    // Primary sweeping S-curve ridges + overlapping organic waves
    float wave1 = sin(pos.x * 0.24 + t * 0.48) * cos(pos.z * 0.28 - t * 0.36) * 1.45;
    float wave2 = sin(pos.x * 0.13 - pos.z * 0.21 + t * 0.28 + aSeed * 0.4) * 1.1;
    float pulse = sin((pos.x * 0.42 + pos.z * 0.35) - t * 0.65) * 0.32;

    // Secondary deep horizon layer has softer, broader undulation
    float layerScale = mix(1.0, 0.72, aLayer);
    float elevation = (wave1 + wave2 + pulse) * layerScale;

    // Interactive cursor ripple & gentle surface lift
    float dist = distance(pos.xz, uPointer);
    float influence = smoothstep(5.5, 0.0, dist) * uPointerActive * (1.0 - aLayer * 0.55);
    float ripple = sin(dist * 1.65 - t * 2.8) * exp(-dist * 0.34) * 0.55 * uPointerActive;
    elevation += influence * 0.85 + ripple;

    pos.y += elevation;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float baseSize = mix(2.35, 1.65, aLayer) + max(0.0, elevation) * 0.45 + influence * 1.1;
    gl_PointSize = clamp((baseSize * uDpr) * (15.5 / max(-mvPosition.z, 1.0)), 1.0, 8.5);

    vElevation = elevation;
    vDepth = -mvPosition.z;
    vPointerGlow = influence;
    vLayer = aLayer;
  }
`;

const FRAGMENT_SHADER = `
  uniform float uIsLight;
  uniform float uScroll;

  varying float vElevation;
  varying float vDepth;
  varying float vPointerGlow;
  varying float vLayer;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Soft circular particle with subtle luminous core
    float alpha = smoothstep(0.5, 0.08, d);
    float crest = smoothstep(-0.6, 2.1, vElevation);

    // Dark theme: Midnight Arctic -> Glacier Blue -> #79D7E8 Frozen Cyan crest
    vec3 darkLow = vec3(0.09, 0.17, 0.25);
    vec3 darkMid = vec3(0.19, 0.36, 0.47);
    vec3 darkHigh = vec3(0.475, 0.843, 0.910); // #79D7E8
    vec3 darkCore = vec3(0.953, 0.973, 0.988); // #F3F8FC

    vec3 darkColor = mix(darkLow, darkMid, smoothstep(0.0, 0.58, crest));
    darkColor = mix(darkColor, darkHigh, smoothstep(0.48, 0.95, crest));
    darkColor = mix(darkColor, darkCore, vPointerGlow * 0.55);

    // Light theme: Silver Mist particles + Arctic Blue crests
    vec3 lightLow = vec3(0.42, 0.52, 0.62);
    vec3 lightHigh = vec3(0.192, 0.361, 0.471); // #315C78
    vec3 lightColor = mix(lightLow, lightHigh, smoothstep(0.35, 0.95, crest + vPointerGlow * 0.45));

    vec3 finalColor = mix(darkColor, lightColor, uIsLight);

    // Natural atmospheric depth falloff + subtle attenuation below Hero
    float depthFade = smoothstep(42.0, 9.0, vDepth);
    float layerOpacity = mix(0.88, 0.42, vLayer);
    float scrollAttenuation = mix(1.0, 0.58, smoothstep(0.0, 0.28, uScroll));
    float themeOpacity = mix(1.0, 0.55, uIsLight);

    float finalAlpha = alpha * depthFade * layerOpacity * scrollAttenuation * themeOpacity * (0.28 + crest * 0.72 + vPointerGlow * 0.35);

    gl_FragColor = vec4(finalColor, clamp(finalAlpha, 0.0, 0.92));
  }
`;

/**
 * ARYAN YADAV — THREE.JS + GLSL 3D INTERACTIVE PARTICLE WAVE
 * Falls back to static /images/bg-hero-wave.jpg if WebGL is unavailable.
 */
function InteractiveBackground() {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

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
  const fallbackSrc = `${basePrefix}/images/bg-hero-wave.jpg`;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const isTouch =
      window.matchMedia &&
      window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const isSmall =
      window.matchMedia && window.matchMedia("(max-width: 768px)").matches;
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobileOrTouch = isTouch || isSmall;

    let renderer = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    if (!renderer || !renderer.getContext()) {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isMobileOrTouch ? 1.25 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 5.4, 15.5);
    camera.lookAt(0, -0.3, -2.5);

    // Build dual-layer particle landscape BufferGeometry
    const cols = isMobileOrTouch ? 54 : 112;
    const rows = isMobileOrTouch ? 32 : 64;
    const primaryCount = cols * rows;
    const secondaryCols = isMobileOrTouch ? 28 : 56;
    const secondaryRows = isMobileOrTouch ? 16 : 32;
    const secondaryCount = secondaryCols * secondaryRows;
    const totalCount = primaryCount + secondaryCount;

    const positions = new Float32Array(totalCount * 3);
    const seeds = new Float32Array(totalCount);
    const layers = new Float32Array(totalCount);

    let ptr = 0;
    const widthSpan = 34;
    const depthSpan = 24;

    // Layer 0: Primary sweeping particle wave
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1) - 0.5;
        const v = r / (rows - 1) - 0.5;
        positions[ptr * 3] = u * widthSpan;
        positions[ptr * 3 + 1] = -0.4;
        positions[ptr * 3 + 2] = v * depthSpan - 1.5;
        seeds[ptr] = Math.sin(c * 12.9898 + r * 78.233) * 0.5;
        layers[ptr] = 0.0;
        ptr += 1;
      }
    }

    // Layer 1: Secondary deeper atmospheric particle surface
    for (let r = 0; r < secondaryRows; r++) {
      for (let c = 0; c < secondaryCols; c++) {
        const u = c / (secondaryCols - 1) - 0.5;
        const v = r / (secondaryRows - 1) - 0.5;
        positions[ptr * 3] = u * (widthSpan * 1.2);
        positions[ptr * 3 + 1] = -1.6;
        positions[ptr * 3 + 2] = v * (depthSpan * 1.25) - 6.0;
        seeds[ptr] = Math.cos(c * 9.13 + r * 41.7) * 0.5;
        layers[ptr] = 1.0;
        ptr += 1;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    geometry.setAttribute("aLayer", new THREE.BufferAttribute(layers, 1));

    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPointerActive: { value: 0 },
      uDpr: { value: dpr },
      uReducedMotion: { value: prefersReduced ? 1.0 : 0.0 },
      uIsLight: { value: isLightRef.current ? 1.0 : 0.0 },
      uScroll: { value: 0 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const interaction = {
      targetCamX: 0,
      targetCamY: 5.4,
      targetPtrX: 0,
      targetPtrZ: 0,
      targetPtrActive: 0,
      targetScroll: 0,
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    const handlePointerMove = (e) => {
      if (isMobileOrTouch || prefersReduced) return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;

      interaction.targetCamX = nx * 1.15;
      interaction.targetCamY = 5.4 - ny * 0.65;
      interaction.targetPtrX = nx * 11.5;
      interaction.targetPtrZ = ny * 7.5 - 1.5;
      interaction.targetPtrActive = 1.0;

      if (wrapperRef.current) {
        wrapperRef.current.style.setProperty("--ptr-x", `${e.clientX}px`);
        wrapperRef.current.style.setProperty("--ptr-y", `${e.clientY}px`);
      }
    };

    const handlePointerLeave = () => {
      interaction.targetCamX = 0;
      interaction.targetCamY = 5.4;
      interaction.targetPtrActive = 0;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      interaction.targetScroll = Math.min(window.scrollY / maxScroll, 1);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    let rafId = null;
    let isDisposed = false;
    const startTime = performance.now();

    const animate = (now) => {
      if (isDisposed) return;

      if (document.visibilityState !== "hidden") {
        const elapsed = (now - startTime) * 0.001;
        uniforms.uTime.value = elapsed;
        uniforms.uIsLight.value +=
          ((isLightRef.current ? 1.0 : 0.0) - uniforms.uIsLight.value) * 0.08;

        // Smooth camera & pointer damping
        uniforms.uScroll.value +=
          (interaction.targetScroll - uniforms.uScroll.value) * 0.06;
        uniforms.uPointer.value.x +=
          (interaction.targetPtrX - uniforms.uPointer.value.x) * 0.08;
        uniforms.uPointer.value.y +=
          (interaction.targetPtrZ - uniforms.uPointer.value.y) * 0.08;
        uniforms.uPointerActive.value +=
          (interaction.targetPtrActive - uniforms.uPointerActive.value) * 0.07;

        const scrollOffsetY = uniforms.uScroll.value * -1.4;
        const scrollOffsetZ = uniforms.uScroll.value * -2.2;
        camera.position.x += (interaction.targetCamX - camera.position.x) * 0.05;
        camera.position.y +=
          (interaction.targetCamY + scrollOffsetY - camera.position.y) * 0.05;
        camera.position.z += (15.5 + scrollOffsetZ - camera.position.z) * 0.05;
        camera.lookAt(0, -0.3 - uniforms.uScroll.value * 0.5, -2.5);

        renderer.render(scene, camera);
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(animate);
      }
    };

    if (prefersReduced) {
      renderer.render(scene, camera);
    } else {
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      isDisposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
      scene.remove(points);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={wrapperRef} className="interactive-bg-wrapper" aria-hidden="true">
      <div className="bg-base-tonal" />
      {webglFailed ? (
        <img
          src={fallbackSrc}
          alt=""
          className="bg-page-wave-fallback"
          loading="eager"
          decoding="async"
        />
      ) : (
        <canvas ref={canvasRef} className="bg-3d-canvas" />
      )}
      <div className="bg-pointer-spotlight" />
      <div className="bg-grain-overlay" />
    </div>
  );
}

export default InteractiveBackground;

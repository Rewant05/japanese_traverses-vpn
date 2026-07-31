"use client";

import React, { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { Lock, Unlock, Terminal } from "lucide-react";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("SYSTEM_BOOT // INITIALIZING_CYBER_VAULT");
  const [isFinished, setIsFinished] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const webglContainerRef = useRef<HTMLDivElement>(null);
  
  // Three.js animated references
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const lockGroupRef = useRef<THREE.Group | null>(null);
  const shackleGroupRef = useRef<THREE.Group | null>(null);
  const cylinderRef = useRef<THREE.Mesh | null>(null);
  const innerLightRef = useRef<THREE.PointLight | null>(null);

  useEffect(() => {
    if (!webglContainerRef.current) return;
    const container = webglContainerRef.current;

    // 1. Studio Cinema Scene Setup & Atmospheric Fog
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x02040a, 0.035);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Camera initialized in dramatic angled film perspective
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(2.8, -0.6, 9.5);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.4;
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // 2. Procedural Studio HDR Reflection Texture for Photorealistic PBR Metals
    const envCanvas = document.createElement("canvas");
    envCanvas.width = 512;
    envCanvas.height = 256;
    const envCtx = envCanvas.getContext("2d");
    if (envCtx) {
      const grad = envCtx.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0, "#ffffff"); // Bright overhead ceiling studio light box
      grad.addColorStop(0.2, "#3a86ff"); // Cool blue ambient reflections
      grad.addColorStop(0.5, "#05060d"); // Dark mid-room contrast
      grad.addColorStop(0.8, "#00f3ff"); // Bottom cyber rim bounce light
      grad.addColorStop(1, "#020307");
      envCtx.fillStyle = grad;
      envCtx.fillRect(0, 0, 512, 256);

      // Add high-intensity softbox glare spots for realistic metal specular glints
      envCtx.fillStyle = "rgba(255, 255, 255, 0.95)";
      envCtx.fillRect(100, 20, 80, 40);
      envCtx.fillRect(350, 40, 100, 30);
    }
    const envTexture = new THREE.CanvasTexture(envCanvas);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = envTexture;

    // 3. Cinematic High-Contrast Studio Lighting Setup
    const ambientLight = new THREE.AmbientLight(0x0a1128, 1.8);
    scene.add(ambientLight);

    // Key studio spotlight (Cool high-voltage white/blue)
    const keyLight = new THREE.PointLight(0xdbeafe, 60, 25);
    keyLight.position.set(-6, 7, 7);
    scene.add(keyLight);

    // Rim accent light (Vivid Cyber-Cyan)
    const rimLight = new THREE.PointLight(0x00f3ff, 50, 25);
    rimLight.position.set(6, -4, 6);
    scene.add(rimLight);

    // Internal mechanical ignition light (Electric Green, starts dark)
    const innerLight = new THREE.PointLight(0x00ff7b, 0, 15);
    innerLight.position.set(0, -0.3, 1.2);
    scene.add(innerLight);
    innerLightRef.current = innerLight;

    // 4. Photorealistic Physical Padlock Assembly
    const lockGroup = new THREE.Group();
    scene.add(lockGroup);
    lockGroupRef.current = lockGroup;

    // A) Padlock Heavy Chassis (Brushed Forged Steel / Gunmetal Brass)
    const chassisGeo = new THREE.BoxGeometry(2.6, 3.1, 1.15);
    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.94,
      roughness: 0.16,
      envMap: envTexture,
      envMapIntensity: 1.8,
    });
    const chassisMesh = new THREE.Mesh(chassisGeo, chassisMat);
    chassisMesh.position.y = -0.35;
    lockGroup.add(chassisMesh);

    // Decorative chamfered gold/brass faceplate border
    const plateGeo = new THREE.BoxGeometry(2.4, 2.9, 1.18);
    const plateMat = new THREE.MeshStandardMaterial({
      color: 0xd97706, // Antique machined bronze/gold
      metalness: 0.96,
      roughness: 0.22,
      envMap: envTexture,
      envMapIntensity: 2.0,
    });
    const plateMesh = new THREE.Mesh(plateGeo, plateMat);
    plateMesh.position.copy(chassisMesh.position);
    lockGroup.add(plateMesh);

    // B) Hardened Mirror-Chrome Shackle (The unlocking top steel loop)
    const shackleGroup = new THREE.Group();
    shackleGroup.position.set(0, 1.25, 0);
    lockGroup.add(shackleGroup);
    shackleGroupRef.current = shackleGroup;

    const shackleArcGeo = new THREE.TorusGeometry(0.95, 0.32, 32, 64, Math.PI);
    const shackleChromeMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      metalness: 0.99,
      roughness: 0.05, // Mirror polished chrome
      envMap: envTexture,
      envMapIntensity: 2.5,
    });
    const shackleArc = new THREE.Mesh(shackleArcGeo, shackleChromeMat);
    shackleArc.rotation.z = Math.PI;
    shackleGroup.add(shackleArc);

    const legGeo = new THREE.CylinderGeometry(0.32, 0.32, 1.4, 32);
    const leftLeg = new THREE.Mesh(legGeo, shackleChromeMat);
    leftLeg.position.set(-0.95, -0.65, 0);
    const rightLeg = new THREE.Mesh(legGeo, shackleChromeMat);
    rightLeg.position.set(0.95, -0.65, 0);
    shackleGroup.add(leftLeg);
    shackleGroup.add(rightLeg);

    // C) Mechanical Rotating Key Cylinder Assembly in lock face
    const cylinderCasingGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.2, 32);
    const cylinderCasingMat = new THREE.MeshStandardMaterial({ color: 0x090d16, metalness: 0.9, roughness: 0.1 });
    const cylinderCasing = new THREE.Mesh(cylinderCasingGeo, cylinderCasingMat);
    cylinderCasing.rotation.x = Math.PI / 2;
    cylinderCasing.position.set(0, -0.35, 0.61);
    lockGroup.add(cylinderCasing);

    // The rotating key tumbler disc
    const tumblerGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.22, 32);
    const tumblerMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.95, roughness: 0.15, envMap: envTexture });
    const tumblerMesh = new THREE.Mesh(tumblerGeo, tumblerMat);
    tumblerMesh.rotation.x = Math.PI / 2;
    tumblerMesh.position.set(0, -0.35, 0.63);
    lockGroup.add(tumblerMesh);
    cylinderRef.current = tumblerMesh;

    // Dark keyhole slit inside tumbler
    const slitGeo = new THREE.BoxGeometry(0.12, 0.46, 0.25);
    const slitMat = new THREE.MeshBasicMaterial({ color: 0x010204 });
    const slitMesh = new THREE.Mesh(slitGeo, slitMat);
    slitMesh.position.set(0, 0, 0.02);
    tumblerMesh.add(slitMesh);

    // 5. Ambient Floating Cinema Dust Motes
    const moteCount = 250;
    const moteGeo = new THREE.BufferGeometry();
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 18;
      motePos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({ size: 0.06, color: 0xa5b4fc, transparent: true, opacity: 0.45 });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // 6. Animation & Camera Dolly Loop
    let animId: number;
    const startTime = performance.now();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = (performance.now() - startTime) * 0.001;

      if (!isUnlocking) {
        // Subtle cinematic film camera floating and dollying towards center
        if (cameraRef.current) {
          cameraRef.current.position.x += (Math.sin(time * 0.4) * 0.8 - cameraRef.current.position.x) * 0.02;
          cameraRef.current.position.y += (Math.cos(time * 0.5) * 0.4 - cameraRef.current.position.y) * 0.02;
          cameraRef.current.lookAt(0, -0.35, 0);
        }
        // Heavy lock subtle suspension sway
        lockGroup.rotation.y = Math.sin(time * 0.7) * 0.15;
        lockGroup.rotation.z = Math.cos(time * 0.5) * 0.03;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Synchronous cryptographic boot progress
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const step = Math.floor(Math.random() * 7) + 3;
        const next = Math.min(prev + step, 100);

        if (next >= 35 && next < 75) setStatusText("VERIFYING_HARDENED_LATTICE_INTEGRITY...");
        if (next >= 75 && next < 99) setStatusText("DISENGAGING_PHYSICAL_TUMBLERS // 99%");
        if (next === 100) {
          setStatusText("VAULT_UNLOCKED // SYSTEM_READY");
          triggerCinematicUnlock();
        }
        return next;
      });
    }, 105);

    return () => clearInterval(interval);
  }, []);

  const triggerCinematicUnlock = () => {
    setIsUnlocking(true);
    const tl = gsap.timeline();

    // Step 1: Key Cylinder mechanically rotates 90 degrees with tactile snap
    if (cylinderRef.current) {
      tl.to(cylinderRef.current.rotation, { z: -Math.PI / 2, duration: 0.35, ease: "power4.out" });
    }

    // Step 2: Internal ignition glow shoots out from unlocked cylinder
    if (innerLightRef.current) {
      tl.to(innerLightRef.current, { intensity: 180, distance: 35, duration: 0.4 }, "-=0.1");
    }

    // Step 3: Heavy Chrome Shackle pops straight up with intense mechanical recoil physics
    if (shackleGroupRef.current) {
      tl.to(shackleGroupRef.current.position, { y: 2.35, duration: 0.45, ease: "back.out(3.5)" }, "-=0.2")
        .to(shackleGroupRef.current.rotation, { y: Math.PI * 0.45, duration: 0.4, ease: "power2.out" }, "-=0.1");
    }

    // Step 4: Camera performs dynamic movie dolly-forward into the glowing vault core as screen dissolves
    if (cameraRef.current && lockGroupRef.current) {
      tl.to(lockGroupRef.current.rotation, { y: -0.2, x: 0.3, duration: 0.8, ease: "power2.out" }, "-=0.4")
        .to(cameraRef.current.position, { z: 1.2, y: -0.3, duration: 1.1, ease: "expo.inOut" }, "-=0.5")
        .to(containerRef.current, { opacity: 0, duration: 0.7, ease: "power2.inOut", onComplete: () => setIsFinished(true) }, "-=0.6");
    }
  };

  const handleSkip = () => {
    setIsFinished(true);
  };

  if (isFinished) return null;

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 99999,
        background: "radial-gradient(circle at center, #080d1a 0%, #010206 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "40px 28px",
        overflow: "hidden",
        pointerEvents: "auto",
        transition: "opacity 0.7s ease",
      }}
    >
      {/* Top Film Banner */}
      <div style={{ zIndex: 10, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "6px 18px", borderRadius: "999px", background: "rgba(255, 255, 255, 0.05)", border: "1px solid rgba(255, 255, 255, 0.15)", color: "#e2e8f0", fontFamily: "var(--font-mono)", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.15em" }}>
          <Terminal size={14} color="var(--cyan-neon)" />
          <span>SECURE HARDWARE ENCLAVE // PROPRIETARY BOOT</span>
        </div>
      </div>

      {/* WebGL 3D Realistic Cinema Padlock Container */}
      <div
        ref={webglContainerRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 1,
        }}
      />

      {/* Retro-Futuristic Terminal Progress Console */}
      <div style={{ zIndex: 10, width: "100%", maxWidth: "540px", display: "flex", flexDirection: "column", gap: "14px", background: "rgba(4, 7, 16, 0.85)", backdropFilter: "blur(16px)", padding: "22px 26px", borderRadius: "16px", border: `1px solid ${isUnlocking ? "var(--emerald-neon)" : "rgba(255,255,255,0.15)"}`, boxShadow: "0 25px 60px rgba(0,0,0,0.9)" }}>
        
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: isUnlocking ? "var(--emerald-neon)" : "#00ff66", fontWeight: 700, display: "flex", alignItems: "center", gap: "8px", textShadow: isUnlocking ? "0 0 12px var(--emerald-neon)" : "0 0 8px rgba(0, 255, 102, 0.5)" }}>
            {isUnlocking ? <Unlock size={16} color="var(--emerald-neon)" /> : <Lock size={16} color="#00ff66" />}
            <span>&gt; {statusText}</span>
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "1.1rem", fontWeight: 900, color: "#ffffff" }}>
            {progress}%
          </span>
        </div>

        {/* Outer Progress Track */}
        <div style={{ width: "100%", height: "6px", background: "rgba(255, 255, 255, 0.1)", borderRadius: "4px", overflow: "hidden", position: "relative" }}>
          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              background: isUnlocking 
                ? "linear-gradient(90deg, #00f3ff 0%, #00ff7b 100%)" 
                : "linear-gradient(90deg, #3a86ff 0%, #00ff66 100%)",
              boxShadow: "0 0 18px rgba(0, 255, 102, 0.8)",
              transition: "width 0.14s ease",
            }}
          />
        </div>
      </div>

      {/* Skip Intro Button */}
      <button
        onClick={handleSkip}
        style={{
          position: "absolute",
          bottom: "28px",
          right: "28px",
          zIndex: 20,
          background: "rgba(255, 255, 255, 0.05)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          color: "var(--text-secondary)",
          fontFamily: "var(--font-mono)",
          fontSize: "0.75rem",
          padding: "8px 18px",
          borderRadius: "999px",
          cursor: "pointer",
          transition: "all 0.2s ease",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.color = "#ffffff"; e.currentTarget.style.borderColor = "var(--cyan-neon)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.2)"; }}
      >
        SKIP INTRO ▶
      </button>

    </div>
  );
}

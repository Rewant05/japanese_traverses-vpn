"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface HeroGlobeProps {
  isShieldActive?: boolean;
}

export default function HeroGlobe({ isShieldActive = false }: HeroGlobeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shieldMeshRef = useRef<THREE.Mesh | null>(null);
  const atmosphereRef = useRef<THREE.Mesh | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    // Camera positioned for optimal balance and visibility at 100% zoom
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.z = 17.5;
    camera.position.y = 0.5;
    camera.position.x = 0;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Master Rotation Group - Centered and lifted up
    const masterGroup = new THREE.Group();
    masterGroup.position.y = 0.5;
    masterGroup.position.x = -0.2;
    scene.add(masterGroup);

    const earthGroup = new THREE.Group();
    masterGroup.add(earthGroup);

    // 2. Procedural Authentic Earth Continents Texture (1024x512 Canvas)
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      // Dark Deep Ocean background
      ctx.fillStyle = "#030816";
      ctx.fillRect(0, 0, 1024, 512);

      // Helper to convert lat/lon to canvas coordinates
      const toX = (lon: number) => ((lon + 180) / 360) * 1024;
      const toY = (lat: number) => ((90 - lat) / 180) * 512;

      // Realistic continent landmass approximations
      const continents = [
        // North America
        { minLat: 15, maxLat: 72, minLon: -168, maxLon: -52, centerLat: 45, centerLon: -100 },
        // South America
        { minLat: -56, maxLat: 13, minLon: -82, maxLon: -34, centerLat: -20, centerLon: -60 },
        // Europe
        { minLat: 36, maxLat: 71, minLon: -10, maxLon: 45, centerLat: 52, centerLon: 15 },
        // Africa
        { minLat: -35, maxLat: 37, minLon: -18, maxLon: 52, centerLat: 2, centerLon: 20 },
        // Asia
        { minLat: 8, maxLat: 75, minLon: 35, maxLon: 145, centerLat: 45, centerLon: 90 },
        // Australia & Oceania
        { minLat: -45, maxLat: -10, minLon: 112, maxLon: 155, centerLat: -25, centerLon: 134 },
      ];

      // Draw cybernetic digital dot grid for realistic land masses
      for (let x = 4; x < 1024; x += 8) {
        for (let y = 4; y < 512; y += 8) {
          const lon = (x / 1024) * 360 - 180;
          const lat = 90 - (y / 512) * 180;

          // Check if coordinate lands in a continent
          let inLand = false;
          for (const c of continents) {
            if (lat >= c.minLat && lat <= c.maxLat && lon >= c.minLon && lon <= c.maxLon) {
              const distLat = Math.abs(lat - c.centerLat) / ((c.maxLat - c.minLat) / 2);
              const distLon = Math.abs(lon - c.centerLon) / ((c.maxLon - c.minLon) / 2);
              const shape = Math.pow(distLat, 2) + Math.pow(distLon, 2) + Math.sin(lon * 0.2) * 0.15 + Math.cos(lat * 0.3) * 0.15;
              if (shape <= 1.15) {
                inLand = true;
                break;
              }
            }
          }

          if (inLand) {
            ctx.fillStyle = Math.abs(lat) < 22 ? "#00ff7b" : "#00f3ff";
            ctx.globalAlpha = 0.85;
            ctx.beginPath();
            ctx.arc(x, y, 2.2, 0, Math.PI * 2);
            ctx.fill();
          } else if (Math.random() < 0.05) {
            // Faded deep sea routing buoys
            ctx.fillStyle = "#1e3a8a";
            ctx.globalAlpha = 0.3;
            ctx.fillRect(x, y, 1.5, 1.5);
          }
        }
      }

      // Draw glowing continent coastline halos
      ctx.strokeStyle = "rgba(0, 243, 255, 0.18)";
      ctx.lineWidth = 3;
      continents.forEach((c) => {
        ctx.beginPath();
        ctx.ellipse(toX(c.centerLon), toY(c.centerLat), ((c.maxLon - c.minLon) / 2) * 2.8, ((c.maxLat - c.minLat) / 2) * 2.8, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
    }

    const earthTexture = new THREE.CanvasTexture(canvas);

    // 3. Actual 3D Earth Globe Mesh (Solid Sphere with Land Texture)
    const earthRadius = 4.2;
    const earthGeo = new THREE.SphereGeometry(earthRadius, 64, 64);
    const earthMat = new THREE.MeshBasicMaterial({
      map: earthTexture,
      transparent: false,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    earthGroup.add(earthMesh);

    // 4. Outer Atmospheric Blue Halo (Fresnel Glow)
    const atmosGeo = new THREE.SphereGeometry(earthRadius * 1.05, 64, 64);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: 0x00a8ff,
      transparent: true,
      opacity: 0.15,
      side: THREE.BackSide,
    });
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    earthGroup.add(atmosMesh);
    atmosphereRef.current = atmosMesh;

    // 5. Real-World Major Server Hubs & Cities
    const hubs = [
      { name: "New York", lat: 40.7128, lon: -74.006, color: 0x00ff7b },
      { name: "London", lat: 51.5074, lon: -0.1278, color: 0x00f3ff },
      { name: "Zurich", lat: 47.3769, lon: 8.5417, color: 0x00ff7b },
      { name: "Tokyo", lat: 35.6762, lon: 139.6503, color: 0xb54eff },
      { name: "Singapore", lat: 1.3521, lon: 103.8198, color: 0x00f3ff },
      { name: "Sydney", lat: -33.8688, lon: 151.2093, color: 0x00ff7b },
      { name: "San Francisco", lat: 37.7749, lon: -122.4194, color: 0x00f3ff },
      { name: "São Paulo", lat: -23.5505, lon: -46.6333, color: 0xb54eff },
    ];

    const latLongToVector3 = (lat: number, lon: number, r: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
    };

    hubs.forEach((hub) => {
      const pos = latLongToVector3(hub.lat, hub.lon, earthRadius + 0.05);

      // Glowing city point
      const cityGeo = new THREE.SphereGeometry(0.09, 16, 16);
      const cityMat = new THREE.MeshBasicMaterial({ color: hub.color });
      const cityMesh = new THREE.Mesh(cityGeo, cityMat);
      cityMesh.position.copy(pos);
      earthGroup.add(cityMesh);

      // Orbital halo ring around city
      const ringGeo = new THREE.RingGeometry(0.14, 0.2, 16);
      const ringMat = new THREE.MeshBasicMaterial({ color: hub.color, side: THREE.DoubleSide, transparent: true, opacity: 0.6 });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.copy(pos.clone().multiplyScalar(1.01));
      ringMesh.lookAt(new THREE.Vector3(0, 0, 0));
      earthGroup.add(ringMesh);
    });

    // 6. Transcontinental Data High-Speed Arcs
    const connections: [number, number][] = [
      [0, 1], // NYC -> London
      [1, 2], // London -> Zurich
      [2, 3], // Zurich -> Tokyo
      [3, 4], // Tokyo -> Singapore
      [4, 5], // Singapore -> Sydney
      [6, 0], // SF -> NYC
      [6, 3], // SF -> Tokyo
      [0, 7], // NYC -> São Paulo
    ];

    connections.forEach(([fromIdx, toIdx]) => {
      const h1 = hubs[fromIdx];
      const h2 = hubs[toIdx];
      const p1 = latLongToVector3(h1.lat, h1.lon, earthRadius);
      const p2 = latLongToVector3(h2.lat, h2.lon, earthRadius);

      const mid = p1.clone().add(p2).multiplyScalar(0.5);
      const dist = p1.distanceTo(p2);
      mid.normalize().multiplyScalar(earthRadius + dist * 0.32);

      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
      const points = curve.getPoints(50);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
      const lineMat = new THREE.LineBasicMaterial({ color: 0x00f3ff, transparent: true, opacity: 0.65 });
      const arc = new THREE.Line(lineGeo, lineMat);
      earthGroup.add(arc);
    });

    // 7. Reactive Quantum Forcefield Armor (Activated State)
    const shieldGeo = new THREE.IcosahedronGeometry(4.7, 3);
    const shieldMat = new THREE.MeshBasicMaterial({
      color: 0x00ff7b,
      wireframe: true,
      transparent: true,
      opacity: isShieldActive ? 0.35 : 0,
    });
    const shieldMesh = new THREE.Mesh(shieldGeo, shieldMat);
    earthGroup.add(shieldMesh);
    shieldMeshRef.current = shieldMesh;

    // 8. Mouse Physics for Smooth Rotation
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0.1;
    let targetRotationY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      mouseX = x * 0.6;
      mouseY = y * 0.4;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // 9. Animation Loop
    let animationFrameId: number;
    const startTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = (performance.now() - startTime) * 0.001;

      // Steady realistic Earth rotation
      earthGroup.rotation.y += 0.003;
      earthGroup.rotation.x = Math.sin(time * 0.3) * 0.05;

      // Mouse interactive tilting
      targetRotationY += (mouseX - targetRotationY) * 0.06;
      targetRotationX += (mouseY - targetRotationX) * 0.06;
      masterGroup.rotation.y = targetRotationY;
      masterGroup.rotation.x = targetRotationX;

      // Shield forcefield animation
      if (shieldMeshRef.current) {
        const mat = shieldMeshRef.current.material as THREE.MeshBasicMaterial;
        if (mat.opacity > 0) {
          const pulse = Math.sin(time * 5) * 0.12 + 0.3;
          mat.opacity = pulse;
          shieldMeshRef.current.rotation.y -= 0.006;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Sync reactive shield toggle
  useEffect(() => {
    if (shieldMeshRef.current) {
      (shieldMeshRef.current.material as THREE.MeshBasicMaterial).opacity = isShieldActive ? 0.4 : 0;
    }
  }, [isShieldActive]);

  return (
    <div 
      ref={containerRef} 
      style={{
        width: "100%",
        height: "100%",
        minHeight: "540px",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "visible"
      }}
    >
      {/* Subtle minimalist coordinate indicator at bottom center */}
      <div style={{
        position: "absolute",
        bottom: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        background: "var(--glass-bg)",
        backdropFilter: "blur(10px)",
        border: `1px solid ${isShieldActive ? "var(--emerald-neon)" : "var(--glass-border-cyan)"}`,
        padding: "6px 18px",
        borderRadius: "999px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        fontSize: "0.75rem",
        color: "#cbd5e1",
        fontFamily: "var(--font-mono)",
        pointerEvents: "none",
        whiteSpace: "nowrap",
        zIndex: 5,
        transition: "all 0.3s ease"
      }}>
        <span className="radar-dot" style={{ width: "7px", height: "7px", background: isShieldActive ? "var(--emerald-neon)" : "var(--cyan-neon)" }} />
        <span>GLOBAL MATRIX: <strong style={{ color: isShieldActive ? "var(--emerald-neon)" : "var(--cyan-neon)" }}>{isShieldActive ? "QUANTUM SHIELD ON" : "REAL-TIME TELEMETRY"}</strong></span>
      </div>
    </div>
  );
}

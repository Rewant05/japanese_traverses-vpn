"use client";

import React, { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import { Shield, Globe, Zap, ChevronUp, Radio, Sparkles } from "lucide-react";

export default function GlobeScrollNavigator() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState<"architecture" | "network" | "pricing" | "top">("architecture");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const shieldMeshRef = useRef<THREE.Mesh | null>(null);

  // 1. Scroll tracking and active section telemetry
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);

      // Show floating navigator once user scrolls past hero section
      if (scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      // Determine active webpage section for AI Guide feedback
      const archEl = document.getElementById("features");
      const netEl = document.getElementById("network");
      const priceEl = document.getElementById("pricing");

      if (priceEl && scrollY >= priceEl.offsetTop - 350) {
        setActiveSection("pricing");
      } else if (netEl && scrollY >= netEl.offsetTop - 350) {
        setActiveSection("network");
      } else if (archEl && scrollY >= archEl.offsetTop - 350) {
        setActiveSection("architecture");
      } else {
        setActiveSection("top");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. Three.js Mini-Globe Navigation Engine
  useEffect(() => {
    if (!canvasContainerRef.current) return;
    const container = canvasContainerRef.current;

    const scene = new THREE.Scene();
    const width = 120;
    const height = 120;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.z = 13.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Procedural Continents Texture for Mini Guide Earth
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#040814";
      ctx.fillRect(0, 0, 512, 256);
      for (let x = 2; x < 512; x += 6) {
        for (let y = 2; y < 256; y += 6) {
          const lon = (x / 512) * 360 - 180;
          const lat = 90 - (y / 256) * 180;
          // Simple continental clusters
          if ((lat > 15 && lat < 70 && lon > -160 && lon < -60) || // N America
              (lat > -50 && lat < 10 && lon > -80 && lon < -35) || // S America
              (lat > -35 && lat < 70 && lon > -15 && lon < 150))   // Eurasia & Africa
          {
            ctx.fillStyle = "#00f3ff";
            ctx.beginPath();
            ctx.arc(x, y, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
    const texture = new THREE.CanvasTexture(canvas);

    // Solid Earth sphere
    const earthGeo = new THREE.SphereGeometry(3.5, 32, 32);
    const earthMat = new THREE.MeshBasicMaterial({ map: texture });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    group.add(earth);

    // Reactive Shield Halo around mini guide globe
    const shieldGeo = new THREE.IcosahedronGeometry(4.0, 2);
    const shieldMat = new THREE.MeshBasicMaterial({
      color: 0x00ff7b,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const shield = new THREE.Mesh(shieldGeo, shieldMat);
    group.add(shield);
    shieldMeshRef.current = shield;

    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      group.rotation.y += 0.01;
      group.rotation.x = Math.sin(Date.now() * 0.001) * 0.1;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Sync shield aura color to active section
  useEffect(() => {
    if (shieldMeshRef.current) {
      const mat = shieldMeshRef.current.material as THREE.MeshBasicMaterial;
      if (activeSection === "architecture") {
        mat.color.setHex(0x00ff7b); // Emerald Quantum
      } else if (activeSection === "network") {
        mat.color.setHex(0x00f3ff); // Neon Cyan Node
      } else if (activeSection === "pricing") {
        mat.color.setHex(0xb54eff); // Ultraviolet Premium
      }
    }
  }, [activeSection]);

  const scrollToSection = (id: string) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(id);
      if (el) {
        window.scrollTo({ top: el.offsetTop - 100, behavior: "smooth" });
      }
    }
  };

  const getGuideTelemetry = () => {
    switch (activeSection) {
      case "architecture":
        return { text: "GUIDE: Observing Kyber-768 Lattice Armor", color: "var(--emerald-neon)", icon: <Shield size={14} color="var(--emerald-neon)" /> };
      case "network":
        return { text: "GUIDE: Tracking 6,500+ Low-Latency Nodes", color: "var(--cyan-neon)", icon: <Globe size={14} color="var(--cyan-neon)" /> };
      case "pricing":
        return { text: "GUIDE: Matrix Access & Tier Validation", color: "var(--violet-neon)", icon: <Sparkles size={14} color="var(--violet-neon)" /> };
      default:
        return { text: "GUIDE: Traversing Cyberspace Gateway", color: "#00ff66", icon: <Radio size={14} color="#00ff66" /> };
    }
  };

  const telemetry = getGuideTelemetry();

  return (
    <div
      className="scroll-navigator-wrapper"
      style={{
        position: "fixed",
        right: "32px",
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 900,
        display: isVisible ? "flex" : "none",
        flexDirection: "column",
        alignItems: "center",
        gap: "14px",
        pointerEvents: "auto",
        transition: "opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        opacity: isVisible ? 1 : 0,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Laser Line Section */}
      <div style={{ width: "2px", height: "60px", background: "rgba(255, 255, 255, 0.1)", position: "relative", overflow: "hidden", borderRadius: "2px" }}>
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: `${Math.min(scrollProgress * 2, 100)}%`, background: "linear-gradient(180deg, var(--cyan-neon) 0%, var(--emerald-neon) 100%)", boxShadow: "0 0 10px var(--cyan-glow)" }} />
      </div>

      {/* Floating Orbital Globe Guide Beacon */}
      <div
        style={{
          width: "128px",
          height: "128px",
          borderRadius: "50%",
          background: "rgba(8, 13, 26, 0.85)",
          backdropFilter: "blur(16px)",
          border: `2px solid ${telemetry.color}`,
          boxShadow: `0 10px 30px rgba(0,0,0,0.8), 0 0 25px ${telemetry.color}55`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          cursor: "pointer",
          transition: "all 0.3s ease",
          transform: isHovered ? "scale(1.06)" : "scale(1)",
        }}
        onClick={() => setIsHovered(!isHovered)}
      >
        {/* WebGL 3D Globe Canvas Container */}
        <div ref={canvasContainerRef} style={{ width: "120px", height: "120px", pointerEvents: "none" }} />

        {/* Pulsing Outer Radar Ring */}
        <div style={{ position: "absolute", top: "-6px", left: "-6px", right: "-6px", bottom: "-6px", borderRadius: "50%", border: "1px dashed rgba(255, 255, 255, 0.2)", animation: "spin 20s linear infinite", pointerEvents: "none" }} />

        {/* Floating Telemetry Toast Label (Expands out to the left) */}
        <div
          style={{
            position: "absolute",
            right: "145px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(6, 10, 22, 0.95)",
            backdropFilter: "blur(20px)",
            border: `1px solid ${telemetry.color}`,
            padding: isHovered ? "16px 20px" : "10px 16px",
            borderRadius: "14px",
            boxShadow: "0 15px 35px rgba(0,0,0,0.9)",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            width: isHovered ? "260px" : "auto",
            whiteSpace: isHovered ? "normal" : "nowrap",
            transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {/* Active AI Guide Observation Status */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: telemetry.color, fontWeight: 700 }}>
            {telemetry.icon}
            <span>{telemetry.text}</span>
          </div>

          {/* Interactive Navigation Control Deck (Visible on Hover) */}
          {isHovered && (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", borderTop: "1px solid rgba(255, 255, 255, 0.1)", paddingTop: "10px", fontFamily: "var(--font-mono)", fontSize: "0.82rem" }}>
              <span style={{ color: "var(--text-dim)", fontSize: "0.7rem", letterSpacing: "0.08em" }}>NAVIGATION WAYPOINTS // CLICK TO ENGAGE:</span>
              
              <button
                onClick={() => scrollToSection("features")}
                style={{ background: activeSection === "architecture" ? "rgba(0, 255, 123, 0.15)" : "transparent", border: "1px solid rgba(255,255,255,0.1)", padding: "8px 12px", borderRadius: "6px", color: activeSection === "architecture" ? "var(--emerald-neon)" : "#e2e8f0", textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: 600 }}
              >
                <span>[01] ARCHITECTURE</span>
                {activeSection === "architecture" && <span className="radar-dot" style={{ background: "var(--emerald-neon)" }} />}
              </button>

              <button
                onClick={() => scrollToSection("network")}
                style={{ background: activeSection === "network" ? "rgba(0, 243, 255, 0.15)" : "transparent", border: "1px solid rgba(255,255,255,0.1)", padding: "8px 12px", borderRadius: "6px", color: activeSection === "network" ? "var(--cyan-neon)" : "#e2e8f0", textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: 600 }}
              >
                <span>[02] GLOBAL NODES</span>
                {activeSection === "network" && <span className="radar-dot" style={{ background: "var(--cyan-neon)" }} />}
              </button>

              <button
                onClick={() => scrollToSection("pricing")}
                style={{ background: activeSection === "pricing" ? "rgba(181, 78, 255, 0.15)" : "transparent", border: "1px solid rgba(255,255,255,0.1)", padding: "8px 12px", borderRadius: "6px", color: activeSection === "pricing" ? "var(--violet-neon)" : "#e2e8f0", textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: 600 }}
              >
                <span>[03] PRICING MATRIX</span>
                {activeSection === "pricing" && <span className="radar-dot" style={{ background: "var(--violet-neon)" }} />}
              </button>

              <button
                onClick={() => scrollToSection("top")}
                style={{ background: "rgba(255, 255, 255, 0.08)", border: "1px solid rgba(255,255,255,0.2)", padding: "8px 12px", borderRadius: "6px", color: "#ffffff", textAlign: "center", cursor: "pointer", marginTop: "4px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}
              >
                <ChevronUp size={16} />
                <span>RETURN TO GATEWAY TOP</span>
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Bottom Laser Line Section */}
      <div style={{ width: "2px", height: "80px", background: "rgba(255, 255, 255, 0.1)", position: "relative", overflow: "hidden", borderRadius: "2px" }}>
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: `${Math.max(0, (scrollProgress - 50) * 2)}%`, background: "linear-gradient(180deg, var(--emerald-neon) 0%, var(--violet-neon) 100%)", boxShadow: "0 0 10px var(--violet-glow)" }} />
      </div>

      <style jsx>{`
        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
        @media (max-width: 991px) {
          .scroll-navigator-wrapper {
            right: 14px !important;
          }
        }
        @media (max-width: 768px) {
          .scroll-navigator-wrapper {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}

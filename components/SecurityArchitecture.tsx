"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Lock, Cpu, Server, Zap, RefreshCw, Layers, EyeOff, Radio, Terminal } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  badge: string;
  description: string;
  accentColor: string;
  delay: number;
}

function TiltCard({ icon, title, badge, description, accentColor, delay }: FeatureCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8; // Max tilt 8 deg
    const rotateY = ((x - centerX) / centerX) * 8;

    if (cardRef.current) {
      cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    }

    setMousePos({ x, y });
  };

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="glass-panel feature-card"
      style={{
        padding: "36px",
        position: "relative",
        overflow: "hidden",
        transition: "transform 0.15s ease-out, box-shadow 0.4s ease, border-color 0.4s ease",
        borderColor: isHovered ? accentColor : "var(--glass-border)",
        boxShadow: isHovered ? `0 20px 45px rgba(0,0,0,0.7), 0 0 25px ${accentColor}40` : "0 15px 35px rgba(0,0,0,0.5)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: "24px",
        zIndex: 1,
      }}
    >
      {/* Spotlight cursor glow inside card */}
      {isHovered && (
        <div
          style={{
            position: "absolute",
            top: mousePos.y - 125,
            left: mousePos.x - 125,
            width: "250px",
            height: "250px",
            background: `radial-gradient(circle, ${accentColor}25 0%, transparent 70%)`,
            pointerEvents: "none",
            borderRadius: "50%",
            zIndex: -1,
            transition: "opacity 0.2s ease",
          }}
        />
      )}

      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "rgba(255, 255, 255, 0.05)",
              border: `1px solid ${accentColor}60`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 0 15px ${accentColor}30`,
            }}
          >
            {icon}
          </div>
          <span
            style={{
              fontSize: "0.7rem",
              fontFamily: "var(--font-mono)",
              padding: "5px 12px",
              borderRadius: "999px",
              background: "rgba(0, 0, 0, 0.4)",
              border: `1px solid ${accentColor}50`,
              color: accentColor,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {badge}
          </span>
        </div>

        <h3 style={{ fontSize: "1.45rem", fontWeight: 800, color: "#ffffff", marginBottom: "12px" }}>
          {title}
        </h3>

        <p style={{ fontSize: "1rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
          {description}
        </p>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "8px", paddingTop: "16px", borderTop: "1px solid rgba(255,255,255,0.05)", color: "var(--text-dim)", fontSize: "0.8rem", fontFamily: "var(--font-mono)" }}>
        <Terminal size={14} color={accentColor} />
        <span>VERIFIED PROTOCOL BY <strong style={{ color: "var(--text-primary)" }}>TRAVERSE LABS</strong></span>
      </div>
    </div>
  );
}

export default function SecurityArchitecture() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const features = [
    {
      icon: <Cpu size={28} color="var(--cyan-neon)" />,
      title: "Kyber-768 Post-Quantum Lattice",
      badge: "QUANTUM PROOF",
      description: "Traditional encryption will fall to quantum computing. We utilize advanced Kyber lattice algorithms to secure your tunnels against future quantum decrypted storage attacks today.",
      accentColor: "#00f3ff",
      delay: 0.1,
    },
    {
      icon: <Server size={28} color="var(--emerald-neon)" />,
      title: "100% Volatile RAM Disk-Free Vaults",
      badge: "ZERO LOG VERIFIED",
      description: "Our bare-metal servers operate purely on volatile RAM without hard disk storage. All operating instructions and relay routing logs instantly dissolve on power cycle or physical intrusion.",
      accentColor: "#00ff7b",
      delay: 0.2,
    },
    {
      icon: <Layers size={28} color="var(--violet-neon)" />,
      title: "Dynamic Multi-Hop Routing",
      badge: "DOUBLE SHIELDING",
      description: "Chain your encrypted connection through multiple autonomous server vaults situated across distinct geopolitical jurisdictions before reaching the open internet.",
      accentColor: "#b54eff",
      delay: 0.3,
    },
    {
      icon: <Zap size={28} color="var(--cyan-neon)" />,
      title: "Custom WireGuard+ Kernel Core",
      badge: "10 Gbps SPEED",
      description: "Engineered from scratch upon lightweight kernel WireGuard architecture, optimized with proprietary congestion-avoidance algorithms for seamless 4K streaming and low-latency gaming.",
      accentColor: "#00f3ff",
      delay: 0.4,
    },
    {
      icon: <Shield size={28} color="var(--crimson-neon)" />,
      title: "Atomic Instant Kill-Switch",
      badge: "0 PACKET LEAKS",
      description: "If an upstream network transition or Wi-Fi interference threatens tunnel stability, our atomic system firewall severs total network I/O in <0.5 milliseconds to guarantee zero packet leakage.",
      accentColor: "#ff2a6d",
      delay: 0.5,
    },
    {
      icon: <EyeOff size={28} color="var(--emerald-neon)" />,
      title: "DPI Obfuscation Stealth Armor",
      badge: "UNTRACEABLE",
      description: "Our packet camouflage layer masks encrypted VPN tunnels as standard HTTPS web traffic, effortlessly circumventing Deep Packet Inspection (DPI) and strict restrictive firewalls worldwide.",
      accentColor: "#00ff7b",
      delay: 0.6,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate Section Title
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Animate grid cards stagger
      const cards = gridRef.current?.querySelectorAll(".feature-card");
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 60, rotateX: 10 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            stagger: 0.15,
            duration: 0.9,
            ease: "power4.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 82%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={sectionRef} style={{ position: "relative", padding: "120px 0", background: "linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-secondary) 50%, var(--bg-primary) 100%)" }}>
      {/* Subtle Background Glow */}
      <div className="ambient-orb" style={{ width: "700px", height: "700px", background: "var(--violet-glow)", top: "40%", left: "50%", transform: "translate(-50%, -50%)", opacity: 0.25 }} />

      <div className="container">
        {/* Section Header */}
        <div ref={titleRef} style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto 80px auto", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", margin: "0 auto", padding: "6px 16px", borderRadius: "999px", background: "var(--glass-bg)", border: "1px solid var(--glass-border-violet)", fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--violet-neon)", fontWeight: 700 }}>
            <Lock size={14} />
            <span>UNCOMPROMISING ARCHITECTURE</span>
          </div>
          <h2 style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)", fontWeight: 900 }}>
            Engineered with <span className="text-gradient-violet">Military-Grade</span> Precision & Quantum Defended Core.
          </h2>
          <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
            Legacy VPN protocols were designed for yesterday&apos;s internet. Traverse VPN rebuilds the cryptographic stack from the bare-metal kernel upwards to withstand future quantum surveillance and censorship.
          </p>
        </div>

        {/* 3D Tilt Feature Grid */}
        <div
          ref={gridRef}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "32px",
            perspective: "1000px",
          }}
          className="features-grid"
        >
          {features.map((feat, i) => (
            <TiltCard key={i} {...feat} />
          ))}
        </div>

      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .features-grid {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
        }
      `}</style>
    </section>
  );
}

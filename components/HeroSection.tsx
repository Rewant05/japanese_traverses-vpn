"use client";

import React, { useState, useRef } from "react";
import { Terminal, ArrowRight, Shield, Zap } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import HeroGlobe from "./HeroGlobe";

export default function HeroSection() {
  const [isShieldActive, setIsShieldActive] = useState(false);

  // GSAP references
  const containerRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const actionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(terminalRef.current, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.7 })
      .fromTo(titleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9 }, "-=0.4")
      .fromTo(subRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.5")
      .fromTo(actionRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.5");
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef}
      style={{
        position: "relative",
        minHeight: "calc(100vh - 80px)",
        display: "flex",
        alignItems: "center",
        padding: "120px 0 80px 0",
        overflow: "visible",
        background: "radial-gradient(circle at 70% 50%, rgba(13, 27, 68, 0.55) 0%, rgba(3, 5, 10, 1) 100%)",
      }}
    >
      {/* Ambient Glows */}
      <div className="ambient-orb" style={{ width: "600px", height: "600px", background: "var(--cyan-glow)", top: "10%", left: "-5%", opacity: 0.2 }} />
      
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        
        <div className="hero-grid" style={{ display: "grid", gap: "24px", alignItems: "center" }}>
          
          {/* Left Column: Uncluttered, Breathable Retro-Cyber / Terminal Aesthetic */}
          <div style={{ display: "flex", flexDirection: "column", gap: "28px", maxWidth: "580px" }}>
            
            {/* Retro Green Phosphor Terminal Prompt */}
            <div ref={terminalRef} style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "#00ff66", letterSpacing: "0.12em", textShadow: "0 0 10px rgba(0, 255, 102, 0.5)", fontWeight: 700 }}>
              <Terminal size={15} color="#00ff66" />
              <span>&gt; TRAVERSE.OS // LATTICE_VERIFIED_1984</span>
              <span className="retro-blink" style={{ width: "8px", height: "15px", background: "#00ff66", display: "inline-block", boxShadow: "0 0 8px #00ff66" }} />
            </div>

            {/* Iconic Retro-Cyberpunk Headline */}
            <h1 ref={titleRef} style={{ fontSize: "clamp(2.8rem, 5.8vw, 4.6rem)", fontWeight: 950, lineHeight: 1.05, letterSpacing: "-0.04em", margin: 0, fontFamily: "var(--font-heading)" }}>
              <span style={{ display: "block", color: "#f8fafc", textShadow: "0 4px 24px rgba(255, 255, 255, 0.18)" }}>
                THE CYBERSPACE
              </span>
              <span style={{ 
                display: "block", 
                background: "linear-gradient(135deg, #00f3ff 0%, #ff007f 55%, #ffde00 100%)", 
                WebkitBackgroundClip: "text", 
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 0 30px rgba(255, 0, 127, 0.4))",
                marginTop: "6px",
                textTransform: "uppercase"
              }}>
                GATEWAY.
              </span>
            </h1>

            {/* Minimalist Breathable Subtitle */}
            <p ref={subRef} style={{ fontSize: "1.2rem", color: "var(--text-secondary)", lineHeight: 1.6, margin: 0, fontFamily: "var(--font-body)" }}>
              Bypass global surveillance and network checkpoints with mathematically impervious post-quantum cryptography. Engineered for high-speed digital drift.
            </p>

            {/* Uncluttered Retro Action Buttons */}
            <div ref={actionRef} style={{ display: "flex", gap: "18px", alignItems: "center", flexWrap: "wrap", marginTop: "8px" }}>
              
              <a 
                href="#pricing" 
                className="retro-btn-primary"
                style={{
                  padding: "16px 38px",
                  fontSize: "1.05rem",
                  fontWeight: 900,
                  fontFamily: "var(--font-mono)",
                  textDecoration: "none",
                  color: "#05060d",
                  background: "linear-gradient(90deg, var(--cyan-neon) 0%, #00ff7b 100%)",
                  borderRadius: "6px",
                  border: "2px solid #ffffff",
                  boxShadow: "0 0 25px rgba(0, 243, 255, 0.6), 4px 4px 0px #00ff7b",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  textTransform: "uppercase",
                  transition: "all 0.2s ease"
                }}
              >
                <span>[ INIT_SHIELD ]</span>
                <ArrowRight size={18} strokeWidth={3} />
              </a>

              {/* Clean Retro Demo Toggle */}
              <button
                onClick={() => setIsShieldActive(!isShieldActive)}
                style={{
                  padding: "16px 28px",
                  borderRadius: "6px",
                  background: isShieldActive ? "rgba(0, 255, 123, 0.18)" : "transparent",
                  border: `2px solid ${isShieldActive ? "var(--emerald-neon)" : "var(--cyan-neon)"}`,
                  color: isShieldActive ? "var(--emerald-neon)" : "var(--cyan-neon)",
                  fontFamily: "var(--font-mono)",
                  fontWeight: 800,
                  fontSize: "0.95rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  textTransform: "uppercase",
                  boxShadow: isShieldActive ? "0 0 25px rgba(0, 255, 123, 0.4), 3px 3px 0px var(--emerald-neon)" : "3px 3px 0px var(--cyan-neon)",
                  transition: "all 0.2s ease",
                }}
              >
                <Shield size={17} fill={isShieldActive ? "var(--emerald-neon)" : "transparent"} />
                <span>{isShieldActive ? "[ SHIELD_ENGAGED ]" : "[ ENGAGE_DEMO ]"}</span>
              </button>
            </div>

            {/* Subtle retro system feedback line */}
            {isShieldActive && (
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "var(--emerald-neon)", display: "flex", alignItems: "center", gap: "8px", marginTop: "4px" }}>
                <span className="radar-dot" style={{ width: "7px", height: "7px", background: "var(--emerald-neon)" }} />
                <span>STATUS: TUNNEL_ACTIVE // ENCRYPTION: KYBER-768 // ZURICH_VAULT</span>
              </div>
            )}

          </div>

          {/* Right Column: Untethered, Untouched Perfection - The 3D Earth Globe */}
          <div className="globe-column" style={{ width: "100%", minHeight: "560px", position: "relative" }}>
            <HeroGlobe isShieldActive={isShieldActive} />
          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes retroBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .retro-blink {
          animation: retroBlink 1s infinite;
        }
        .retro-btn-primary:hover {
          transform: translate(-2px, -2px);
          box-shadow: 0 0 35px var(--cyan-glow), 6px 6px 0px var(--emerald-neon) !important;
        }
        @media (min-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr 1fr !important;
            align-items: center !important;
          }
          .globe-column {
            margin-top: -40px !important;
            margin-left: -20px !important;
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
          }
        }
        @media (max-width: 1200px) and (min-width: 992px) {
          .globe-column {
            min-height: 500px !important;
            margin-top: -20px !important;
            margin-left: -10px !important;
          }
        }
        @media (max-width: 991px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
          .globe-column {
            min-height: 460px !important;
            margin-top: 10px !important;
            margin-left: 0 !important;
          }
        }
        @media (max-width: 768px) {
          .globe-column {
            min-height: 380px !important;
            margin-top: 10px !important;
          }
        }
      `}</style>
    </section>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { Shield, Lock, Menu, X, ArrowRight, Sparkles } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      style={{ 
        position: "fixed", 
        top: "16px", 
        left: 0, 
        right: 0, 
        width: "100%", 
        zIndex: 1000, 
        display: "flex", 
        justifyContent: "center", 
        padding: "0 20px", 
        pointerEvents: "none" 
      }}
    >
      {/* Floating Glassmorphic Navigation Island */}
      <nav
        style={{
          pointerEvents: "auto",
          width: "100%",
          maxWidth: "1240px",
          height: "64px",
          padding: "0 24px",
          borderRadius: "999px",
          background: isScrolled ? "rgba(6, 10, 22, 0.92)" : "rgba(10, 15, 30, 0.7)",
          backdropFilter: "blur(20px)",
          border: isScrolled ? "1px solid var(--cyan-neon)" : "1px solid rgba(0, 243, 255, 0.25)",
          boxShadow: isScrolled 
            ? "0 10px 35px rgba(0, 0, 0, 0.7), 0 0 25px rgba(0, 243, 255, 0.2) inset" 
            : "0 10px 30px rgba(0, 0, 0, 0.5), 0 0 15px rgba(255, 255, 255, 0.05) inset",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
          position: "relative"
        }}
      >
        {/* Left Brand Logo */}
        <a href="#" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none", flexShrink: 0 }}>
          <div 
            style={{ 
              width: "34px", 
              height: "34px", 
              borderRadius: "10px", 
              background: "linear-gradient(135deg, var(--cyan-neon) 0%, #a855f7 100%)", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              boxShadow: "0 0 15px var(--cyan-glow)" 
            }}
          >
            <Shield size={18} color="#05060d" strokeWidth={2.5} fill="#05060d" />
          </div>
          <span style={{ fontSize: "1.22rem", fontWeight: 900, letterSpacing: "-0.04em", fontFamily: "var(--font-heading)", color: "#ffffff", whiteSpace: "nowrap" }}>
            TRAVERSE <span className="text-gradient-cyan">VPN</span>
          </span>
        </a>

        {/* Center Desktop Links - Perfectly balanced with zero item collision */}
        <div 
          className="desktop-nav"
          style={{ 
            display: "none", 
            alignItems: "center", 
            gap: "36px", 
            margin: "0 20px" 
          }}
        >
          <a href="#features" className="nav-link">Features</a>
          <a href="#network" className="nav-link">Global Nodes</a>
          <a href="#features" className="nav-link">Architecture</a>
          <a href="#pricing" className="nav-link">Pricing</a>
        </div>

        {/* Right Action Button */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexShrink: 0 }}>
          <a 
            href="#pricing" 
            className="btn-neon-primary desktop-cta"
            style={{ 
              padding: "9px 24px", 
              fontSize: "0.88rem", 
              fontWeight: 800, 
              borderRadius: "999px",
              display: "none",
              alignItems: "center",
              gap: "8px"
            }}
          >
            <span>Get Traverse</span>
            <Sparkles size={14} />
          </a>

          {/* Mobile Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-toggle"
            aria-label="Toggle Navigation Menu"
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              color: "#ffffff",
              padding: "8px",
              borderRadius: "50%",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            {mobileMenuOpen ? <X size={22} color="var(--cyan-neon)" /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Glass Dropdown Menu */}
        {mobileMenuOpen && (
          <div 
            style={{ 
              position: "absolute", 
              top: "76px", 
              left: "0", 
              right: "0",
              width: "100%", 
              background: "rgba(8, 13, 26, 0.95)", 
              backdropFilter: "blur(24px)", 
              border: "1px solid var(--cyan-neon)", 
              borderRadius: "24px", 
              padding: "24px", 
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(0, 243, 255, 0.15)",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              zIndex: 1001
            }}
          >
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Features</a>
            <a href="#network" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Global Nodes</a>
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Architecture</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Pricing Matrix</a>
            
            <div style={{ height: "1px", background: "rgba(255, 255, 255, 0.1)", margin: "4px 0" }} />
            
            <a 
              href="#pricing" 
              onClick={() => setMobileMenuOpen(false)} 
              className="btn-neon-primary" 
              style={{ width: "100%", justifyContent: "center", padding: "14px", borderRadius: "999px" }}
            >
              <span>Get Traverse VPN</span>
              <ArrowRight size={16} />
            </a>
          </div>
        )}
      </nav>

      <style jsx>{`
        .nav-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.94rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          transition: all 0.2s ease;
          white-space: nowrap;
        }
        .nav-link:hover {
          color: #ffffff;
          text-shadow: 0 0 12px var(--cyan-glow);
        }
        .mobile-nav-link {
          color: #ffffff;
          text-decoration: none;
          font-size: 1.15rem;
          font-weight: 700;
          padding: 6px 4px;
          transition: color 0.2s ease;
        }
        .mobile-nav-link:hover {
          color: var(--cyan-neon);
        }
        @media (min-width: 860px) {
          .desktop-nav, .desktop-cta {
            display: flex !important;
          }
          .mobile-toggle {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}

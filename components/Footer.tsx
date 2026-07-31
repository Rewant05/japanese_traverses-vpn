"use client";

import React from "react";
import { Shield, Lock, Download, Share2, Code, MessageSquare } from "lucide-react";

export default function Footer() {
  const platforms = [
    { name: "Windows 10 / 11", desc: "64-bit & ARM64 installer", version: "v4.2.0 (Stable)" },
    { name: "macOS", desc: "Apple Silicon M1-M4 & Intel", version: "v4.2.0 (Universal)" },
    { name: "iOS / iPadOS", desc: "App Store download", version: "v4.1.8" },
    { name: "Android / Tablet", desc: "Google Play & direct APK", version: "v4.2.1" },
    { name: "Linux CLI", desc: "Debian, Ubuntu, Fedora repos", version: "v4.1.5-gnu" },
    { name: "Chrome / Brave", desc: "Lightweight proxy extension", version: "v3.9.0" },
  ];

  return (
    <footer style={{ background: "#03050a", borderTop: "1px solid var(--glass-border-cyan)", position: "relative", paddingTop: "80px", paddingBottom: "48px", overflow: "hidden" }}>
      
      {/* Platform Download Ecosystem Banner */}
      <div className="container" style={{ marginBottom: "80px" }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 16px", borderRadius: "999px", background: "var(--glass-bg)", border: "1px solid var(--glass-border)", fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--cyan-neon)", fontWeight: 700, marginBottom: "16px" }}>
            <Download size={14} />
            <span>UNIVERSAL PLATFORM SUPPORT</span>
          </div>
          <h3 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 900 }}>
            One Subscription. <span className="text-gradient-cyan">All Your Operating Systems.</span>
          </h3>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", marginTop: "8px" }}>
            Download dedicated Traverse native clients for seamless 10Gbps quantum protection on any device.
          </p>
        </div>

        {/* Platform Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          {platforms.map((plat, i) => (
            <div
              key={i}
              className="glass-panel-interactive"
              style={{
                padding: "20px 24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={() => alert(`Initiating secure download for ${plat.name}...`)}
            >
              <div>
                <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "#ffffff", fontFamily: "var(--font-heading)" }}>{plat.name}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "2px" }}>{plat.desc}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <span style={{ display: "inline-block", padding: "4px 10px", borderRadius: "8px", background: "rgba(0, 243, 255, 0.1)", border: "1px solid rgba(0, 243, 255, 0.3)", color: "var(--cyan-neon)", fontSize: "0.7rem", fontFamily: "var(--font-mono)", fontWeight: 700 }}>
                  {plat.version}
                </span>
                <div style={{ color: "var(--emerald-neon)", fontSize: "0.75rem", fontWeight: 700, marginTop: "6px", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "4px" }}>
                  <span>DOWNLOAD</span>
                  <Download size={12} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ height: "1px", background: "rgba(255, 255, 255, 0.08)", width: "100%", marginBottom: "60px" }} />

      {/* Main Footer Links */}
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "48px", marginBottom: "60px" }}>
          
          {/* Col 1: Brand info */}
          <div style={{ gridColumn: "span 2", minWidth: "260px" }}>
            <a href="#" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none", marginBottom: "16px" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: "linear-gradient(135deg, var(--cyan-neon) 0%, var(--violet-deep) 100%)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 15px var(--cyan-glow)" }}>
                <Shield size={20} color="#ffffff" strokeWidth={2.5} />
              </div>
              <span style={{ fontSize: "1.3rem", fontWeight: 900, letterSpacing: "-0.04em", fontFamily: "var(--font-heading)", color: "#ffffff" }}>
                TRAVERSE <span className="text-gradient-cyan">VPN</span>
              </span>
            </a>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.6, maxWidth: "340px", marginBottom: "24px" }}>
              Traverse VPN is pioneering next-generation post-quantum encryption and high-speed global routing infrastructure. Engineered by cybersecurity researchers and privacy advocates.
            </p>

            <div style={{ display: "flex", gap: "12px" }}>
              <a href="#" style={{ width: "40px", height: "40px", borderRadius: "10px", background: "var(--glass-bg)", border: "1px solid var(--glass-border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-secondary)", transition: "all 0.2s ease" }} aria-label="Social Feed">
                <Share2 size={18} />
              </a>
              <a href="#" style={{ width: "40px", height: "40px", borderRadius: "10px", background: "var(--glass-bg)", border: "1px solid var(--glass-border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-secondary)", transition: "all 0.2s ease" }} aria-label="Source Repositories">
                <Code size={18} />
              </a>
              <a href="#" style={{ width: "40px", height: "40px", borderRadius: "10px", background: "var(--glass-bg)", border: "1px solid var(--glass-border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-secondary)", transition: "all 0.2s ease" }} aria-label="Community Chat">
                <MessageSquare size={18} />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 style={{ fontSize: "0.9rem", fontWeight: 800, color: "#ffffff", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "20px" }}>
              INFRASTRUCTURE
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
              <li><a href="#network" className="footer-link">6,500+ Global Nodes</a></li>
              <li><a href="#network" className="footer-link">Live Server Status Matrix</a></li>
              <li><a href="#features" className="footer-link">10Gbps Dedicated Backbone</a></li>
              <li><a href="#features" className="footer-link">RAM-Only Bare Metal Vaults</a></li>
              <li><a href="#" className="footer-link">Speed Test Console</a></li>
            </ul>
          </div>

          {/* Col 3: Security & Protocols */}
          <div>
            <h4 style={{ fontSize: "0.9rem", fontWeight: 800, color: "#ffffff", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "20px" }}>
              CRYPTOGRAPHY
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
              <li><a href="#features" className="footer-link">Kyber-768 Lattice Armor</a></li>
              <li><a href="#features" className="footer-link">Custom WireGuard+ Kernel</a></li>
              <li><a href="#features" className="footer-link">Atomic Kill-Switch Protection</a></li>
              <li><a href="#features" className="footer-link">DPI Obfuscation Stealth</a></li>
              <li><a href="#" className="footer-link">Open Source Audit Reports</a></li>
            </ul>
          </div>

          {/* Col 4: Legal & Newsletter */}
          <div>
            <h4 style={{ fontSize: "0.9rem", fontWeight: 800, color: "#ffffff", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "20px" }}>
              SECURITY DISCLOSURES
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
              <li><a href="#" className="footer-link">Mathematically Proven No-Logs</a></li>
              <li><a href="#" className="footer-link">Transparency Warrant Canary</a></li>
              <li><a href="#" className="footer-link">Terms of Service & Privacy Policy</a></li>
              <li><a href="#" className="footer-link">Bug Bounty Program ($50,000 max)</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{ paddingTop: "32px", borderTop: "1px solid rgba(255, 255, 255, 0.05)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px", color: "var(--text-dim)", fontSize: "0.85rem", fontFamily: "var(--font-mono)" }}>
          <div>
            © 2026 Traverse VPN Inc. All rights reserved. Built with precision for digital autonomy.
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", color: "var(--text-secondary)" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><Lock size={14} color="var(--emerald-neon)" /> End-to-End Encrypted Tunnel Active</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.95rem;
          transition: color 0.2s ease;
        }
        .footer-link:hover {
          color: var(--cyan-neon);
          text-shadow: 0 0 8px var(--cyan-glow);
        }
      `}</style>
    </footer>
  );
}

"use client";

import React, { useState } from "react";
import { Check, Shield, Zap, Award, ArrowRight, Lock, HelpCircle } from "lucide-react";

export default function PricingMatrix() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual" | "twoYear">("twoYear");

  const pricingData = {
    monthly: {
      explorer: { price: "$12.95", period: "per month", billTotal: "Billed monthly ($12.95)" },
      pro: { price: "$16.95", period: "per month", billTotal: "Billed monthly ($16.95)" },
      syndicate: { price: "$29.95", period: "per month", billTotal: "Billed monthly ($29.95)" },
    },
    annual: {
      explorer: { price: "$5.49", period: "per month", billTotal: "Billed annually ($65.88) • SAVE 57%" },
      pro: { price: "$6.99", period: "per month", billTotal: "Billed annually ($83.88) • SAVE 59%" },
      syndicate: { price: "$14.99", period: "per month", billTotal: "Billed annually ($179.88) • SAVE 50%" },
    },
    twoYear: {
      explorer: { price: "$2.99", period: "per month", billTotal: "Billed every 2 years ($71.76) • SAVE 77%" },
      pro: { price: "$3.89", period: "per month", billTotal: "Billed every 2 years ($93.36) • SAVE 82% + 3 MO FREE" },
      syndicate: { price: "$9.99", period: "per month", billTotal: "Billed every 2 years ($239.76) • SAVE 66%" },
    },
  };

  const currentPrices = pricingData[billingCycle];

  return (
    <section id="pricing" style={{ position: "relative", padding: "120px 0", background: "linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-tertiary) 50%, var(--bg-primary) 100%)" }}>
      {/* Ambient Glows */}
      <div className="ambient-orb" style={{ width: "600px", height: "600px", background: "var(--cyan-glow)", top: "30%", right: "10%", opacity: 0.2 }} />
      
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: "center", maxWidth: "750px", margin: "0 auto 50px auto", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", margin: "0 auto", padding: "6px 16px", borderRadius: "999px", background: "var(--glass-bg)", border: "1px solid var(--glass-border-cyan)", fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--cyan-neon)", fontWeight: 700 }}>
            <Award size={14} />
            <span>30-DAY 100% MONEY-BACK GUARANTEE</span>
          </div>
          <h2 style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)", fontWeight: 900 }}>
            Choose Your <span className="text-gradient-cyan">Quantum Shield</span> Tier.
          </h2>
          <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
            Transparent pricing with zero hidden tracking or logging fees. Upgrade, downgrade, or cancel anytime instantly from your command console.
          </p>
        </div>

        {/* Billing Cycle Selector */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "60px" }}>
          <div style={{ background: "rgba(10, 14, 27, 0.9)", padding: "6px", borderRadius: "999px", border: "1px solid var(--glass-border)", display: "flex", gap: "6px", position: "relative" }}>
            
            <button
              onClick={() => setBillingCycle("monthly")}
              style={{
                padding: "10px 24px",
                borderRadius: "999px",
                background: billingCycle === "monthly" ? "rgba(255,255,255,0.15)" : "transparent",
                border: "none",
                color: billingCycle === "monthly" ? "#ffffff" : "var(--text-secondary)",
                fontWeight: 700,
                fontSize: "0.9rem",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              Monthly
            </button>

            <button
              onClick={() => setBillingCycle("annual")}
              style={{
                padding: "10px 24px",
                borderRadius: "999px",
                background: billingCycle === "annual" ? "rgba(255,255,255,0.15)" : "transparent",
                border: "none",
                color: billingCycle === "annual" ? "#ffffff" : "var(--text-secondary)",
                fontWeight: 700,
                fontSize: "0.9rem",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              1 Year
            </button>

            <button
              onClick={() => setBillingCycle("twoYear")}
              style={{
                padding: "10px 24px",
                borderRadius: "999px",
                background: billingCycle === "twoYear" ? "linear-gradient(90deg, var(--cyan-neon) 0%, #3a86ff 100%)" : "transparent",
                border: "none",
                color: billingCycle === "twoYear" ? "#05060d" : "var(--text-secondary)",
                fontWeight: 700,
                fontSize: "0.9rem",
                cursor: "pointer",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: billingCycle === "twoYear" ? "0 0 20px var(--cyan-glow)" : "none",
              }}
            >
              <span>2 Year PRO</span>
              <span style={{ background: "var(--emerald-neon)", color: "#05060d", fontSize: "0.65rem", padding: "2px 6px", borderRadius: "999px", fontWeight: 900, textTransform: "uppercase" }}>
                SAVE 82%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px", alignItems: "stretch" }}>
          
          {/* Tier 1: Explorer */}
          <div className="glass-panel" style={{ padding: "40px 32px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "28px" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <span style={{ fontSize: "1.3rem", fontWeight: 800, color: "#ffffff", fontFamily: "var(--font-heading)" }}>Explorer Tier</span>
                <Shield size={24} color="var(--text-dim)" />
              </div>
              
              <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "24px", minHeight: "40px" }}>
                Essential encryption and global bypass protection for casual browsers and digital nomads.
              </div>

              <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "6px" }}>
                <span style={{ fontSize: "3rem", fontWeight: 900, fontFamily: "var(--font-heading)", color: "#ffffff" }}>{currentPrices.explorer.price}</span>
                <span style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>{currentPrices.explorer.period}</span>
              </div>

              <div style={{ fontSize: "0.8rem", color: "var(--cyan-neon)", fontFamily: "var(--font-mono)", marginBottom: "32px", fontWeight: 600 }}>
                {currentPrices.explorer.billTotal}
              </div>

              <div style={{ height: "1px", background: "var(--glass-border)", marginBottom: "28px" }} />

              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "14px", fontSize: "0.95rem", color: "var(--text-secondary)" }}>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--emerald-neon)" /> <span>Connect up to <strong>5 devices</strong></span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--emerald-neon)" /> <span>Access all <strong>6,500+ servers</strong></span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--emerald-neon)" /> <span>Standard 10Gbps line speeds</span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--emerald-neon)" /> <span>Strict RAM zero-log architecture</span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--emerald-neon)" /> <span>Atomic Instant Kill Switch</span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px", opacity: 0.4 }}><Check size={18} color="var(--text-dim)" /> <span>Kyber Post-Quantum Encryption</span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px", opacity: 0.4 }}><Check size={18} color="var(--text-dim)" /> <span>Multi-Hop Double Shield routing</span></li>
              </ul>
            </div>

            <button className="btn-neon-outline" style={{ width: "100%", marginTop: "16px" }}>
              <span>Select Explorer</span>
              <ArrowRight size={18} />
            </button>
          </div>

          {/* Tier 2: QUANTUM PRO (RECOMMENDED) */}
          <div className="glass-panel" style={{ padding: "40px 32px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "28px", border: "2px solid var(--cyan-neon)", boxShadow: "0 0 35px var(--cyan-glow), 0 20px 40px rgba(0,0,0,0.6)", position: "relative", transform: "translateY(-8px)" }}>
            
            {/* Recommended Badge */}
            <div style={{ position: "absolute", top: "-14px", right: "32px", background: "linear-gradient(90deg, var(--cyan-neon) 0%, #3a86ff 100%)", color: "#05060d", fontSize: "0.75rem", fontFamily: "var(--font-heading)", fontWeight: 900, padding: "4px 14px", borderRadius: "999px", textTransform: "uppercase", letterSpacing: "0.08em", boxShadow: "0 0 15px var(--cyan-glow)" }}>
              MOST POPULAR / BEST VALUE
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <span style={{ fontSize: "1.45rem", fontWeight: 900, color: "#ffffff", fontFamily: "var(--font-heading)" }}>
                  Quantum Pro <span className="text-gradient-cyan">VIP</span>
                </span>
                <Zap size={26} color="var(--cyan-neon)" fill="var(--cyan-neon)" />
              </div>
              
              <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "24px", minHeight: "40px" }}>
                Our ultimate security suite powered by Kyber lattice encryption and unthrottled gaming pipelines.
              </div>

              <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "6px" }}>
                <span style={{ fontSize: "3.2rem", fontWeight: 900, fontFamily: "var(--font-heading)", color: "#ffffff" }}>{currentPrices.pro.price}</span>
                <span style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>{currentPrices.pro.period}</span>
              </div>

              <div style={{ fontSize: "0.85rem", color: "var(--emerald-neon)", fontFamily: "var(--font-mono)", marginBottom: "32px", fontWeight: 700 }}>
                {currentPrices.pro.billTotal}
              </div>

              <div style={{ height: "1px", background: "var(--glass-border-cyan)", marginBottom: "28px" }} />

              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "14px", fontSize: "0.95rem", color: "#ffffff" }}>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--emerald-neon)" /> <span>Connect up to <strong style={{ color: "var(--cyan-neon)" }}>10 simultaneous devices</strong></span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--emerald-neon)" /> <span>Access all <strong>6,500+ global servers</strong></span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--emerald-neon)" /> <span>Priority <strong style={{ color: "var(--emerald-neon)" }}>10Gbps low-ping</strong> backbone</span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--emerald-neon)" /> <span>Strict RAM zero-log architecture</span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--emerald-neon)" /> <span>Atomic Instant Kill Switch & DPI stealth</span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--cyan-neon)" /> <span><strong style={{ color: "var(--cyan-neon)" }}>Kyber-768 Post-Quantum</strong> Lattice</span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--cyan-neon)" /> <span><strong>Multi-Hop Double Shield</strong> custom relay</span></li>
              </ul>
            </div>

            <button className="btn-neon-primary" style={{ width: "100%", padding: "16px", fontSize: "1.05rem", marginTop: "16px" }}>
              <span>Start Quantum PRO Shield</span>
              <Lock size={18} />
            </button>
          </div>

          {/* Tier 3: Syndicate / Enterprise */}
          <div className="glass-panel" style={{ padding: "40px 32px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "28px" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <span style={{ fontSize: "1.3rem", fontWeight: 800, color: "#ffffff", fontFamily: "var(--font-heading)" }}>Syndicate Suite</span>
                <Award size={24} color="var(--violet-neon)" />
              </div>
              
              <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "24px", minHeight: "40px" }}>
                Dedicated private infrastructure and static routing vaults for engineering squads & enterprises.
              </div>

              <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "6px" }}>
                <span style={{ fontSize: "3rem", fontWeight: 900, fontFamily: "var(--font-heading)", color: "#ffffff" }}>{currentPrices.syndicate.price}</span>
                <span style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>{currentPrices.syndicate.period}</span>
              </div>

              <div style={{ fontSize: "0.8rem", color: "var(--violet-neon)", fontFamily: "var(--font-mono)", marginBottom: "32px", fontWeight: 600 }}>
                {currentPrices.syndicate.billTotal}
              </div>

              <div style={{ height: "1px", background: "var(--glass-border)", marginBottom: "28px" }} />

              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "14px", fontSize: "0.95rem", color: "var(--text-secondary)" }}>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--emerald-neon)" /> <span><strong style={{ color: "var(--violet-neon)" }}>Unlimited</strong> devices per user</span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--emerald-neon)" /> <span><strong>Dedicated static IP</strong> relay option</span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--emerald-neon)" /> <span>Bursting <strong>40Gbps enterprise</strong> pipes</span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--emerald-neon)" /> <span>All Quantum Pro security protections</span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--emerald-neon)" /> <span>Private team gateway management portal</span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--violet-neon)" /> <span>24/7 dedicated encrypted concierge tech support</span></li>
                <li style={{ display: "flex", alignItems: "center", gap: "12px" }}><Check size={18} color="var(--violet-neon)" /> <span>Custom API routing & VPN integration</span></li>
              </ul>
            </div>

            <button className="btn-neon-outline" style={{ width: "100%", marginTop: "16px", borderColor: "var(--violet-neon)", color: "var(--violet-neon)" }}>
              <span>Deploy Syndicate</span>
              <ArrowRight size={18} />
            </button>
          </div>

        </div>

        {/* Money back badge notice */}
        <div style={{ textAlign: "center", marginTop: "48px", color: "var(--text-dim)", fontSize: "0.9rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
          <Lock size={15} color="var(--emerald-neon)" />
          <span>All transactions protected by 256-bit TLS encryption. Pay anonymously via Bitcoin, Monero, Ethereum, Apple Pay, or standard Credit Card.</span>
        </div>

      </div>
    </section>
  );
}

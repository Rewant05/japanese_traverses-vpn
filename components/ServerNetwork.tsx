"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Globe, Server, Activity, ShieldCheck, MapPin, Zap, ArrowUpRight, Wifi } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface RegionData {
  id: string;
  name: string;
  serverCount: number;
  countryCount: number;
  avgLatency: string;
  nodes: { city: string; country: string; load: number; speed: string; ping: string; status: string }[];
}

export default function ServerNetwork() {
  const [selectedRegion, setSelectedRegion] = useState<string>("europe");
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  const regions: Record<string, RegionData> = {
    europe: {
      id: "europe",
      name: "Europe & UK",
      serverCount: 2840,
      countryCount: 42,
      avgLatency: "12ms",
      nodes: [
        { city: "Zurich (Quantum Core)", country: "Switzerland", load: 18, speed: "10 Gbps Fiber", ping: "3.2ms", status: "Optimal" },
        { city: "Frankfurt Hub 01", country: "Germany", load: 34, speed: "10 Gbps Fiber", ping: "8.4ms", status: "Optimal" },
        { city: "London London Gateway", country: "United Kingdom", load: 41, speed: "10 Gbps Fiber", ping: "9.1ms", status: "Optimal" },
        { city: "Reykjavik Fortress", country: "Iceland", load: 12, speed: "10 Gbps Fiber", ping: "11.0ms", status: "Ultra Optimal" },
        { city: "Amsterdam Node 04", country: "Netherlands", load: 48, speed: "10 Gbps Fiber", ping: "7.5ms", status: "Optimal" },
      ],
    },
    americas: {
      id: "americas",
      name: "Americas",
      serverCount: 2210,
      countryCount: 24,
      avgLatency: "15ms",
      nodes: [
        { city: "New York City Backbone", country: "United States", load: 52, speed: "10 Gbps Fiber", ping: "12.4ms", status: "Optimal" },
        { city: "San Francisco Bay Core", country: "United States", load: 38, speed: "10 Gbps Fiber", ping: "14.2ms", status: "Optimal" },
        { city: "Toronto Relay 02", country: "Canada", load: 29, speed: "10 Gbps Fiber", ping: "16.8ms", status: "Optimal" },
        { city: "Sao Paulo South Hub", country: "Brazil", load: 44, speed: "10 Gbps Fiber", ping: "28.5ms", status: "Optimal" },
      ],
    },
    apac: {
      id: "apac",
      name: "Asia-Pacific & Oceania",
      serverCount: 1260,
      countryCount: 21,
      avgLatency: "22ms",
      nodes: [
        { city: "Tokyo Shinjuku Core", country: "Japan", load: 31, speed: "10 Gbps Fiber", ping: "18.4ms", status: "Ultra Optimal" },
        { city: "Singapore Marina Gateway", country: "Singapore", load: 39, speed: "10 Gbps Fiber", ping: "21.0ms", status: "Optimal" },
        { city: "Sydney NSW Hub 01", country: "Australia", load: 45, speed: "10 Gbps Fiber", ping: "32.1ms", status: "Optimal" },
        { city: "Seoul Relay Central", country: "South Korea", load: 22, speed: "10 Gbps Fiber", ping: "24.5ms", status: "Optimal" },
      ],
    },
    mea: {
      id: "mea",
      name: "Middle East & Africa",
      serverCount: 410,
      countryCount: 11,
      avgLatency: "38ms",
      nodes: [
        { city: "Dubai Cyber Vault", country: "United Arab Emirates", load: 26, speed: "10 Gbps Fiber", ping: "35.0ms", status: "Optimal" },
        { city: "Johannesburg Hub 01", country: "South Africa", load: 33, speed: "10 Gbps Fiber", ping: "44.2ms", status: "Optimal" },
        { city: "Tel Aviv Central Node", country: "Israel", load: 21, speed: "10 Gbps Fiber", ping: "31.8ms", status: "Optimal" },
      ],
    },
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate statistical counters on scroll
      const statElements = statsRef.current?.querySelectorAll(".counter-val");
      if (statElements) {
        statElements.forEach((el) => {
          const targetVal = parseInt(el.getAttribute("data-target") || "0", 10);
          gsap.fromTo(
            el,
            { innerHTML: "0" },
            {
              innerHTML: targetVal,
              duration: 2.2,
              ease: "power2.out",
              snap: { innerHTML: 1 },
              scrollTrigger: {
                trigger: statsRef.current,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleRegionSwitch = (regKey: string) => {
    if (regKey === selectedRegion) return;
    
    // Animate transition table out and in
    if (tableRef.current) {
      gsap.to(tableRef.current, {
        opacity: 0,
        y: 15,
        duration: 0.2,
        onComplete: () => {
          setSelectedRegion(regKey);
          gsap.to(tableRef.current, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
        },
      });
    } else {
      setSelectedRegion(regKey);
    }
  };

  const currentRegion = regions[selectedRegion];

  return (
    <section id="network" ref={sectionRef} style={{ position: "relative", padding: "120px 0", background: "var(--bg-primary)" }}>
      <div className="container">
        
        {/* Section Title */}
        <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto 60px auto", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", margin: "0 auto", padding: "6px 16px", borderRadius: "999px", background: "var(--glass-bg)", border: "1px solid var(--glass-border-cyan)", fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--cyan-neon)", fontWeight: 700 }}>
            <Globe size={14} />
            <span>BORDERLESS INFRASTRUCTURE</span>
          </div>
          <h2 style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)", fontWeight: 900 }}>
            <span className="text-gradient-cyan">6,500+ High-Speed Nodes</span> Across 95+ Countries.
          </h2>
          <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
            Say goodbye to overcrowded legacy servers and throttling. Our 10Gbps dedicated fiber backbones ensure ultra-low latency ping for flawless gaming, streaming, and global collaboration.
          </p>
        </div>

        {/* Animated Counter Badges Row */}
        <div
          ref={statsRef}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "24px",
            marginBottom: "60px",
          }}
          className="stats-grid"
        >
          <div className="glass-panel" style={{ padding: "32px 24px", textAlign: "center", borderTop: "2px solid var(--cyan-neon)" }}>
            <div style={{ fontSize: "2.8rem", fontWeight: 900, fontFamily: "var(--font-heading)", color: "#ffffff" }}>
              <span className="counter-val text-gradient-cyan" data-target="6500">0</span>+
            </div>
            <div style={{ color: "var(--text-secondary)", fontSize: "0.95rem", fontWeight: 600, marginTop: "8px", fontFamily: "var(--font-mono)" }}>DEDICATED SERVERS</div>
          </div>

          <div className="glass-panel" style={{ padding: "32px 24px", textAlign: "center", borderTop: "2px solid var(--violet-neon)" }}>
            <div style={{ fontSize: "2.8rem", fontWeight: 900, fontFamily: "var(--font-heading)", color: "#ffffff" }}>
              <span className="counter-val text-gradient-violet" data-target="95">0</span>+
            </div>
            <div style={{ color: "var(--text-secondary)", fontSize: "0.95rem", fontWeight: 600, marginTop: "8px", fontFamily: "var(--font-mono)" }}>GLOBAL COUNTRIES</div>
          </div>

          <div className="glass-panel" style={{ padding: "32px 24px", textAlign: "center", borderTop: "2px solid var(--emerald-neon)" }}>
            <div style={{ fontSize: "2.8rem", fontWeight: 900, fontFamily: "var(--font-heading)", color: "#ffffff" }}>
              <span className="counter-val text-gradient-emerald" data-target="10">0</span> Gbps
            </div>
            <div style={{ color: "var(--text-secondary)", fontSize: "0.95rem", fontWeight: 600, marginTop: "8px", fontFamily: "var(--font-mono)" }}>CORE PIPE CAPACITY</div>
          </div>

          <div className="glass-panel" style={{ padding: "32px 24px", textAlign: "center", borderTop: "2px solid #3a86ff" }}>
            <div style={{ fontSize: "2.8rem", fontWeight: 900, fontFamily: "var(--font-heading)", color: "#ffffff" }}>
              <span className="counter-val" data-target="0">0</span>
            </div>
            <div style={{ color: "var(--text-secondary)", fontSize: "0.95rem", fontWeight: 600, marginTop: "8px", fontFamily: "var(--font-mono)" }}>DATA LEAKS OR LOGS</div>
          </div>
        </div>

        {/* Interactive Server Hub Console */}
        <div className="glass-panel" style={{ padding: "36px", border: "1px solid var(--glass-border-cyan)" }}>
          
          {/* Region Tabs Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "20px", borderBottom: "1px solid rgba(255, 255, 255, 0.08)", paddingBottom: "24px", marginBottom: "28px" }}>
            <div>
              <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#ffffff", display: "flex", alignItems: "center", gap: "10px" }}>
                <Activity color="var(--emerald-neon)" />
                <span>Live Server Telemetry & Status Matrix</span>
              </h3>
              <p style={{ color: "var(--text-dim)", fontSize: "0.9rem", marginTop: "4px" }}>Select a continental backbone to inspect live node bandwidth load and latency.</p>
            </div>

            {/* Tabs */}
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {Object.keys(regions).map((regKey) => {
                const reg = regions[regKey];
                const active = regKey === selectedRegion;
                return (
                  <button
                    key={regKey}
                    onClick={() => handleRegionSwitch(regKey)}
                    style={{
                      padding: "10px 20px",
                      borderRadius: "999px",
                      background: active ? "linear-gradient(90deg, var(--cyan-neon) 0%, #3a86ff 100%)" : "var(--glass-bg)",
                      border: active ? "none" : "1px solid var(--glass-border)",
                      color: active ? "#05060d" : "var(--text-secondary)",
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      fontFamily: "var(--font-heading)",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      boxShadow: active ? "0 0 20px var(--cyan-glow)" : "none",
                    }}
                  >
                    {reg.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Region Overview Banner */}
          <div style={{ background: "rgba(0, 0, 0, 0.4)", borderRadius: "16px", padding: "18px 24px", marginBottom: "24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px", border: "1px solid var(--glass-border)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap" }}>
              <div>
                <span style={{ color: "var(--text-dim)", fontSize: "0.75rem", fontFamily: "var(--font-mono)" }}>ACTIVE REGION HUB</span>
                <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--cyan-neon)" }}>{currentRegion.name}</div>
              </div>
              <div style={{ width: "1px", height: "30px", background: "var(--glass-border)", display: "none" }} className="divider-desktop" />
              <div>
                <span style={{ color: "var(--text-dim)", fontSize: "0.75rem", fontFamily: "var(--font-mono)" }}>ONLINE SERVERS</span>
                <div style={{ fontSize: "1.1rem", fontWeight: 700 }}>{currentRegion.serverCount.toLocaleString()} Nodes</div>
              </div>
              <div>
                <span style={{ color: "var(--text-dim)", fontSize: "0.75rem", fontFamily: "var(--font-mono)" }}>AVG LATENCY</span>
                <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--emerald-neon)", fontFamily: "var(--font-mono)" }}>{currentRegion.avgLatency}</div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--emerald-neon)", fontSize: "0.85rem", fontWeight: 600, fontFamily: "var(--font-mono)" }}>
              <span className="radar-dot" />
              <span>ALL BACKBONES NORMAL</span>
            </div>
          </div>

          {/* Live Node Table */}
          <div ref={tableRef} style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0 12px", textAlign: "left", minWidth: "650px" }}>
              <thead>
                <tr style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  <th style={{ padding: "0 20px" }}>Node City / Core Name</th>
                  <th style={{ padding: "0 20px" }}>Country</th>
                  <th style={{ padding: "0 20px" }}>Bandwidth Load</th>
                  <th style={{ padding: "0 20px" }}>Pipe Type</th>
                  <th style={{ padding: "0 20px" }}>Ping Latency</th>
                  <th style={{ padding: "0 20px" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {currentRegion.nodes.map((node, index) => (
                  <tr
                    key={index}
                    style={{
                      background: "var(--glass-bg)",
                      borderRadius: "12px",
                      transition: "all 0.2s ease",
                      border: "1px solid var(--glass-border)",
                    }}
                    className="table-row-hover"
                  >
                    <td style={{ padding: "16px 20px", fontWeight: 700, color: "#ffffff", borderTopLeftRadius: "12px", borderBottomLeftRadius: "12px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <Server size={16} color="var(--cyan-neon)" />
                        <span>{node.city}</span>
                      </div>
                    </td>
                    <td style={{ padding: "16px 20px", color: "var(--text-secondary)" }}>{node.country}</td>
                    
                    {/* Progress bar for Load */}
                    <td style={{ padding: "16px 20px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", width: "160px" }}>
                        <div style={{ flex: 1, height: "6px", background: "rgba(255,255,255,0.1)", borderRadius: "3px", overflow: "hidden" }}>
                          <div style={{ width: `${node.load}%`, height: "100%", background: node.load < 35 ? "var(--emerald-neon)" : node.load < 60 ? "var(--cyan-neon)" : "#ffb703" }} />
                        </div>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", fontWeight: 600 }}>{node.load}%</span>
                      </div>
                    </td>

                    <td style={{ padding: "16px 20px", fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--cyan-neon)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <Wifi size={14} />
                        <span>{node.speed}</span>
                      </div>
                    </td>

                    <td style={{ padding: "16px 20px", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--emerald-neon)" }}>{node.ping}</td>

                    <td style={{ padding: "16px 20px", borderTopRightRadius: "12px", borderBottomRightRadius: "12px" }}>
                      <span style={{ padding: "4px 12px", borderRadius: "999px", background: "rgba(0, 255, 123, 0.15)", border: "1px solid var(--emerald-neon)", color: "var(--emerald-neon)", fontSize: "0.75rem", fontFamily: "var(--font-mono)", fontWeight: 700 }}>
                        {node.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

      </div>

      <style jsx>{`
        @media (min-width: 768px) {
          .divider-desktop { display: block !important; }
        }
        .table-row-hover:hover {
          background: rgba(0, 243, 255, 0.08) !important;
          transform: scale(1.008);
          box-shadow: 0 0 15px rgba(0, 243, 255, 0.15);
        }
      `}</style>
    </section>
  );
}

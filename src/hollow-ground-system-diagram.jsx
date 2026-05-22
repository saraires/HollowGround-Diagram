import React, { useState, useEffect } from "react";

const LAYERS = [
  {
    id: "philosophical",
    number: "01",
    chinese: "哲学层",
    title: "Philosophical Layer",
    subtitle: "Wu Wei as Governance Logic",
    color: "#8B7355",
    accent: "#C4A882",
    glow: "rgba(196,168,130,0.3)",
    description: "The protocol does not prescribe. It creates conditions for programs to emerge from actual human behavior. Not forcing. Not predetermining.",
    nodes: [
      { label: "Wu Wei", sub: "无为 / Non-forcing" },
      { label: "Sufficiency", sub: "足够 / Enough, not more" },
      { label: "Tangping", sub: "躺平 / As design brief" },
    ],
    outputs: ["Defines success metrics", "Frames governance model", "Sets what twin measures"],
  },
  {
    id: "spatial",
    number: "02",
    chinese: "空间层",
    title: "Spatial Layer",
    subtitle: "The Threshold Space (过渡空间)",
    color: "#4A5F7A",
    accent: "#7A9EC4",
    glow: "rgba(122,158,196,0.3)",
    description: "Modular architecture derived from traditional Chinese transitional spaces. Does not impose function. Physically reversible. Integrates sensors invisibly.",
    nodes: [
      { label: "Rammed Earth Panels", sub: "Acoustic + thermal mass" },
      { label: "Reversible Partitions", sub: "Zero demolition risk" },
      { label: "Embedded Sensors", sub: "Invisible in columns" },
    ],
    outputs: ["Hardware of the protocol", "Makes tech trustworthy", "Prevents suburbanization"],
  },
  {
    id: "digital",
    number: "03",
    chinese: "数字层",
    title: "Digital Layer",
    subtitle: "Adaptive Twin (适应性数字孪生)",
    color: "#2D5A3D",
    accent: "#5A9E6E",
    glow: "rgba(90,158,110,0.3)",
    description: "Open-source twin aggregating behavioral, environmental, and demographic data. Advises — never commands. Community decides. State observes and responds.",
    nodes: [
      { label: "Spatial Behavior", sub: "Passive IR + acoustic" },
      { label: "Environmental Data", sub: "Temp, air, light" },
      { label: "Community Signal", sub: "Analog tactile input" },
    ],
    outputs: ["Software of the protocol", "Closes design feedback loop", "Scales to national level"],
  },
];

const CONVERGENCE_POINTS = [
  {
    title: "The Threshold Moment",
    desc: "When rammed earth absorbs sound, the acoustic sensor reads activity type. Design and data are one.",
    pos: { top: "28%", left: "50%" },
  },
  {
    title: "Invisible Trust",
    desc: "Sensors hidden in walls mean no behavioral change. Philosophy (non-surveillance) becomes architecture.",
    pos: { top: "54%", left: "50%" },
  },
  {
    title: "Community Governance",
    desc: "Twin advises. Tactile panel collects signal. Assembly decides. Wu wei at institutional scale.",
    pos: { top: "80%", left: "50%" },
  },
];

function SystemDiagram() {
  const [activeLayer, setActiveLayer] = useState(null);
  const [tick, setTick] = useState(0);
  const [hoveredPath, setHoveredPath] = useState(null);

  useEffect(() => {
    const iv = setInterval(() => setTick(t => t + 1), 800);
    return () => clearInterval(iv);
  }, []);

  return (
    <div style={{
      background: '#06080f',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      boxSizing: 'border-box',
    }}>
    <div style={{
      background: 'linear-gradient(170deg, #06080f 0%, #0a0e18 60%, #080c14 100%)',
      width: '100%',
      maxWidth: '1200px',
      height: 'min(740px, calc(100vh - 48px))',
      margin: '0 auto',
      fontFamily: "'Courier New', monospace",
      color: '#c0ccde',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      boxSizing: 'border-box',
      border: '1px solid rgba(40,60,120,0.25)',
      borderRadius: '4px',
    }}>
      {/* Header */}
      <div style={{
        padding: '12px 32px 10px',
        borderBottom: '1px solid rgba(60,80,140,0.2)',
        flexShrink: 0,
      }}>
        <div style={{ fontSize: 12, letterSpacing: '0.35em', color: 'rgba(90,120,180,0.5)', marginBottom: 8, textTransform: 'uppercase' }}>
          HOLLOW GROUND / 空城计 — SYSTEM ARCHITECTURE
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 20 }}>
          <h1 style={{ margin: 0, fontSize: 'clamp(14px, 1.6vw, 22px)', fontWeight: 'bold', color: '#dce8f8', letterSpacing: '0.04em' }}>
            One Protocol. Three Inseparable Layers.
          </h1>
          <span style={{ fontSize: 12, color: 'rgba(120,150,200,0.5)' }}>
            一个协议，三层不可分割
          </span>
        </div>
        <p style={{ margin: '6px 0 0', fontSize: 11, color: 'rgba(140,170,220,0.55)', maxWidth: 800, lineHeight: 1.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          Separated, each layer is interesting. Together, they are irreducible. Design and technology converge at every node.
        </p>
      </div>

      <div style={{ display: 'flex', flex: 1, minHeight: 0, overflow: 'hidden' }}>

        {/* Left — Layer cards */}
        <div style={{ flex: '0 0 26%', minWidth: 0, boxSizing: 'border-box', padding: '16px 14px', overflowY: 'auto', borderRight: '1px solid rgba(40,60,120,0.15)' }}>
          {LAYERS.map((layer, li) => (
            <div
              key={layer.id}
              onClick={() => setActiveLayer(activeLayer === layer.id ? null : layer.id)}
              style={{
                marginBottom: 16,
                padding: '14px 12px 10px',
                border: `1px solid ${activeLayer === layer.id ? layer.accent + '60' : 'rgba(40,60,120,0.2)'}`,
                borderLeft: `3px solid ${activeLayer === layer.id ? layer.accent : layer.color + '60'}`,
                background: activeLayer === layer.id ? `${layer.glow}` : 'rgba(10,16,30,0.4)',
                cursor: 'pointer',
                transition: 'all 0.3s',
                borderRadius: 2,
              }}
            >
              {/* Layer header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
                <div style={{
                  fontSize: 28, fontWeight: 'bold',
                  color: activeLayer === layer.id ? layer.accent : layer.color,
                  lineHeight: 1,
                }}>
                  {layer.number}
                </div>
                <div>
                  <div style={{ fontSize: 10, color: layer.accent + 'aa', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                    {layer.chinese}
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 'bold', color: '#d8e8ff', letterSpacing: '0.05em' }}>
                    {layer.title}
                  </div>
                </div>
              </div>

              <div style={{ fontSize: 12, color: layer.accent + 'cc', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 10 }}>
                {layer.subtitle}
              </div>

              <p style={{ fontSize: 13, color: 'rgba(200,215,240,0.82)', lineHeight: 1.7, margin: '0 0 14px' }}>
                {layer.description}
              </p>

              {/* Nodes */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
                {layer.nodes.map((n, ni) => (
                  <div key={ni} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 5, height: 5, borderRadius: '50%',
                      background: layer.accent,
                      opacity: 0.7,
                      flexShrink: 0,
                    }} />
                    <div>
                      <span style={{ fontSize: 13, color: '#d8e4f8', fontWeight: 'bold' }}>{n.label}</span>
                      <span style={{ fontSize: 12, color: 'rgba(160,185,225,0.7)', marginLeft: 8 }}>{n.sub}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Outputs - shown when active */}
              {activeLayer === layer.id && (
                <div style={{
                  borderTop: `1px solid ${layer.color}40`,
                  paddingTop: 12,
                  marginTop: 6,
                }}>
                  <div style={{ fontSize: 10, letterSpacing: '0.2em', color: layer.accent + '80', textTransform: 'uppercase', marginBottom: 8 }}>
                    PROTOCOL OUTPUTS
                  </div>
                  {layer.outputs.map((o, oi) => (
                    <div key={oi} style={{ fontSize: 11, color: layer.accent + 'cc', marginBottom: 5, paddingLeft: 12 }}>
                      → {o}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Center — Flow diagram */}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', position: 'relative' }}>
          <svg width="100%" height="100%" viewBox="0 0 500 600" style={{ maxWidth: 600, maxHeight: 700 }}>
            {/* Background atmosphere */}
            <defs>
              <radialGradient id="atmGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(40,60,120,0.08)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0)" />
              </radialGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            <rect width="500" height="600" fill="url(#atmGrad)" />

            {/* LAYER NODES - large circles */}
            {/* Layer 01 - Philosophical - top */}
            <g onClick={() => setActiveLayer(activeLayer === 'philosophical' ? null : 'philosophical')} style={{ cursor: 'pointer' }}>
              {activeLayer === 'philosophical' && (
                <circle cx="250" cy="80" r="72"
                  fill="rgba(196,168,130,0.1)"
                  stroke="rgba(196,168,130,0.3)"
                  strokeWidth="1"
                />
              )}
              <circle cx="250" cy="80" r="52"
                fill={activeLayer === 'philosophical' ? "rgba(139,115,85,0.28)" : "rgba(139,115,85,0.08)"}
                stroke={activeLayer === 'philosophical' ? "rgba(196,168,130,0.95)" : "rgba(196,168,130,0.35)"}
                strokeWidth={activeLayer === 'philosophical' ? "2.5" : "1.5"}
                style={{ transition: 'all 0.4s' }}
              />
              <circle cx="250" cy="80" r="38"
                fill={activeLayer === 'philosophical' ? "rgba(139,115,85,0.35)" : "rgba(139,115,85,0.12)"}
                stroke={activeLayer === 'philosophical' ? "rgba(220,190,145,1)" : "rgba(196,168,130,0.5)"}
                strokeWidth={activeLayer === 'philosophical' ? "2" : "1"}
                style={{ transition: 'all 0.4s' }}
              />
              <text x="250" y="70" textAnchor="middle" fill={activeLayer === 'philosophical' ? "#F5DEB3" : "rgba(196,168,130,0.9)"} fontSize="26" fontWeight="bold" style={{ transition: 'all 0.4s' }}>01</text>
              <text x="250" y="88" textAnchor="middle" fill={activeLayer === 'philosophical' ? "rgba(220,190,145,0.95)" : "rgba(196,168,130,0.6)"} fontSize="11" letterSpacing="0.15em" style={{ transition: 'all 0.4s' }}>哲学层</text>
              <text x="250" y="103" textAnchor="middle" fill={activeLayer === 'philosophical' ? "rgba(210,180,135,0.9)" : "rgba(196,168,130,0.5)"} fontSize="10" style={{ transition: 'all 0.4s' }}>PHILOSOPHY</text>
            </g>

            {/* Layer 02 - Spatial - middle */}
            <g onClick={() => setActiveLayer(activeLayer === 'spatial' ? null : 'spatial')} style={{ cursor: 'pointer' }}>
              {activeLayer === 'spatial' && (
                <circle cx="250" cy="300" r="72"
                  fill="rgba(122,158,196,0.1)"
                  stroke="rgba(122,158,196,0.3)"
                  strokeWidth="1"
                />
              )}
              <circle cx="250" cy="300" r="52"
                fill={activeLayer === 'spatial' ? "rgba(74,95,122,0.28)" : "rgba(74,95,122,0.08)"}
                stroke={activeLayer === 'spatial' ? "rgba(122,158,196,0.95)" : "rgba(122,158,196,0.35)"}
                strokeWidth={activeLayer === 'spatial' ? "2.5" : "1.5"}
                style={{ transition: 'all 0.4s' }}
              />
              <circle cx="250" cy="300" r="38"
                fill={activeLayer === 'spatial' ? "rgba(74,95,122,0.35)" : "rgba(74,95,122,0.12)"}
                stroke={activeLayer === 'spatial' ? "rgba(150,190,230,1)" : "rgba(122,158,196,0.5)"}
                strokeWidth={activeLayer === 'spatial' ? "2" : "1"}
                style={{ transition: 'all 0.4s' }}
              />
              <text x="250" y="290" textAnchor="middle" fill={activeLayer === 'spatial' ? "#B8D8F0" : "rgba(122,158,196,0.9)"} fontSize="26" fontWeight="bold" style={{ transition: 'all 0.4s' }}>02</text>
              <text x="250" y="308" textAnchor="middle" fill={activeLayer === 'spatial' ? "rgba(150,190,230,0.95)" : "rgba(122,158,196,0.6)"} fontSize="11" letterSpacing="0.15em" style={{ transition: 'all 0.4s' }}>空间层</text>
              <text x="250" y="323" textAnchor="middle" fill={activeLayer === 'spatial' ? "rgba(140,180,220,0.9)" : "rgba(122,158,196,0.5)"} fontSize="10" style={{ transition: 'all 0.4s' }}>SPACE</text>
            </g>

            {/* Layer 03 - Digital - bottom */}
            <g onClick={() => setActiveLayer(activeLayer === 'digital' ? null : 'digital')} style={{ cursor: 'pointer' }}>
              {activeLayer === 'digital' && (
                <circle cx="250" cy="520" r="72"
                  fill="rgba(90,158,110,0.1)"
                  stroke="rgba(90,158,110,0.3)"
                  strokeWidth="1"
                />
              )}
              <circle cx="250" cy="520" r="52"
                fill={activeLayer === 'digital' ? "rgba(45,90,61,0.28)" : "rgba(45,90,61,0.08)"}
                stroke={activeLayer === 'digital' ? "rgba(90,158,110,0.95)" : "rgba(90,158,110,0.35)"}
                strokeWidth={activeLayer === 'digital' ? "2.5" : "1.5"}
                style={{ transition: 'all 0.4s' }}
              />
              <circle cx="250" cy="520" r="38"
                fill={activeLayer === 'digital' ? "rgba(45,90,61,0.35)" : "rgba(45,90,61,0.12)"}
                stroke={activeLayer === 'digital' ? "rgba(120,200,150,1)" : "rgba(90,158,110,0.5)"}
                strokeWidth={activeLayer === 'digital' ? "2" : "1"}
                style={{ transition: 'all 0.4s' }}
              />
              <text x="250" y="510" textAnchor="middle" fill={activeLayer === 'digital' ? "#90E8B0" : "rgba(90,158,110,0.9)"} fontSize="26" fontWeight="bold" style={{ transition: 'all 0.4s' }}>03</text>
              <text x="250" y="528" textAnchor="middle" fill={activeLayer === 'digital' ? "rgba(120,200,150,0.95)" : "rgba(90,158,110,0.6)"} fontSize="11" letterSpacing="0.15em" style={{ transition: 'all 0.4s' }}>数字层</text>
              <text x="250" y="543" textAnchor="middle" fill={activeLayer === 'digital' ? "rgba(110,190,140,0.9)" : "rgba(90,158,110,0.5)"} fontSize="10" style={{ transition: 'all 0.4s' }}>DIGITAL</text>
            </g>

            {/* Connecting flows - left side (top-down) */}
            {/* Philosophy → Space */}
            <g onMouseEnter={() => setHoveredPath('phi-spa')} onMouseLeave={() => setHoveredPath(null)} style={{ cursor: 'default' }}>
              <path d="M 220 132 C 200 160 190 210 210 248" fill="none" stroke="transparent" strokeWidth="16" />
              <path d="M 220 132 C 200 160 190 210 210 248"
                fill="none"
                stroke={hoveredPath === 'phi-spa' || activeLayer === 'philosophical' || activeLayer === 'spatial' ? "rgba(196,168,130,0.85)" : "rgba(196,168,130,0.3)"}
                strokeWidth={hoveredPath === 'phi-spa' || activeLayer === 'philosophical' || activeLayer === 'spatial' ? "2.5" : "1.5"}
                strokeDasharray="4,4"
                style={{ transition: 'stroke 0.3s, stroke-width 0.3s' }}
              />
              <polygon points="205,252 215,243 218,255"
                fill={hoveredPath === 'phi-spa' || activeLayer === 'philosophical' || activeLayer === 'spatial' ? "rgba(196,168,130,0.9)" : "rgba(196,168,130,0.5)"}
                style={{ transition: 'fill 0.3s' }}
              />
            </g>

            {/* Space → Digital */}
            <g onMouseEnter={() => setHoveredPath('spa-dig')} onMouseLeave={() => setHoveredPath(null)} style={{ cursor: 'default' }}>
              <path d="M 220 352 C 200 380 190 430 210 468" fill="none" stroke="transparent" strokeWidth="16" />
              <path d="M 220 352 C 200 380 190 430 210 468"
                fill="none"
                stroke={hoveredPath === 'spa-dig' || activeLayer === 'spatial' || activeLayer === 'digital' ? "rgba(122,158,196,0.85)" : "rgba(122,158,196,0.3)"}
                strokeWidth={hoveredPath === 'spa-dig' || activeLayer === 'spatial' || activeLayer === 'digital' ? "2.5" : "1.5"}
                strokeDasharray="4,4"
                style={{ transition: 'stroke 0.3s, stroke-width 0.3s' }}
              />
              <polygon points="205,472 215,463 218,475"
                fill={hoveredPath === 'spa-dig' || activeLayer === 'spatial' || activeLayer === 'digital' ? "rgba(122,158,196,0.9)" : "rgba(122,158,196,0.5)"}
                style={{ transition: 'fill 0.3s' }}
              />
            </g>

            {/* Connecting flows - right side (bottom-up feedback) */}
            {/* Digital → Space feedback */}
            <g onMouseEnter={() => setHoveredPath('dig-spa')} onMouseLeave={() => setHoveredPath(null)} style={{ cursor: 'default' }}>
              <path d="M 280 468 C 300 440 310 390 290 352" fill="none" stroke="transparent" strokeWidth="16" />
              <path d="M 280 468 C 300 440 310 390 290 352"
                fill="none"
                stroke={hoveredPath === 'dig-spa' || activeLayer === 'digital' || activeLayer === 'spatial' ? "rgba(90,158,110,0.7)" : "rgba(90,158,110,0.25)"}
                strokeWidth={hoveredPath === 'dig-spa' || activeLayer === 'digital' || activeLayer === 'spatial' ? "1.8" : "1"}
                strokeDasharray="3,5"
                style={{ transition: 'stroke 0.3s, stroke-width 0.3s' }}
              />
              <polygon points="285,348 295,357 283,360"
                fill={hoveredPath === 'dig-spa' || activeLayer === 'digital' || activeLayer === 'spatial' ? "rgba(90,158,110,0.85)" : "rgba(90,158,110,0.4)"}
                style={{ transition: 'fill 0.3s' }}
              />
            </g>

            {/* Space → Philosophy feedback */}
            <g onMouseEnter={() => setHoveredPath('spa-phi')} onMouseLeave={() => setHoveredPath(null)} style={{ cursor: 'default' }}>
              <path d="M 280 248 C 300 220 310 170 290 132" fill="none" stroke="transparent" strokeWidth="16" />
              <path d="M 280 248 C 300 220 310 170 290 132"
                fill="none"
                stroke={hoveredPath === 'spa-phi' || activeLayer === 'spatial' || activeLayer === 'philosophical' ? "rgba(122,158,196,0.7)" : "rgba(122,158,196,0.25)"}
                strokeWidth={hoveredPath === 'spa-phi' || activeLayer === 'spatial' || activeLayer === 'philosophical' ? "1.8" : "1"}
                strokeDasharray="3,5"
                style={{ transition: 'stroke 0.3s, stroke-width 0.3s' }}
              />
              <polygon points="285,128 295,137 283,140"
                fill={hoveredPath === 'spa-phi' || activeLayer === 'spatial' || activeLayer === 'philosophical' ? "rgba(122,158,196,0.85)" : "rgba(122,158,196,0.4)"}
                style={{ transition: 'fill 0.3s' }}
              />
            </g>

            {/* CONVERGENCE NODES - middle points */}
            {/* Convergence 1 - between Phil & Space */}
            <g style={{ transition: 'all 0.4s' }}>
              {(activeLayer === 'philosophical' || activeLayer === 'spatial') && (
                <circle cx="170" cy="190" r="28"
                  fill="rgba(196,168,130,0.12)"
                  stroke="rgba(196,168,130,0.35)"
                  strokeWidth="1"
                />
              )}
              <circle cx="170" cy="190" r="18"
                fill={activeLayer === 'philosophical' || activeLayer === 'spatial' ? "rgba(60,45,20,0.9)" : "rgba(15,20,40,0.8)"}
                stroke={activeLayer === 'philosophical' || activeLayer === 'spatial' ? "rgba(220,190,130,0.9)" : "rgba(180,160,100,0.4)"}
                strokeWidth={activeLayer === 'philosophical' || activeLayer === 'spatial' ? "1.8" : "1"}
                style={{ transition: 'all 0.4s' }}
              />
              <text x="170" y="184" textAnchor="middle"
                fill={activeLayer === 'philosophical' || activeLayer === 'spatial' ? "rgba(255,220,150,1)" : "rgba(200,180,120,0.8)"}
                fontSize="17" fontWeight="bold" style={{ transition: 'all 0.4s' }}>⊡</text>
              <text x="170" y="200" textAnchor="middle"
                fill={activeLayer === 'philosophical' || activeLayer === 'spatial' ? "rgba(210,180,110,0.9)" : "rgba(160,140,90,0.6)"}
                fontSize="9" letterSpacing="0.1em" style={{ transition: 'all 0.4s' }}>MATERIAL</text>
              <text x="96" y="185" textAnchor="middle"
                fill={activeLayer === 'philosophical' || activeLayer === 'spatial' ? "rgba(200,175,120,0.8)" : "rgba(160,150,110,0.55)"}
                fontSize="9" style={{ transition: 'all 0.4s' }}>Earth panel</text>
              <text x="96" y="197" textAnchor="middle"
                fill={activeLayer === 'philosophical' || activeLayer === 'spatial' ? "rgba(200,175,120,0.7)" : "rgba(160,150,110,0.45)"}
                fontSize="9" style={{ transition: 'all 0.4s' }}>= sensor host</text>
              <line x1="152" y1="190" x2="116" y2="190"
                stroke={activeLayer === 'philosophical' || activeLayer === 'spatial' ? "rgba(196,168,130,0.5)" : "rgba(160,140,90,0.2)"}
                strokeWidth={0.5} strokeDasharray="2,3" style={{ transition: 'all 0.4s' }} />
            </g>

            {/* Convergence 2 - between Space & Digital */}
            <g style={{ transition: 'all 0.4s' }}>
              {(activeLayer === 'spatial' || activeLayer === 'digital') && (
                <circle cx="170" cy="410" r="28"
                  fill="rgba(90,140,196,0.12)"
                  stroke="rgba(122,158,196,0.35)"
                  strokeWidth="1"
                />
              )}
              <circle cx="170" cy="410" r="18"
                fill={activeLayer === 'spatial' || activeLayer === 'digital' ? "rgba(20,35,60,0.9)" : "rgba(15,20,40,0.8)"}
                stroke={activeLayer === 'spatial' || activeLayer === 'digital' ? "rgba(150,195,240,0.9)" : "rgba(90,140,180,0.4)"}
                strokeWidth={activeLayer === 'spatial' || activeLayer === 'digital' ? "1.8" : "1"}
                style={{ transition: 'all 0.4s' }}
              />
              <text x="170" y="404" textAnchor="middle"
                fill={activeLayer === 'spatial' || activeLayer === 'digital' ? "rgba(160,210,255,1)" : "rgba(120,170,220,0.8)"}
                fontSize="17" fontWeight="bold" style={{ transition: 'all 0.4s' }}>◈</text>
              <text x="170" y="420" textAnchor="middle"
                fill={activeLayer === 'spatial' || activeLayer === 'digital' ? "rgba(120,175,230,0.9)" : "rgba(80,130,180,0.6)"}
                fontSize="9" letterSpacing="0.1em" style={{ transition: 'all 0.4s' }}>SIGNAL</text>
              <text x="96" y="405" textAnchor="middle"
                fill={activeLayer === 'spatial' || activeLayer === 'digital' ? "rgba(130,180,230,0.8)" : "rgba(100,140,190,0.55)"}
                fontSize="9" style={{ transition: 'all 0.4s' }}>Invisible =</text>
              <text x="96" y="417" textAnchor="middle"
                fill={activeLayer === 'spatial' || activeLayer === 'digital' ? "rgba(130,180,230,0.7)" : "rgba(100,140,190,0.45)"}
                fontSize="9" style={{ transition: 'all 0.4s' }}>trusted data</text>
              <line x1="152" y1="410" x2="116" y2="410"
                stroke={activeLayer === 'spatial' || activeLayer === 'digital' ? "rgba(122,158,196,0.5)" : "rgba(80,120,170,0.2)"}
                strokeWidth={0.5} strokeDasharray="2,3" style={{ transition: 'all 0.4s' }} />
            </g>

            {/* Right convergence - governance */}
            <g style={{ transition: 'all 0.4s' }}>
              {activeLayer === 'digital' && (
                <circle cx="330" cy="300" r="34"
                  fill="rgba(90,158,110,0.12)"
                  stroke="rgba(90,158,110,0.35)"
                  strokeWidth="1"
                />
              )}
              <circle cx="330" cy="300" r="22"
                fill={activeLayer === 'digital' ? "rgba(15,40,25,0.9)" : "rgba(15,20,40,0.8)"}
                stroke={activeLayer === 'digital' ? "rgba(130,210,155,0.9)" : "rgba(120,180,130,0.4)"}
                strokeWidth={activeLayer === 'digital' ? "1.8" : "1"}
                style={{ transition: 'all 0.4s' }}
              />
              <text x="330" y="293" textAnchor="middle"
                fill={activeLayer === 'digital' ? "rgba(150,240,180,1)" : "rgba(140,200,150,0.8)"}
                fontSize="17" fontWeight="bold" style={{ transition: 'all 0.4s' }}>人</text>
              <text x="330" y="309" textAnchor="middle"
                fill={activeLayer === 'digital' ? "rgba(120,200,140,0.9)" : "rgba(100,160,110,0.6)"}
                fontSize="9" letterSpacing="0.1em" style={{ transition: 'all 0.4s' }}>GOVERNS</text>
              <text x="400" y="293" textAnchor="middle"
                fill={activeLayer === 'digital' ? "rgba(120,195,140,0.8)" : "rgba(100,160,110,0.55)"}
                fontSize="9" style={{ transition: 'all 0.4s' }}>Twin advises.</text>
              <text x="400" y="305" textAnchor="middle"
                fill={activeLayer === 'digital' ? "rgba(120,195,140,0.7)" : "rgba(100,160,110,0.45)"}
                fontSize="9" style={{ transition: 'all 0.4s' }}>Community</text>
              <text x="400" y="317" textAnchor="middle"
                fill={activeLayer === 'digital' ? "rgba(120,195,140,0.7)" : "rgba(100,160,110,0.45)"}
                fontSize="9" style={{ transition: 'all 0.4s' }}>decides.</text>
              <line x1="352" y1="300" x2="370" y2="300"
                stroke={activeLayer === 'digital' ? "rgba(90,158,110,0.5)" : "rgba(100,160,110,0.2)"}
                strokeWidth={0.5} strokeDasharray="2,3" style={{ transition: 'all 0.4s' }} />
            </g>

            {/* Animated pulse on convergence nodes */}
            <circle cx="170" cy="190" r={18 + (tick % 4) * (activeLayer === 'philosophical' || activeLayer === 'spatial' ? 4 : 2)}
              fill="none"
              stroke={activeLayer === 'philosophical' || activeLayer === 'spatial' ? "rgba(196,168,130,0.25)" : "rgba(196,168,130,0.1)"}
              strokeWidth="1"
              style={{ transition: 'r 0.8s' }}
            />
            <circle cx="170" cy="410" r={18 + ((tick + 2) % 4) * (activeLayer === 'spatial' || activeLayer === 'digital' ? 4 : 2)}
              fill="none"
              stroke={activeLayer === 'spatial' || activeLayer === 'digital' ? "rgba(90,140,180,0.25)" : "rgba(90,140,180,0.1)"}
              strokeWidth="1"
              style={{ transition: 'r 0.8s' }}
            />
            <circle cx="330" cy="300" r={22 + ((tick + 1) % 4) * (activeLayer === 'digital' ? 4 : 2)}
              fill="none"
              stroke={activeLayer === 'digital' ? "rgba(120,180,130,0.22)" : "rgba(120,180,130,0.08)"}
              strokeWidth="1"
              style={{ transition: 'r 0.8s' }}
            />

            {/* Center spine */}
            <line x1="250" y1="0" x2="250" y2="600"
              stroke="rgba(60,80,140,0.08)"
              strokeWidth="1"
              strokeDasharray="4,8"
            />
          </svg>
        </div>

        {/* Right — Convergence points + key insight */}
        <div style={{ flex: '0 0 23%', minWidth: 0, boxSizing: 'border-box', padding: '16px 14px', borderLeft: '1px solid rgba(40,60,120,0.15)', overflowY: 'auto' }}>
          <div style={{ fontSize: 11, letterSpacing: '0.25em', color: 'rgba(100,140,210,0.7)', textTransform: 'uppercase', marginBottom: 16 }}>
            WHERE DESIGN + TECH CONVERGE
          </div>

          {([
            {
              icon: "⊡",
              title: "Material as Sensor Host",
              color: "rgba(196,168,130,0.8)",
              border: "rgba(196,168,130,0.2)",
              desc: "Rammed earth panels are chosen for thermal mass and acoustic absorption — properties that make sensor readings more accurate. The architecture IS the measurement instrument.",
            },
            {
              icon: "◈",
              title: "Invisibility as Trust Design",
              color: "rgba(122,158,196,0.8)",
              border: "rgba(122,158,196,0.2)",
              desc: "Sensors hidden in columns means no behavioral change from inhabitants. The philosophical principle of non-surveillance becomes an architectural decision.",
            },
            {
              icon: "人",
              title: "Community as Governor",
              color: "rgba(90,158,110,0.8)",
              border: "rgba(90,158,110,0.2)",
              desc: "The analog tactile panel at each entrance collects qualitative signal. When it diverges from sensor data, the twin flags it for human discussion. Technology defers to community.",
            },
            {
              icon: "无",
              title: "Wu Wei at Institutional Scale",
              color: "rgba(180,150,100,0.8)",
              border: "rgba(180,150,100,0.15)",
              desc: "The State activates infrastructure and establishes governance framework — then steps back. The twin learns. The community evolves the space. Non-forcing at every scale.",
            },
          ]).map((c, i) => (
            <div key={i} style={{
              marginBottom: 24,
              padding: '18px',
              border: `1px solid ${c.border}`,
              borderLeft: `2px solid ${c.color}`,
              background: 'rgba(8,14,28,0.4)',
              borderRadius: 2,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <span style={{ fontSize: 20, color: c.color }}>{c.icon}</span>
                <span style={{ fontSize: 13, fontWeight: 'bold', color: '#d8e8ff', letterSpacing: '0.05em' }}>{c.title}</span>
              </div>
              <p style={{ margin: 0, fontSize: 12, color: 'rgba(195,215,240,0.82)', lineHeight: 1.7 }}>
                {c.desc}
              </p>
            </div>
          ))}

          {/* The core thesis */}
          <div style={{
            marginTop: 12,
            padding: '20px',
            background: 'rgba(20,30,60,0.3)',
            border: '1px solid rgba(60,90,160,0.2)',
            borderRadius: 2,
          }}>
            <div style={{ fontSize: 10, letterSpacing: '0.2em', color: 'rgba(80,110,170,0.5)', textTransform: 'uppercase', marginBottom: 10 }}>
              THE INSEPARABILITY THESIS
            </div>
            <p style={{ margin: 0, fontSize: 12, color: 'rgba(200,220,255,0.88)', lineHeight: 1.8, fontStyle: 'italic' }}>
              "Without the digital twin, the Threshold Space is just an empty room. Without the architecture, the twin is surveillance. Without the philosophy, both are tools without direction."
            </p>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}

export default SystemDiagram;

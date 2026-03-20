"use client";
/* ─── WHY CHIRON ─── Pitch page for Ruskin Smokes ─── */

import { useState } from "react";

export default function WhyChironPage() {
  const gold = "#c9a96e";
  const dark = "#0a0a0a";

  const features = [
    {
      icon: "\u{1F4F1}",
      title: "Mobile-First",
      desc: "Designed for phones first, scales beautifully to desktop. Over 60% of smoke shop searches happen on mobile.",
    },
    {
      icon: "\u{1F50D}",
      title: "SEO-Ready",
      desc: "Built-in schema markup, meta tags, and local SEO so \"smoke shop Ruskin FL\" finds you on Google.",
    },
    {
      icon: "\u26A1",
      title: "Fast Loading",
      desc: "Sub-second load times on modern infrastructure. No bloated WordPress plugins slowing you down.",
    },
    {
      icon: "\u{1F512}",
      title: "You Own It",
      desc: "No vendor lock-in. Your site, your domain, your content. We hand over everything.",
    },
  ];

  const stats = [
    { num: "70%", desc: "of customers research a business online before visiting" },
    { num: "57%", desc: "won\u2019t recommend a business without a website" },
    { num: "30%", desc: "of consumers won\u2019t consider a business without a website" },
    { num: "75%", desc: "judge credibility based on web design" },
  ];

  const checklist = [
    "Custom homepage with smoke video hero",
    "Real business hours, address & phone number",
    "Product categories with descriptions",
    "Customer review showcase",
    "Mobile-responsive design",
    "Instagram integration",
    "Google Maps directions link",
    "SEO-optimized title & meta tags",
    "Dark premium design matching your brand",
    "Hosted free during review period",
  ];

  return (
    <div style={{ background: dark, color: "#fff", fontFamily: "'Cormorant Garamond', Georgia, serif", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Outfit:wght@200;300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.8s ease-out both; }

        .feature-card {
          border: 1px solid rgba(255,255,255,0.08);
          transition: all 0.4s ease;
        }
        .feature-card:hover {
          border-color: rgba(201,169,110,0.3);
          background: rgba(201,169,110,0.04) !important;
        }

        .stat-card {
          border: 1px solid rgba(255,255,255,0.06);
          transition: all 0.4s ease;
        }
        .stat-card:hover {
          border-color: rgba(201,169,110,0.2);
        }

        .check-item {
          display: flex; align-items: center; gap: 14px;
          padding: 12px 0;
          border-bottom: 1px solid rgba(255,255,255,0.04);
        }

        .ornament-line {
          display: flex; align-items: center; justify-content: center; gap: 16px;
        }
        .ornament-line::before, .ornament-line::after {
          content: '';
          width: 60px; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
        }

        .cta-btn {
          display: inline-block;
          padding: 18px 48px;
          background: transparent;
          border: 1px solid rgba(201,169,110,0.5);
          color: #c9a96e;
          font-family: 'Outfit', sans-serif;
          font-size: 13px;
          font-weight: 400;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          text-decoration: none;
          transition: all 0.4s ease;
          cursor: pointer;
        }
        .cta-btn:hover {
          background: rgba(201,169,110,0.1);
          border-color: rgba(201,169,110,0.8);
        }
        .cta-btn-solid {
          display: inline-block;
          padding: 18px 48px;
          background: #c9a96e;
          border: 1px solid #c9a96e;
          color: #0a0a0a;
          font-family: 'Outfit', sans-serif;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          text-decoration: none;
          transition: all 0.4s ease;
          cursor: pointer;
        }
        .cta-btn-solid:hover {
          background: #d4b87a;
          border-color: #d4b87a;
        }

        @media (max-width: 768px) {
          .section-pad { padding-left: 20px !important; padding-right: 20px !important; }
          .features-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: 1fr !important; }
          .cta-buttons { flex-direction: column !important; align-items: center !important; }
        }
      `}</style>

      {/* ── Back nav ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "24px 48px",
        background: "linear-gradient(180deg, rgba(10,10,10,0.95) 0%, transparent 100%)",
      }}>
        <a href="/" style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: 11, fontWeight: 400,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.5)",
          textDecoration: "none",
          transition: "color 0.3s",
        }}
        onMouseEnter={e => e.currentTarget.style.color = gold}
        onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.5)"}
        >&larr; Back to Ruskin Smokes</a>

        <span style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: 11, fontWeight: 400,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.3)",
        }}>
          ChironLabs.ai
        </span>
      </nav>

      {/* ── Hero ── */}
      <section style={{
        minHeight: "70vh",
        display: "flex", alignItems: "center", justifyContent: "center",
        textAlign: "center",
        padding: "140px 48px 80px",
        background: `radial-gradient(ellipse at 50% 80%, #1a1510 0%, ${dark} 60%)`,
        position: "relative",
      }}>
        <div style={{ position: "relative", zIndex: 2, maxWidth: 800 }}>
          <div style={{
            display: "inline-block",
            padding: "8px 24px",
            border: "1px solid rgba(201,169,110,0.3)",
            marginBottom: 32,
          }}>
            <span style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 10, fontWeight: 400,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: gold,
            }}>Free Demo &middot; No Commitment</span>
          </div>

          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(32px, 5vw, 60px)",
            fontWeight: 400,
            color: "#fff",
            lineHeight: 1.2,
            marginBottom: 24,
          }}>
            We built <span style={{ color: gold }}>Ruskin Smokes</span><br />a website.
          </h1>

          <p style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "clamp(14px, 1.8vw, 18px)",
            fontWeight: 300,
            color: "rgba(255,255,255,0.5)",
            lineHeight: 1.7,
            maxWidth: 560,
            margin: "0 auto",
          }}>
            Modern design, built-in SEO, and mobile-ready &mdash; all before you pay a cent.
          </p>
        </div>

        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          height: 100,
          background: `linear-gradient(transparent, ${dark})`,
          zIndex: 3,
        }} />
      </section>

      {/* ── Features ── */}
      <section className="section-pad" style={{ padding: "80px 48px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <p style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 11, fontWeight: 400,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.35)",
            marginBottom: 16,
          }}>What You Get</p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(28px, 4vw, 42px)",
            fontWeight: 400,
            color: "#fff",
          }}>Built For Your Business</h2>
        </div>

        <div className="features-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 1,
        }}>
          {features.map((f) => (
            <div key={f.title} className="feature-card" style={{
              padding: "40px 28px",
              background: "rgba(255,255,255,0.02)",
              textAlign: "center",
            }}>
              <div style={{ fontSize: 32, marginBottom: 16 }}>{f.icon}</div>
              <h3 style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 14, fontWeight: 500,
                letterSpacing: "0.1em",
                color: "#fff",
                marginBottom: 12,
                textTransform: "uppercase",
              }}>{f.title}</h3>
              <p style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 13, fontWeight: 300,
                color: "rgba(255,255,255,0.4)",
                lineHeight: 1.7,
              }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Stats: Why You Need a Website ── */}
      <section className="section-pad" style={{
        padding: "80px 48px",
        background: "rgba(255,255,255,0.015)",
        borderTop: "1px solid rgba(255,255,255,0.04)",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <p style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 11, fontWeight: 400,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.35)",
              marginBottom: 16,
            }}>The Cost of No Website</p>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(28px, 4vw, 42px)",
              fontWeight: 400,
              color: "#fff",
            }}>You&apos;re Leaving Money on the Table</h2>
          </div>

          <div className="stats-grid" style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 24,
          }}>
            {stats.map((s) => (
              <div key={s.num} className="stat-card" style={{
                padding: "36px 24px",
                background: "rgba(255,255,255,0.02)",
                textAlign: "center",
              }}>
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 48, fontWeight: 300,
                  color: gold,
                  marginBottom: 12,
                }}>{s.num}</p>
                <p style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: 12, fontWeight: 300,
                  color: "rgba(255,255,255,0.45)",
                  lineHeight: 1.7,
                }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What We Built ── */}
      <section className="section-pad" style={{ padding: "80px 48px", maxWidth: 700, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 11, fontWeight: 400,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.35)",
            marginBottom: 16,
          }}>The Deliverables</p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(28px, 4vw, 42px)",
            fontWeight: 400,
            color: "#fff",
          }}>What We Built For You</h2>
        </div>

        <div>
          {checklist.map((item) => (
            <div key={item} className="check-item">
              <span style={{ color: gold, fontSize: 18, flexShrink: 0 }}>&#10003;</span>
              <span style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 14, fontWeight: 300,
                color: "rgba(255,255,255,0.6)",
              }}>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── About ChironLabs ── */}
      <section className="section-pad" style={{
        padding: "80px 48px",
        background: "rgba(255,255,255,0.015)",
        borderTop: "1px solid rgba(255,255,255,0.04)",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
      }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <div className="ornament-line" style={{ marginBottom: 40 }}>
            <span style={{ fontSize: 18, color: gold, opacity: 0.7 }}>&#9884;</span>
          </div>

          <p style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 11, fontWeight: 400,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.35)",
            marginBottom: 16,
          }}>Who We Are</p>

          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(28px, 3.5vw, 38px)",
            fontWeight: 400,
            color: "#fff",
            marginBottom: 24,
          }}>About ChironLabs</h2>

          <p style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 14, fontWeight: 300,
            lineHeight: 1.9,
            color: "rgba(255,255,255,0.45)",
            marginBottom: 20,
          }}>
            ChironLabs.ai builds premium websites for local businesses using
            AI-powered design and development. We find businesses without websites,
            build them a free demo, and only charge when you love the result.
          </p>

          <p style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 14, fontWeight: 300,
            lineHeight: 1.9,
            color: "rgba(255,255,255,0.45)",
          }}>
            No contracts. No upfront fees. No templates that look like everyone else.
            Every site is custom-built to match your brand and optimized for your local market.
          </p>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section-pad" style={{
        padding: "100px 48px",
        textAlign: "center",
      }}>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(28px, 4vw, 48px)",
          fontWeight: 400,
          color: "#fff",
          lineHeight: 1.3,
          marginBottom: 16,
        }}>
          Ready to make this<br />
          <span style={{ color: gold, fontStyle: "italic" }}>your real website?</span>
        </h2>

        <p style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: 15, fontWeight: 300,
          color: "rgba(255,255,255,0.45)",
          marginBottom: 40,
          maxWidth: 440,
          margin: "0 auto 40px",
          lineHeight: 1.8,
        }}>
          No contracts. No upfront fees. You only pay when you love it.
        </p>

        <div className="cta-buttons" style={{ display: "flex", gap: 16, justifyContent: "center" }}>
          <a href="mailto:hello@chironlabs.ai" className="cta-btn-solid">
            Schedule a Free Call
          </a>
          <a href="/" className="cta-btn">
            &larr; View the Demo
          </a>
        </div>

        <p style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: 11, fontWeight: 300,
          color: "rgba(255,255,255,0.2)",
          marginTop: 48,
          lineHeight: 2,
        }}>
          This demo was built by ChironLabs.ai<br />
          We find businesses like yours and build them a site &mdash; free, until you&apos;re ready to launch.
        </p>
      </section>

      {/* ── Footer ── */}
      <footer style={{
        padding: "32px 48px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        textAlign: "center",
      }}>
        <p style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: 10, fontWeight: 300,
          letterSpacing: "0.15em",
          color: "rgba(255,255,255,0.2)",
          textTransform: "uppercase",
        }}>
          &copy; {new Date().getFullYear()} ChironLabs.ai &middot; All Rights Reserved
        </p>
      </footer>
    </div>
  );
}

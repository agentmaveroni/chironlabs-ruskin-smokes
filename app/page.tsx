"use client";
/* ─── RUSKIN SMOKES ─── Bold smoke shop · smoke video · street energy ─── */

import { useState } from "react";

export default function RuskinSmokesPage() {
  const gold = "#c9a96e";
  const dark = "#0a0a0a";

  const products = [
    { name: "Vapes", desc: "Disposable, pod systems & premium e-liquids", img: "https://images.unsplash.com/photo-1579165466814-e646cfa4a3be?w=600&h=480&fit=crop" },
    { name: "Delta Collection", desc: "Delta-8, Delta-9 gummies, carts & flower", img: "https://images.unsplash.com/photo-1612817289860-7e7f8f84d759?w=600&h=480&fit=crop" },
    { name: "CBD Products", desc: "Tinctures, edibles, topicals & concentrates", img: "https://images.unsplash.com/photo-1605039982749-c2fe1dd2a588?w=600&h=480&fit=crop" },
    { name: "Hookah", desc: "Premium hookahs, shisha tobacco & charcoal", img: "https://images.unsplash.com/photo-1574238752695-675b86d49267?w=600&h=480&fit=crop" },
    { name: "Premium Glass", desc: "Hand-blown pipes, bubblers & water pieces", img: "https://images.unsplash.com/photo-1580575658164-a1d923bbf094?w=600&h=480&fit=crop" },
    { name: "Accessories", desc: "Rolling papers, grinders, trays & more", img: "https://images.unsplash.com/photo-1599177749654-b8f5fe0b016a?w=600&h=480&fit=crop" },
  ];

  const reviews = [
    { name: "Marcus T.", stars: 5, text: "Best smoke shop in Ruskin hands down. The staff actually knows their products and helped me find exactly what I needed. Great selection of Delta-8 options." },
    { name: "Jessica R.", stars: 5, text: "Love this place! Super clean store, wide variety of vapes and glass. The prices are fair and the owner is always friendly. My go-to shop now." },
    { name: "David L.", stars: 5, text: "Huge selection of CBD and hookah supplies. Way better than driving to Tampa. They always have the latest products in stock. Highly recommend." },
  ];

  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  return (
    <div style={{ background: dark, color: "#fff", fontFamily: "'DM Sans', sans-serif", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }

        .smoke-video {
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 100%;
          object-fit: cover;
          opacity: 0.4;
          pointer-events: none;
          z-index: 1;
        }

        @keyframes titleSlam {
          0% { opacity: 0; transform: scale(1.3); }
          60% { opacity: 1; }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes subtitleSlide {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .title-slam { animation: titleSlam 1s ease-out 0.3s both; }
        .subtitle-slide { animation: subtitleSlide 0.8s ease-out 1s both; }
        .fade-up { animation: fadeUp 0.8s ease-out both; }

        .product-card {
          position: relative;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.3s ease;
        }
        .product-card:hover { transform: translateY(-4px); }
        .product-card img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform 0.5s ease;
        }
        .product-card:hover img { transform: scale(1.08); }

        .review-card {
          border: 2px solid rgba(255,255,255,0.06);
          transition: all 0.3s ease;
        }
        .review-card:hover {
          border-color: rgba(201,169,110,0.4);
          transform: translateY(-2px);
        }

        .cta-button {
          display: inline-block;
          padding: 18px 48px;
          background: ${gold};
          color: #0a0a0a;
          font-family: 'Bebas Neue', sans-serif;
          font-size: 20px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          transition: all 0.3s ease;
          cursor: pointer;
          border: none;
        }
        .cta-button:hover {
          background: #d4b37e;
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(201,169,110,0.3);
        }

        .stat-box {
          border: 2px solid rgba(255,255,255,0.08);
          transition: border-color 0.3s;
        }
        .stat-box:hover { border-color: rgba(201,169,110,0.3); }

        @media (max-width: 768px) {
          .hero-title { font-size: 64px !important; }
          .hero-sub { font-size: 28px !important; }
          .section-pad { padding-left: 20px !important; padding-right: 20px !important; }
          .product-grid { grid-template-columns: 1fr !important; }
          .reviews-grid { grid-template-columns: 1fr !important; }
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .info-grid { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr !important; text-align: center !important; }
          .nav-links { display: none !important; }
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
          .gallery-strip { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>

      {/* ── Nav ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "20px 48px",
        background: "linear-gradient(180deg, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.6) 70%, transparent 100%)",
      }}>
        <span style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 24,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "#fff",
        }}>
          Ruskin Smokes
        </span>
        <div className="nav-links" style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {[
            { label: "Shop", href: "#shop" },
            { label: "Reviews", href: "#reviews" },
            { label: "About", href: "#about" },
            { label: "Visit", href: "#visit" },
          ].map(link => (
            <a key={link.label} href={link.href} style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 16,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: hoveredNav === link.label ? gold : "rgba(255,255,255,0.7)",
              textDecoration: "none",
              transition: "color 0.3s",
            }}
            onMouseEnter={() => setHoveredNav(link.label)}
            onMouseLeave={() => setHoveredNav(null)}
            >{link.label}</a>
          ))}
          <a href="tel:+18139479354" style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 16,
            letterSpacing: "0.06em",
            padding: "8px 20px",
            background: gold,
            color: dark,
            textDecoration: "none",
          }}>Call Now</a>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section style={{
        minHeight: "100vh",
        display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        background: `radial-gradient(ellipse at 50% 80%, #1a1510 0%, ${dark} 60%)`,
      }}>
        <video className="smoke-video" autoPlay muted loop playsInline src="/smoke.mp4" />

        <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 20px" }}>
          {/* Fleur-de-lis */}
          <div className="subtitle-slide" style={{ fontSize: 36, color: gold, marginBottom: 16 }}>&#9884;</div>

          <h1 className="title-slam hero-title" style={{
            fontFamily: "'Bebas Neue', 'Impact', sans-serif",
            fontSize: "clamp(72px, 14vw, 160px)",
            fontWeight: 400,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            color: "#fff",
            lineHeight: 0.9,
            textShadow: "0 4px 40px rgba(0,0,0,0.6)",
          }}>
            Ruskin<br />Smokes
          </h1>

          <p className="subtitle-slide hero-sub" style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(24px, 5vw, 48px)",
            color: gold,
            marginTop: 8,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}>
            Smoke Shop
          </p>

          <p className="subtitle-slide" style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 14, fontWeight: 400,
            color: "rgba(255,255,255,0.5)",
            marginTop: 24,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}>
            Vapes &bull; Delta &bull; CBD &bull; Hookah &bull; Glass
          </p>

          <div className="subtitle-slide" style={{ marginTop: 40 }}>
            <a href="#shop" className="cta-button">Shop Our Collection</a>
          </div>
        </div>

        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          height: 120,
          background: `linear-gradient(transparent, ${dark})`,
          zIndex: 3,
        }} />
      </section>

      {/* ── Products with Photos ── */}
      <section id="shop" className="section-pad" style={{ padding: "100px 48px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13, fontWeight: 500,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: gold,
            marginBottom: 12,
          }}>What We Carry</p>
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(36px, 5vw, 56px)",
            color: "#fff",
            letterSpacing: "0.04em",
          }}>Our Collection</h2>
        </div>

        <div className="product-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 16,
        }}>
          {products.map((p, i) => (
            <div key={p.name} className="product-card" style={{ aspectRatio: "5/4" }}
              onMouseEnter={() => setHoveredProduct(i)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <img src={p.img} alt={p.name} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{
                position: "absolute", inset: 0, zIndex: 2,
                background: hoveredProduct === i
                  ? "linear-gradient(0deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%)"
                  : "linear-gradient(0deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)",
                transition: "background 0.3s",
                display: "flex", flexDirection: "column", justifyContent: "flex-end",
                padding: "24px",
              }}>
                <p style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 28,
                  color: "#fff",
                  letterSpacing: "0.04em",
                  marginBottom: 4,
                }}>{p.name}</p>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13, fontWeight: 400,
                  color: "rgba(255,255,255,0.6)",
                  lineHeight: 1.5,
                }}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Gallery Strip ── */}
      <section style={{ padding: "0", overflow: "hidden" }}>
        <div className="gallery-strip" style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 0,
        }}>
          {[
            "https://images.unsplash.com/photo-1511302188604-d1d5ba206381?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1630175772812-3368aad7982d?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1598968255928-108f28e37e12?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1633194454925-4741c7104a1e?w=400&h=400&fit=crop",
          ].map((src, i) => (
            <div key={i} style={{ aspectRatio: "1/1", overflow: "hidden" }}>
              <img src={src} alt="Store atmosphere" loading="lazy" style={{
                width: "100%", height: "100%", objectFit: "cover",
                filter: "brightness(0.6) contrast(1.1)",
                transition: "transform 0.5s, filter 0.3s",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.filter = "brightness(0.8) contrast(1)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.filter = "brightness(0.6) contrast(1.1)"; }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* ── Reviews ── */}
      <section id="reviews" className="section-pad" style={{ padding: "100px 48px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13, fontWeight: 500,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: gold,
              marginBottom: 12,
            }}>4.5 &#9733; on Google</p>
            <h2 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(36px, 5vw, 56px)",
              color: "#fff",
              letterSpacing: "0.04em",
            }}>235+ Reviews</h2>
          </div>

          <div className="reviews-grid" style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
          }}>
            {reviews.map((r) => (
              <div key={r.name} className="review-card" style={{
                padding: "32px 24px",
                background: "rgba(255,255,255,0.03)",
              }}>
                <div style={{ marginBottom: 16 }}>
                  {Array.from({ length: r.stars }).map((_, si) => (
                    <span key={si} style={{ color: gold, fontSize: 18, marginRight: 2 }}>&#9733;</span>
                  ))}
                </div>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 15,
                  fontWeight: 400,
                  lineHeight: 1.7,
                  color: "rgba(255,255,255,0.65)",
                  marginBottom: 20,
                }}>
                  &ldquo;{r.text}&rdquo;
                </p>
                <p style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 18,
                  letterSpacing: "0.06em",
                  color: "rgba(255,255,255,0.8)",
                }}>{r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="section-pad" style={{
        padding: "100px 48px",
        background: "rgba(255,255,255,0.02)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="about-grid" style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}>
            <div>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13, fontWeight: 500,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: gold,
                marginBottom: 12,
              }}>About Us</p>
              <h2 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(32px, 4vw, 48px)",
                color: "#fff",
                letterSpacing: "0.04em",
                marginBottom: 24,
                lineHeight: 1.1,
              }}>
                Ruskin&apos;s Go-To<br />Smoke Shop
              </h2>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 15, fontWeight: 400,
                lineHeight: 1.8,
                color: "rgba(255,255,255,0.5)",
                marginBottom: 20,
              }}>
                Ruskin Smokes is your one-stop destination for everything smoke and vape
                in the Ruskin, FL area. We carry a wide variety of premium products at
                competitive prices — from the latest vape devices to hand-blown glass
                and artisan hookah setups.
              </p>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 15, fontWeight: 400,
                lineHeight: 1.8,
                color: "rgba(255,255,255,0.5)",
              }}>
                Our knowledgeable staff is always ready to help you find exactly what
                you&apos;re looking for. Whether you&apos;re a seasoned connoisseur or just
                exploring, we&apos;ll make sure you leave happy.
              </p>
            </div>

            <div className="stats-grid" style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}>
              {[
                { num: "4.5★", label: "Google Rating" },
                { num: "235+", label: "Google Reviews" },
                { num: "500+", label: "Products In Stock" },
                { num: "7", label: "Days a Week" },
              ].map(stat => (
                <div key={stat.label} className="stat-box" style={{
                  padding: "32px 20px",
                  textAlign: "center",
                  background: "rgba(255,255,255,0.02)",
                }}>
                  <p style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 40,
                    color: gold,
                    marginBottom: 8,
                    letterSpacing: "0.02em",
                  }}>{stat.num}</p>
                  <p style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 11, fontWeight: 500,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.4)",
                  }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Hours & Location ── */}
      <section id="visit" className="section-pad" style={{ padding: "100px 48px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13, fontWeight: 500,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: gold,
            marginBottom: 12,
          }}>Come See Us</p>
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(36px, 5vw, 56px)",
            color: "#fff",
            letterSpacing: "0.04em",
            marginBottom: 48,
          }}>Visit The Shop</h2>

          <div className="info-grid" style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 48,
            textAlign: "center",
          }}>
            <div>
              <p style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 22,
                letterSpacing: "0.08em",
                color: "#fff",
                marginBottom: 16,
              }}>Hours</p>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14, fontWeight: 400,
                lineHeight: 2,
                color: "rgba(255,255,255,0.5)",
              }}>
                <p>Mon &ndash; Sat: 9am &ndash; 9pm</p>
                <p>Sunday: 10am &ndash; 8pm</p>
              </div>
            </div>

            <div>
              <p style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 22,
                letterSpacing: "0.08em",
                color: "#fff",
                marginBottom: 16,
              }}>Location</p>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14, fontWeight: 400,
                lineHeight: 2,
                color: "rgba(255,255,255,0.5)",
              }}>
                2406 E College Ave #1<br />
                Ruskin, FL 33570<br />
                <a href="tel:+18139479354" style={{ color: gold, textDecoration: "none", fontWeight: 600 }}>(813) 947-9354</a>
              </p>
            </div>

            <div>
              <p style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 22,
                letterSpacing: "0.08em",
                color: "#fff",
                marginBottom: 16,
              }}>Follow Us</p>
              <a href="https://www.instagram.com/ruskinsmokes1/" target="_blank" rel="noopener noreferrer" style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14, fontWeight: 500,
                color: gold,
                textDecoration: "none",
              }}>@ruskinsmokes1</a>
            </div>
          </div>

          <div style={{ marginTop: 48, display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="https://www.google.com/maps/search/?api=1&query=2406+E+College+Ave+%231+Ruskin+FL+33570"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button"
            >
              Get Directions
            </a>
            <a href="tel:+18139479354" className="cta-button" style={{
              background: "transparent",
              border: `2px solid ${gold}`,
              color: gold,
            }}>
              Call Us
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="section-pad" style={{
        padding: "48px 48px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}>
        <div className="footer-grid" style={{
          maxWidth: 1000, margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          gap: 32,
          alignItems: "center",
        }}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 11, fontWeight: 400,
            color: "rgba(255,255,255,0.25)",
          }}>
            <a href="/why-chiron" style={{
              color: "rgba(255,255,255,0.25)",
              textDecoration: "none",
              transition: "color 0.3s",
            }}
            onMouseEnter={e => e.currentTarget.style.color = gold}
            onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.25)"}
            >Built by ChironLabs.ai</a>
          </p>

          <div style={{ textAlign: "center" }}>
            <span style={{ fontSize: 24, color: gold, opacity: 0.6 }}>&#9884;</span>
            <br />
            <span style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 20,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.6)",
            }}>Ruskin Smokes</span>
          </div>

          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 11, fontWeight: 400,
            color: "rgba(255,255,255,0.25)",
            textAlign: "right",
          }}>
            &copy; {new Date().getFullYear()} All Rights Reserved
          </p>
        </div>
      </footer>
    </div>
  );
}

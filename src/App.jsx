import React, { useState, useEffect, useRef } from "react";
import { NAV_LINKS, PROGRAMS, STATS, EVENTS, TESTIMONIALS } from "./uitls/data";

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function AnimatedSection({ children, className = "", delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export default function MaktabImamia() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{
        fontFamily: "'Crimson Text', Georgia, serif",
        background: "#f8f5ef",
        color: "#1a1a2e",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0d1b3e; }
        ::-webkit-scrollbar-thumb { background: #c9a227; border-radius: 3px; }
        .cinzel { font-family: 'Cinzel', serif; }
        .gold-text { color: #c9a227; }
        .nav-link { position: relative; cursor: pointer; transition: color 0.3s; }
        .nav-link::after { content: ''; position: absolute; bottom: -4px; left: 0; right: 0; height: 2px; background: #c9a227; transform: scaleX(0); transition: transform 0.3s; transform-origin: center; }
        .nav-link:hover::after, .nav-link.active::after { transform: scaleX(1); }
        .nav-link:hover, .nav-link.active { color: #c9a227; }
        .btn-gold { background: linear-gradient(135deg, #c9a227, #e8c85a, #c9a227); color: #0d1b3e; font-family: 'Cinzel', serif; font-weight: 700; letter-spacing: 0.08em; border: none; cursor: pointer; transition: all 0.3s; background-size: 200% auto; }
        .btn-gold:hover { background-position: right center; transform: translateY(-2px); box-shadow: 0 8px 25px rgba(201,162,39,0.4); }
        .btn-outline { border: 2px solid #c9a227; color: #c9a227; background: transparent; font-family: 'Cinzel', serif; font-weight: 600; letter-spacing: 0.08em; cursor: pointer; transition: all 0.3s; }
        .btn-outline:hover { background: #c9a227; color: #0d1b3e; transform: translateY(-2px); }
        .program-card { background: white; border: 1px solid rgba(201,162,39,0.2); transition: all 0.35s; position: relative; overflow: hidden; }
        .program-card::before { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, #0d1b3e, #1a2f5e); opacity: 0; transition: opacity 0.35s; }
        .program-card:hover::before { opacity: 1; }
        .program-card:hover { transform: translateY(-8px); box-shadow: 0 20px 50px rgba(13,27,62,0.25); border-color: #c9a227; }
        .program-card:hover .card-content { color: white; }
        .program-card:hover .card-level { background: rgba(201,162,39,0.2); color: #e8c85a; }
        .card-content { position: relative; z-index: 1; transition: color 0.35s; }
        .card-level { transition: all 0.35s; }
        .stat-item { text-align: center; }
        .testimonial-card { background: white; border-left: 4px solid #c9a227; box-shadow: 0 4px 20px rgba(13,27,62,0.08); }
        .event-card { border-bottom: 1px solid rgba(201,162,39,0.2); transition: all 0.2s; }
        .event-card:hover { background: rgba(201,162,39,0.05); padding-left: 1.5rem; }
        .arabic-pattern { background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9a227' fill-opacity='0.06'%3E%3Cpath d='M30 0l8.66 15H21.34L30 0zm0 60l-8.66-15h17.32L30 60zM0 30l15-8.66v17.32L0 30zm60 0l-15 8.66V21.34L60 30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E"); }
        .hero-ornament { position: absolute; opacity: 0.07; pointer-events: none; }
        @keyframes fadeDown { from { opacity:0; transform: translateY(-20px); } to { opacity:1; transform: translateY(0); } }
        @keyframes fadeUp { from { opacity:0; transform: translateY(30px); } to { opacity:1; transform: translateY(0); } }
        @keyframes shimmer { 0%,100% { opacity:0.6; } 50% { opacity:1; } }
        .hero-title { animation: fadeDown 1s ease 0.3s both; }
        .hero-sub { animation: fadeUp 1s ease 0.6s both; }
        .hero-buttons { animation: fadeUp 1s ease 0.9s both; }
        .crescent { animation: shimmer 3s ease-in-out infinite; }
      `}</style>

      {/* NAVBAR */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? "rgba(10,20,50,0.97)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201,162,39,0.3)" : "none",
          transition: "all 0.4s ease",
          padding: "0 2rem",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 72,
          }}
        >
          <div
            style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
          >
            <img
              src="/mnt/user-data/uploads/Gemini_Generated_Image_xi3el1xi3el1xi3e.png"
              alt="Logo"
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
            <div>
              <div
                className="cinzel"
                style={{
                  color: "#c9a227",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  lineHeight: 1.2,
                }}
              >
                MAKTAB IMAMIA
              </div>
              <div
                style={{
                  color: "rgba(255,255,255,0.6)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.15em",
                }}
              >
                JAMAUTIYA SADAT
              </div>
            </div>
          </div>
          <div
            style={{ display: "flex", gap: "2rem", alignItems: "center" }}
            className="hidden-mobile"
          >
            {NAV_LINKS.map((l) => (
              <span
                key={l}
                className={`nav-link cinzel ${activeNav === l ? "active" : ""}`}
                style={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  fontWeight: 600,
                }}
                onClick={() => setActiveNav(l)}
              >
                {l}
              </span>
            ))}
          </div>
          <button
            className="btn-gold cinzel"
            style={{
              padding: "0.5rem 1.25rem",
              fontSize: "0.7rem",
              letterSpacing: "0.1em",
              borderRadius: 2,
            }}
          >
            ENROLL NOW
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section
        style={{
          minHeight: "100vh",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(160deg, #070e24 0%, #0d1b3e 50%, #0a2340 100%)",
          overflow: "hidden",
        }}
      >
        {/* Background arabesque */}
        <div
          className="arabic-pattern"
          style={{ position: "absolute", inset: 0 }}
        />
        {/* Glow orbs */}
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "10%",
            width: 400,
            height: 400,
            background:
              "radial-gradient(circle, rgba(201,162,39,0.12) 0%, transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            right: "5%",
            width: 500,
            height: 500,
            background:
              "radial-gradient(circle, rgba(13,50,100,0.5) 0%, transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />
        {/* Crescent */}
        <div
          className="crescent"
          style={{
            position: "absolute",
            top: "8%",
            right: "8%",
            fontSize: "5rem",
            color: "#c9a227",
            opacity: 0.4,
          }}
        >
          ☽
        </div>
        <div
          className="crescent"
          style={{
            position: "absolute",
            bottom: "15%",
            left: "5%",
            fontSize: "3rem",
            color: "#c9a227",
            opacity: 0.2,
            animationDelay: "1.5s",
          }}
        >
          ☽
        </div>

        <div
          style={{
            textAlign: "center",
            padding: "0 2rem",
            maxWidth: 900,
            zIndex: 2,
          }}
        >
          <div
            className="hero-sub"
            style={{
              color: "#c9a227",
              fontSize: "0.8rem",
              letterSpacing: "0.3em",
              marginBottom: "1.5rem",
              fontFamily: "Cinzel, serif",
              fontWeight: 600,
            }}
          >
            ✦ KNOWLEDGE · FAITH · ETHICS ✦
          </div>
          <h1
            className="hero-title cinzel"
            style={{
              fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
              color: "white",
              fontWeight: 900,
              lineHeight: 1.1,
              marginBottom: "1.5rem",
              textShadow: "0 2px 30px rgba(0,0,0,0.5)",
            }}
          >
            MAKTAB
            <br />
            <span style={{ color: "#c9a227" }}>IMAMIA</span>
          </h1>
          <div
            className="hero-sub"
            style={{
              color: "rgba(255,255,255,0.5)",
              fontSize: "0.9rem",
              letterSpacing: "0.25em",
              fontFamily: "Cinzel, serif",
              marginBottom: "1.5rem",
            }}
          >
            JAMAUTIYA SADAT
          </div>
          <p
            className="hero-sub"
            style={{
              color: "rgba(255,255,255,0.7)",
              fontSize: "clamp(1rem, 2vw, 1.25rem)",
              lineHeight: 1.8,
              maxWidth: 650,
              margin: "0 auto 3rem",
              fontStyle: "italic",
            }}
          >
            A sanctuary of learning where the timeless wisdom of Islam meets the
            pursuit of academic excellence — nurturing scholars, believers, and
            leaders of tomorrow.
          </p>
          <div
            className="hero-buttons"
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              className="btn-gold"
              style={{
                padding: "0.9rem 2.5rem",
                fontSize: "0.8rem",
                letterSpacing: "0.12em",
                borderRadius: 2,
              }}
            >
              BEGIN YOUR JOURNEY
            </button>
            <button
              className="btn-outline"
              style={{
                padding: "0.9rem 2.5rem",
                fontSize: "0.8rem",
                letterSpacing: "0.12em",
                borderRadius: 2,
              }}
            >
              EXPLORE PROGRAMS
            </button>
          </div>
        </div>

        {/* Decorative bottom border */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 3,
            background:
              "linear-gradient(90deg, transparent, #c9a227, transparent)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            color: "#c9a227",
            opacity: 0.5,
            fontSize: "1.5rem",
            paddingBottom: "1rem",
          }}
        >
          ⌄
        </div>
      </section>

      {/* STATS BAND */}
      <section style={{ background: "#0d1b3e", padding: "3rem 2rem" }}>
        <div
          style={{
            maxWidth: 1000,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "2rem",
          }}
        >
          {STATS.map((s, i) => (
            <AnimatedSection
              key={s.label}
              delay={i * 0.1}
              className="stat-item"
            >
              <div
                className="cinzel"
                style={{
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  color: "#c9a227",
                  fontWeight: 900,
                  lineHeight: 1,
                }}
              >
                {s.value}
              </div>
              <div
                style={{
                  color: "rgba(255,255,255,0.6)",
                  fontSize: "0.8rem",
                  letterSpacing: "0.1em",
                  marginTop: "0.5rem",
                  fontFamily: "Cinzel, serif",
                }}
              >
                {s.label}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section
        style={{
          padding: "7rem 2rem",
          background: "#f8f5ef",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="arabic-pattern"
          style={{ position: "absolute", inset: 0, opacity: 0.5 }}
        />
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "5rem",
            alignItems: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          <AnimatedSection>
            <div style={{ position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  top: -20,
                  left: -20,
                  width: "100%",
                  height: "100%",
                  border: "2px solid rgba(201,162,39,0.3)",
                  borderRadius: 4,
                  zIndex: 0,
                }}
              />
              <img
                src="/mnt/user-data/uploads/Gemini_Generated_Image_xi3el1xi3el1xi3e.png"
                alt="School Logo"
                style={{
                  width: "100%",
                  maxWidth: 380,
                  display: "block",
                  position: "relative",
                  zIndex: 1,
                  filter: "drop-shadow(0 20px 50px rgba(13,27,62,0.2))",
                }}
              />
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div
              className="cinzel gold-text"
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.25em",
                marginBottom: "1rem",
              }}
            >
              ✦ OUR HERITAGE ✦
            </div>
            <h2
              className="cinzel"
              style={{
                fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                color: "#0d1b3e",
                fontWeight: 900,
                lineHeight: 1.2,
                marginBottom: "1.5rem",
              }}
            >
              Rooted in Faith,
              <br />
              <span style={{ color: "#c9a227" }}>Reaching for Excellence</span>
            </h2>
            <p
              style={{
                color: "#444",
                lineHeight: 1.9,
                fontSize: "1.05rem",
                marginBottom: "1.25rem",
              }}
            >
              For over two decades, Maktab Imamia — Jamautiya Sadat has stood as
              a beacon of Islamic education, weaving together the sacred threads
              of Quranic knowledge, authentic scholarship, and character
              formation.
            </p>
            <p
              style={{
                color: "#444",
                lineHeight: 1.9,
                fontSize: "1.05rem",
                marginBottom: "2rem",
              }}
            >
              Our philosophy is simple yet profound: every student carries an
              innate light. Our role is to kindle it through the illumination of
              knowledge, the warmth of faith, and the strength of ethics.
            </p>
            <div style={{ display: "flex", gap: "2rem" }}>
              {["Knowledge", "Faith", "Ethics"].map((v) => (
                <div key={v} style={{ textAlign: "center" }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      background: "#0d1b3e",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 0.5rem",
                      border: "2px solid #c9a227",
                    }}
                  >
                    <span style={{ color: "#c9a227", fontSize: "1.2rem" }}>
                      {v === "Knowledge" ? "📖" : v === "Faith" ? "☪️" : "⚖️"}
                    </span>
                  </div>
                  <div
                    className="cinzel"
                    style={{
                      fontSize: "0.7rem",
                      color: "#0d1b3e",
                      letterSpacing: "0.1em",
                      fontWeight: 700,
                    }}
                  >
                    {v.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* PROGRAMS */}
      <section
        style={{
          padding: "7rem 2rem",
          background: "#0d1b3e",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="arabic-pattern"
          style={{ position: "absolute", inset: 0 }}
        />
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            position: "relative",
            zIndex: 1,
          }}
        >
          <AnimatedSection
            style={{ textAlign: "center", marginBottom: "4rem" }}
          >
            <div
              className="cinzel gold-text"
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.25em",
                marginBottom: "1rem",
              }}
            >
              ✦ ACADEMIC OFFERINGS ✦
            </div>
            <h2
              className="cinzel"
              style={{
                fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                color: "white",
                fontWeight: 900,
              }}
            >
              Our <span style={{ color: "#c9a227" }}>Programs</span>
            </h2>
            <div
              style={{
                width: 60,
                height: 2,
                background: "#c9a227",
                margin: "1.5rem auto 0",
              }}
            />
          </AnimatedSection>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {PROGRAMS.map((p, i) => (
              <AnimatedSection key={p.title} delay={i * 0.1}>
                <div
                  className="program-card"
                  style={{ padding: "2rem", borderRadius: 4 }}
                >
                  <div className="card-content">
                    <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
                      {p.icon}
                    </div>
                    <h3
                      className="cinzel"
                      style={{
                        fontSize: "1rem",
                        color: "#0d1b3e",
                        fontWeight: 700,
                        marginBottom: "0.75rem",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {p.title}
                    </h3>
                    <p
                      style={{
                        color: "#666",
                        lineHeight: 1.7,
                        fontSize: "0.95rem",
                        marginBottom: "1.25rem",
                      }}
                    >
                      {p.desc}
                    </p>
                    <span
                      className="card-level"
                      style={{
                        display: "inline-block",
                        padding: "0.25rem 0.75rem",
                        background: "rgba(13,27,62,0.08)",
                        color: "#0d1b3e",
                        borderRadius: 2,
                        fontSize: "0.7rem",
                        fontFamily: "Cinzel, serif",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {p.level}
                    </span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "7rem 2rem", background: "#f8f5ef" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimatedSection
            style={{ textAlign: "center", marginBottom: "4rem" }}
          >
            <div
              className="cinzel gold-text"
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.25em",
                marginBottom: "1rem",
              }}
            >
              ✦ VOICES OF OUR COMMUNITY ✦
            </div>
            <h2
              className="cinzel"
              style={{
                fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                color: "#0d1b3e",
                fontWeight: 900,
              }}
            >
              What Our <span style={{ color: "#c9a227" }}>Community Says</span>
            </h2>
            <div
              style={{
                width: 60,
                height: 2,
                background: "#c9a227",
                margin: "1.5rem auto 0",
              }}
            />
          </AnimatedSection>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "2rem",
            }}
          >
            {TESTIMONIALS.map((t, i) => (
              <AnimatedSection key={t.name} delay={i * 0.15}>
                <div
                  className="testimonial-card"
                  style={{ padding: "2rem", borderRadius: 4 }}
                >
                  <div
                    style={{
                      fontSize: "3rem",
                      color: "#c9a227",
                      lineHeight: 1,
                      marginBottom: "1rem",
                      fontFamily: "Georgia, serif",
                    }}
                  >
                    "
                  </div>
                  <p
                    style={{
                      color: "#555",
                      lineHeight: 1.8,
                      fontStyle: "italic",
                      fontSize: "1rem",
                      marginBottom: "1.5rem",
                    }}
                  >
                    {t.text}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        background: "#0d1b3e",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#c9a227",
                        fontFamily: "Cinzel, serif",
                        fontWeight: 700,
                        fontSize: "1.1rem",
                      }}
                    >
                      {t.initial}
                    </div>
                    <div>
                      <div
                        className="cinzel"
                        style={{
                          fontWeight: 700,
                          color: "#0d1b3e",
                          fontSize: "0.85rem",
                        }}
                      >
                        {t.name}
                      </div>
                      <div
                        style={{
                          color: "#c9a227",
                          fontSize: "0.75rem",
                          fontFamily: "Cinzel, serif",
                          letterSpacing: "0.1em",
                        }}
                      >
                        {t.role}
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section style={{ padding: "7rem 2rem", background: "#0d1b3e" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <AnimatedSection
            style={{ textAlign: "center", marginBottom: "4rem" }}
          >
            <div
              className="cinzel gold-text"
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.25em",
                marginBottom: "1rem",
              }}
            >
              ✦ UPCOMING ✦
            </div>
            <h2
              className="cinzel"
              style={{
                fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                color: "white",
                fontWeight: 900,
              }}
            >
              School <span style={{ color: "#c9a227" }}>Events</span>
            </h2>
            <div
              style={{
                width: 60,
                height: 2,
                background: "#c9a227",
                margin: "1.5rem auto 0",
              }}
            />
          </AnimatedSection>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {EVENTS.map((e, i) => (
              <AnimatedSection key={e.title} delay={i * 0.1}>
                <div
                  className="event-card"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "2rem",
                    padding: "1.5rem 0.5rem",
                    transition: "all 0.2s",
                  }}
                >
                  <div style={{ textAlign: "center", minWidth: 60 }}>
                    <div
                      className="cinzel"
                      style={{
                        color: "#c9a227",
                        fontSize: "0.7rem",
                        letterSpacing: "0.15em",
                      }}
                    >
                      {e.month}
                    </div>
                    <div
                      className="cinzel"
                      style={{
                        color: "white",
                        fontSize: "2rem",
                        fontWeight: 900,
                        lineHeight: 1,
                      }}
                    >
                      {e.day}
                    </div>
                  </div>
                  <div
                    style={{
                      width: 1,
                      height: 50,
                      background: "rgba(201,162,39,0.3)",
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div
                      className="cinzel"
                      style={{
                        color: "white",
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        marginBottom: "0.25rem",
                      }}
                    >
                      {e.title}
                    </div>
                    <div
                      style={{
                        color: "#c9a227",
                        fontSize: "0.8rem",
                        fontFamily: "Cinzel, serif",
                      }}
                    >
                      {e.time}
                    </div>
                  </div>
                  <div
                    style={{
                      color: "rgba(201,162,39,0.4)",
                      fontSize: "1.2rem",
                    }}
                  >
                    →
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSIONS CTA */}
      <section
        style={{
          padding: "7rem 2rem",
          background: "linear-gradient(135deg, #f8f5ef 0%, #ede8dc 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="arabic-pattern"
          style={{ position: "absolute", inset: 0 }}
        />
        <AnimatedSection
          style={{ textAlign: "center", position: "relative", zIndex: 1 }}
        >
          <div style={{ maxWidth: 600, margin: "0 auto" }}>
            <div
              className="cinzel gold-text"
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.25em",
                marginBottom: "1rem",
              }}
            >
              ✦ ADMISSIONS OPEN ✦
            </div>
            <h2
              className="cinzel"
              style={{
                fontSize: "clamp(2rem, 4vw, 3.2rem)",
                color: "#0d1b3e",
                fontWeight: 900,
                lineHeight: 1.2,
                marginBottom: "1.5rem",
              }}
            >
              Begin a Journey of
              <br />
              <span style={{ color: "#c9a227" }}>Lifelong Learning</span>
            </h2>
            <p
              style={{
                color: "#666",
                lineHeight: 1.8,
                fontSize: "1.05rem",
                marginBottom: "2.5rem",
              }}
            >
              Enroll your child in an environment where every lesson is an act
              of worship and every graduate carries the light of knowledge into
              the world.
            </p>
            <div
              style={{
                display: "flex",
                gap: "1rem",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <button
                className="btn-gold"
                style={{
                  padding: "1rem 2.5rem",
                  fontSize: "0.8rem",
                  letterSpacing: "0.12em",
                  borderRadius: 2,
                }}
              >
                APPLY FOR ADMISSION
              </button>
              <button
                className="btn-outline"
                style={{
                  padding: "1rem 2.5rem",
                  fontSize: "0.8rem",
                  letterSpacing: "0.12em",
                  borderRadius: 2,
                  borderColor: "#0d1b3e",
                  color: "#0d1b3e",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#0d1b3e";
                  e.target.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "transparent";
                  e.target.style.color = "#0d1b3e";
                }}
              >
                DOWNLOAD PROSPECTUS
              </button>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: "#070e24",
          padding: "4rem 2rem 2rem",
          borderTop: "1px solid rgba(201,162,39,0.2)",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "3rem",
              marginBottom: "3rem",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginBottom: "1rem",
                }}
              >
                <img
                  src="/mnt/user-data/uploads/Gemini_Generated_Image_xi3el1xi3el1xi3e.png"
                  alt="Logo"
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />
                <div>
                  <div
                    className="cinzel"
                    style={{
                      color: "#c9a227",
                      fontSize: "0.8rem",
                      fontWeight: 700,
                    }}
                  >
                    MAKTAB IMAMIA
                  </div>
                  <div
                    style={{
                      color: "rgba(255,255,255,0.4)",
                      fontSize: "0.6rem",
                      letterSpacing: "0.15em",
                    }}
                  >
                    JAMAUTIYA SADAT
                  </div>
                </div>
              </div>
              <p
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontSize: "0.9rem",
                  lineHeight: 1.7,
                }}
              >
                Nurturing minds, purifying hearts, and building a better Ummah —
                one student at a time.
              </p>
            </div>
            <div>
              <div
                className="cinzel"
                style={{
                  color: "#c9a227",
                  fontSize: "0.75rem",
                  letterSpacing: "0.2em",
                  marginBottom: "1.25rem",
                }}
              >
                QUICK LINKS
              </div>
              {NAV_LINKS.map((l) => (
                <div
                  key={l}
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    fontSize: "0.9rem",
                    marginBottom: "0.6rem",
                    cursor: "pointer",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "#c9a227")}
                  onMouseLeave={(e) =>
                    (e.target.style.color = "rgba(255,255,255,0.5)")
                  }
                >
                  {l}
                </div>
              ))}
            </div>
            <div>
              <div
                className="cinzel"
                style={{
                  color: "#c9a227",
                  fontSize: "0.75rem",
                  letterSpacing: "0.2em",
                  marginBottom: "1.25rem",
                }}
              >
                CONTACT US
              </div>
              {[
                { icon: "📍", text: "Jamautiya Sadat Premises" },
                { icon: "📞", text: "+27 000 000 0000" },
                { icon: "✉️", text: "info@maktabimamia.ac" },
                { icon: "🕐", text: "Mon–Fri: 7:30AM – 3:30PM" },
              ].map((c) => (
                <div
                  key={c.text}
                  style={{
                    display: "flex",
                    gap: "0.75rem",
                    color: "rgba(255,255,255,0.5)",
                    fontSize: "0.9rem",
                    marginBottom: "0.75rem",
                    alignItems: "flex-start",
                  }}
                >
                  <span>{c.icon}</span>
                  <span>{c.text}</span>
                </div>
              ))}
            </div>
            <div>
              <div
                className="cinzel"
                style={{
                  color: "#c9a227",
                  fontSize: "0.75rem",
                  letterSpacing: "0.2em",
                  marginBottom: "1.25rem",
                }}
              >
                OUR VALUES
              </div>
              <div
                style={{
                  color: "rgba(255,255,255,0.7)",
                  fontSize: "1.8rem",
                  lineHeight: 2,
                  letterSpacing: "0.1em",
                  fontFamily: "Cinzel, serif",
                }}
              >
                {["Knowledge", "Faith", "Ethics"].map((v) => (
                  <div
                    key={v}
                    style={{
                      borderBottom: "1px solid rgba(201,162,39,0.15)",
                      paddingBottom: "0.5rem",
                      marginBottom: "0.5rem",
                      fontSize: "0.9rem",
                      color: "rgba(255,255,255,0.5)",
                    }}
                  >
                    <span style={{ color: "#c9a227", marginRight: "0.5rem" }}>
                      ✦
                    </span>
                    {v}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div
            style={{
              borderTop: "1px solid rgba(201,162,39,0.15)",
              paddingTop: "1.5rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <div
              style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.8rem" }}
            >
              © 2026 Maktab Imamia — Jamautiya Sadat. All rights reserved.
            </div>
            <div
              className="cinzel"
              style={{
                color: "rgba(201,162,39,0.5)",
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
              }}
            >
              KNOWLEDGE · FAITH · ETHICS
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

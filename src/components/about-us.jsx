import { useState, useEffect, useRef } from "react";

/* ─── Scroll-reveal hook ─── */
function useInView(threshold = 0.12) {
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

function Reveal({
  children,
  delay = 0,
  dir = "up",
  className = "",
  style = {},
}) {
  const [ref, inView] = useInView();
  const translate =
    dir === "up"
      ? "translateY(45px)"
      : dir === "left"
      ? "translateX(-45px)"
      : dir === "right"
      ? "translateX(45px)"
      : "translateY(45px)";
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : translate,
        transition: `opacity 0.75s ease ${delay}s, transform 0.75s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ─── Data ─── */
const TIMELINE = [
  {
    year: "1998",
    title: "Foundation",
    desc: "Maktab Imamia was established by a group of dedicated Islamic scholars with a single classroom and a boundless vision — to provide authentic Islamic education to the community.",
  },
  {
    year: "2003",
    title: "First Graduates",
    desc: "Our inaugural class of Huffaz completed their memorisation of the Holy Quran — a milestone celebrated across the community and marking the school's growing reputation.",
  },
  {
    year: "2009",
    title: "Academic Integration",
    desc: "We introduced a fully integrated secular curriculum alongside our Islamic studies, producing graduates equally equipped for university and for life as principled Muslims.",
  },
  {
    year: "2015",
    title: "New Campus",
    desc: "A purpose-built campus was inaugurated, housing dedicated Hifz halls, a research library, science laboratories, and a multi-purpose community centre.",
  },
  {
    year: "2020",
    title: "Digital Learning",
    desc: "Pioneering online Quran and Arabic programmes extended our reach globally, enabling students from across continents to benefit from our scholars.",
  },
  {
    year: "2025",
    title: "25 Years of Excellence",
    desc: "We celebrated our Silver Jubilee with over 500 enrolled students, 40 resident scholars, and thousands of alumni carrying our values of Knowledge, Faith, and Ethics into the world.",
  },
];

const LEADERSHIP = [
  {
    name: "Sheikh Ibrahim Al-Husayni",
    role: "Principal & Head Scholar",
    bio: "A graduate of Al-Azhar University with over 30 years in Islamic education. Sheikh Ibrahim leads the institution with a rare balance of classical scholarship and modern pedagogical insight.",
    initial: "I",
    chain: "Al-Azhar University, Cairo",
  },
  {
    name: "Ustadha Khadija Moosa",
    role: "Director of Academics",
    bio: "Holder of an M.Ed. and an Ijazah in Qiraat, Ustadha Khadija has designed our integrated curriculum that seamlessly weaves sacred and secular knowledge into one coherent programme.",
    initial: "K",
    chain: "University of Cape Town",
  },
  {
    name: "Moulana Yusuf Sadat",
    role: "Head of Hifz Department",
    bio: "A Hafiz who has memorised the Quran with multiple Qiraat, Moulana Yusuf has personally guided over 200 students to the completion of the Holy Quran.",
    initial: "Y",
    chain: "Darul Uloom Deoband",
  },
  {
    name: "Sister Mariam Ebrahim",
    role: "Head of Student Welfare",
    bio: "With a background in child psychology, Sister Mariam ensures every student's emotional, spiritual, and academic wellbeing is nurtured with compassion and wisdom.",
    initial: "M",
    chain: "University of Johannesburg",
  },
];

const PILLARS = [
  {
    icon: "📖",
    title: "Knowledge",
    arabic: "عِلْم",
    desc: "We believe ilm — knowledge — is the most noble pursuit. Our curriculum spans Quranic sciences, Hadith, Fiqh, Arabic, and a full academic programme, equipping students with wisdom for both worlds.",
    color: "#c9a227",
  },
  {
    icon: "☪️",
    title: "Faith",
    arabic: "إِيمَان",
    desc: "Iman is the foundation upon which all learning rests. We cultivate a living, breathing faith — not merely intellectual assent — through daily salah, dhikr, and the company of righteous scholars.",
    color: "#3a7bd5",
  },
  {
    icon: "⚖️",
    title: "Ethics",
    arabic: "أَخْلَاق",
    desc: "Akhlaq — noble character — is the fruit of true education. We model and teach integrity, compassion, respect, and service so that every graduate becomes a gift to their community.",
    color: "#2ecc71",
  },
];

const ACHIEVEMENTS = [
  { num: "500+", label: "Students Enrolled" },
  { num: "2 500+", label: "Alumni Worldwide" },
  { num: "200+", label: "Huffaz Graduated" },
  { num: "40+", label: "Resident Scholars" },
  { num: "25+", label: "Years of Service" },
  { num: "98%", label: "Graduate Success Rate" },
];

/* ─── Decorative SVG divider ─── */
const WaveDivider = ({ flip = false, topColor, bottomColor }) => (
  <div style={{ background: bottomColor, marginTop: -1 }}>
    <svg
      viewBox="0 0 1440 60"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", transform: flip ? "scaleY(-1)" : "none" }}
    >
      <path d="M0,30 C360,60 1080,0 1440,30 L1440,0 L0,0 Z" fill={topColor} />
    </svg>
  </div>
);

/* ─── Main Component ─── */
export default function AboutUs() {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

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
        overflowX: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Crimson+Text:ital,wght@0,400;0,600;1,400;1,600&display=swap');
        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #070e24; }
        ::-webkit-scrollbar-thumb { background: #c9a227; border-radius: 3px; }
        .cinzel { font-family: 'Cinzel', serif; }

        /* NAV */
        .nav-link { cursor:pointer; transition: color .3s; position: relative; }
        .nav-link::after { content:''; position:absolute; bottom:-4px; left:0; right:0; height:2px; background:#c9a227; transform:scaleX(0); transition:transform .3s; transform-origin:center; }
        .nav-link:hover::after { transform:scaleX(1); }
        .nav-link:hover { color:#c9a227; }

        /* BUTTONS */
        .btn-gold { background: linear-gradient(135deg,#c9a227,#e8c85a,#c9a227); background-size:200% auto; color:#0d1b3e; border:none; cursor:pointer; transition:all .3s; font-family:'Cinzel',serif; font-weight:700; letter-spacing:.08em; }
        .btn-gold:hover { background-position:right center; transform:translateY(-2px); box-shadow:0 8px 25px rgba(201,162,39,.4); }

        /* TIMELINE */
        .tl-dot { width:16px; height:16px; border-radius:50%; background:#c9a227; border:3px solid #0d1b3e; position:absolute; left:50%; transform:translateX(-50%); top:6px; z-index:2; transition: transform .3s, box-shadow .3s; }
        .tl-dot:hover { transform:translateX(-50%) scale(1.6); box-shadow:0 0 0 6px rgba(201,162,39,.25); }
        .tl-line { position:absolute; left:50%; top:0; bottom:0; width:2px; background:linear-gradient(to bottom, transparent, #c9a227 10%, #c9a227 90%, transparent); transform:translateX(-50%); }

        /* PILLAR CARDS */
        .pillar-card { background:white; border-radius:6px; overflow:hidden; transition:all .35s; box-shadow:0 4px 20px rgba(13,27,62,.08); }
        .pillar-card:hover { transform:translateY(-10px); box-shadow:0 24px 60px rgba(13,27,62,.18); }
        .pillar-card .pillar-bar { height:5px; }

        /* LEADER CARD */
        .leader-card { background:white; border-radius:4px; overflow:hidden; transition:all .35s; box-shadow:0 4px 20px rgba(13,27,62,.08); cursor:default; }
        .leader-card:hover { transform:translateY(-6px); box-shadow:0 20px 50px rgba(13,27,62,.16); }

        /* TAB */
        .tab-btn { font-family:'Cinzel',serif; font-size:.7rem; letter-spacing:.12em; cursor:pointer; padding:.6rem 1.5rem; border-radius:2px; border:2px solid transparent; transition:all .3s; }
        .tab-btn.active { background:#0d1b3e; color:#c9a227; border-color:#0d1b3e; }
        .tab-btn:not(.active) { background:transparent; color:#0d1b3e; border-color:rgba(13,27,62,.25); }
        .tab-btn:not(.active):hover { border-color:#c9a227; color:#c9a227; }

        /* PATTERN */
        .pattern-bg { background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9a227' fill-opacity='0.055'%3E%3Cpath d='M30 0l8.66 15H21.34L30 0zm0 60l-8.66-15h17.32L30 60zM0 30l15-8.66v17.32L0 30zm60 0l-15 8.66V21.34L60 30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E"); }

        @keyframes heroFadeDown { from{opacity:0;transform:translateY(-30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes heroFadeUp   { from{opacity:0;transform:translateY(30px)}  to{opacity:1;transform:translateY(0)} }
        @keyframes pulse { 0%,100%{opacity:.5;transform:scale(1)} 50%{opacity:.9;transform:scale(1.08)} }
        @keyframes rotate { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

        .hero-badge { animation: heroFadeDown .9s ease .2s both; }
        .hero-h1    { animation: heroFadeDown .9s ease .45s both; }
        .hero-sub   { animation: heroFadeUp  .9s ease .7s  both; }
        .hero-scroll{ animation: heroFadeUp  .9s ease 1s   both; }
        .crescent-pulse { animation: pulse 4s ease-in-out infinite; }

        /* QUOTE BLOCK */
        .quote-block { border-left: 4px solid #c9a227; background: linear-gradient(135deg, rgba(201,162,39,.07), rgba(13,27,62,.04)); }
      `}</style>

      {/* ══════════ NAVBAR ══════════ */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? "rgba(7,14,36,.96)" : "transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201,162,39,.25)" : "none",
          transition: "all .4s",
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
            height: 70,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: ".75rem" }}>
            <img
              src="/mnt/user-data/uploads/Gemini_Generated_Image_xi3el1xi3el1xi3e.png"
              alt="Logo"
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid rgba(201,162,39,.4)",
              }}
            />
            <div>
              <div
                className="cinzel"
                style={{
                  color: "#c9a227",
                  fontSize: ".82rem",
                  fontWeight: 700,
                  letterSpacing: ".12em",
                }}
              >
                MAKTAB IMAMIA
              </div>
              <div
                style={{
                  color: "rgba(255,255,255,.45)",
                  fontSize: ".6rem",
                  letterSpacing: ".15em",
                }}
              >
                JAMAUTIYA SADAT
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            {["Home", "About", "Programs", "Admissions", "Contact"].map((l) => (
              <span
                key={l}
                className="nav-link cinzel"
                style={{
                  color: l === "About" ? "#c9a227" : "rgba(255,255,255,.8)",
                  fontSize: ".72rem",
                  letterSpacing: ".1em",
                  fontWeight: 600,
                }}
              >
                {l}
              </span>
            ))}
          </div>
          <button
            className="btn-gold"
            style={{
              padding: ".5rem 1.25rem",
              fontSize: ".7rem",
              letterSpacing: ".1em",
              borderRadius: 2,
            }}
          >
            ENROLL NOW
          </button>
        </div>
      </nav>

      {/* ══════════ HERO ══════════ */}
      <section
        style={{
          minHeight: "72vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(155deg, #060c1e 0%, #0d1b3e 55%, #091830 100%)",
          position: "relative",
          overflow: "hidden",
          paddingTop: 70,
        }}
      >
        <div
          className="pattern-bg"
          style={{ position: "absolute", inset: 0, opacity: 0.6 }}
        />

        {/* Glow blobs */}
        <div
          style={{
            position: "absolute",
            top: "15%",
            right: "8%",
            width: 380,
            height: 380,
            background:
              "radial-gradient(circle,rgba(201,162,39,.13) 0%,transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "5%",
            left: "3%",
            width: 300,
            height: 300,
            background:
              "radial-gradient(circle,rgba(58,123,213,.15) 0%,transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />

        {/* Decorative ring */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: 700,
            height: 700,
            border: "1px solid rgba(201,162,39,.07)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: 520,
            height: 520,
            border: "1px solid rgba(201,162,39,.06)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />

        <div
          className="crescent-pulse"
          style={{
            position: "absolute",
            top: "10%",
            right: "12%",
            color: "#c9a227",
            fontSize: "4rem",
            opacity: 0.35,
          }}
        >
          ☽
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "18%",
            left: "7%",
            color: "#c9a227",
            fontSize: "2.2rem",
            opacity: 0.18,
          }}
        >
          ✦
        </div>
        <div
          style={{
            position: "absolute",
            top: "22%",
            left: "14%",
            color: "#c9a227",
            fontSize: "1.4rem",
            opacity: 0.15,
          }}
        >
          ✦
        </div>

        <div
          style={{
            textAlign: "center",
            zIndex: 2,
            padding: "0 2rem",
            maxWidth: 820,
          }}
        >
          <div
            className="hero-badge cinzel"
            style={{
              color: "#c9a227",
              fontSize: ".72rem",
              letterSpacing: ".3em",
              marginBottom: "1.2rem",
            }}
          >
            ✦ ABOUT US ✦
          </div>
          <h1
            className="hero-h1 cinzel"
            style={{
              fontSize: "clamp(2.8rem,7vw,5.5rem)",
              color: "white",
              fontWeight: 900,
              lineHeight: 1.1,
              marginBottom: "1.5rem",
            }}
          >
            Our <span style={{ color: "#c9a227" }}>Story,</span>
            <br />
            Our <span style={{ color: "#c9a227" }}>Mission</span>
          </h1>
          <p
            className="hero-sub"
            style={{
              color: "rgba(255,255,255,.65)",
              fontSize: "clamp(.95rem,1.8vw,1.2rem)",
              lineHeight: 1.85,
              fontStyle: "italic",
              maxWidth: 600,
              margin: "0 auto 2.5rem",
            }}
          >
            For over twenty-five years, Maktab Imamia — Jamautiya Sadat has been
            a lighthouse of sacred learning, guiding generations of students
            toward the shores of Knowledge, Faith, and Ethics.
          </p>
          <div
            className="hero-scroll"
            style={{ color: "rgba(201,162,39,.5)", fontSize: "1.8rem" }}
          >
            ⌄
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 3,
            background:
              "linear-gradient(90deg,transparent,#c9a227,transparent)",
          }}
        />
      </section>

      {/* ══════════ MISSION / VISION / VALUES TABS ══════════ */}
      <section
        style={{
          padding: "7rem 2rem",
          background: "#f8f5ef",
          position: "relative",
        }}
      >
        <div
          className="pattern-bg"
          style={{ position: "absolute", inset: 0, opacity: 0.4 }}
        />
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            position: "relative",
            zIndex: 1,
          }}
        >
          <Reveal style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div
              className="cinzel"
              style={{
                color: "#c9a227",
                fontSize: ".72rem",
                letterSpacing: ".25em",
                marginBottom: ".75rem",
              }}
            >
              ✦ WHO WE ARE ✦
            </div>
            <h2
              className="cinzel"
              style={{
                fontSize: "clamp(1.8rem,3.5vw,2.8rem)",
                color: "#0d1b3e",
                fontWeight: 900,
              }}
            >
              Our <span style={{ color: "#c9a227" }}>Purpose</span>
            </h2>
            <div
              style={{
                width: 50,
                height: 2,
                background: "#c9a227",
                margin: "1.25rem auto 0",
              }}
            />
          </Reveal>

          {/* Tabs */}
          <Reveal
            delay={0.1}
            style={{
              display: "flex",
              gap: ".75rem",
              justifyContent: "center",
              flexWrap: "wrap",
              marginBottom: "3rem",
            }}
          >
            {["Mission", "Vision", "Values"].map((t, i) => (
              <button
                key={t}
                className={`tab-btn${activeTab === i ? " active" : ""}`}
                onClick={() => setActiveTab(i)}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </Reveal>

          <Reveal delay={0.2}>
            {activeTab === 0 && (
              <div
                style={{
                  background: "white",
                  borderRadius: 6,
                  padding: "3rem",
                  boxShadow: "0 8px 40px rgba(13,27,62,.1)",
                  borderTop: "4px solid #c9a227",
                }}
              >
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎯</div>
                <h3
                  className="cinzel"
                  style={{
                    color: "#0d1b3e",
                    fontSize: "1.3rem",
                    fontWeight: 700,
                    marginBottom: "1.25rem",
                  }}
                >
                  Our Mission
                </h3>
                <p
                  style={{
                    color: "#555",
                    lineHeight: 1.9,
                    fontSize: "1.08rem",
                    marginBottom: "1.25rem",
                  }}
                >
                  To provide an exceptional Islamic education that nurtures the
                  whole human being — spiritually, intellectually, and morally —
                  in an environment of scholarly excellence, compassionate
                  mentorship, and authentic Islamic tradition.
                </p>
                <p
                  style={{
                    color: "#555",
                    lineHeight: 1.9,
                    fontSize: "1.08rem",
                  }}
                >
                  We are committed to producing graduates who are fluent in the
                  Quran and Sunnah, academically accomplished, and equipped with
                  the character to be beacons of light in their families,
                  communities, and the broader world.
                </p>
              </div>
            )}
            {activeTab === 1 && (
              <div
                style={{
                  background: "white",
                  borderRadius: 6,
                  padding: "3rem",
                  boxShadow: "0 8px 40px rgba(13,27,62,.1)",
                  borderTop: "4px solid #3a7bd5",
                }}
              >
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🌟</div>
                <h3
                  className="cinzel"
                  style={{
                    color: "#0d1b3e",
                    fontSize: "1.3rem",
                    fontWeight: 700,
                    marginBottom: "1.25rem",
                  }}
                >
                  Our Vision
                </h3>
                <p
                  style={{
                    color: "#555",
                    lineHeight: 1.9,
                    fontSize: "1.08rem",
                    marginBottom: "1.25rem",
                  }}
                >
                  To be recognised as a centre of academic and spiritual
                  excellence — a place where the sacred sciences are taught with
                  rigour and love, and where each student discovers their unique
                  gift in service of Allah and humanity.
                </p>
                <p
                  style={{
                    color: "#555",
                    lineHeight: 1.9,
                    fontSize: "1.08rem",
                  }}
                >
                  We envision a global community of Maktab Imamia alumni who
                  carry the flame of Ilm and Iman into every profession, every
                  family, and every corner of the earth.
                </p>
              </div>
            )}
            {activeTab === 2 && (
              <div
                style={{
                  background: "white",
                  borderRadius: 6,
                  padding: "3rem",
                  boxShadow: "0 8px 40px rgba(13,27,62,.1)",
                  borderTop: "4px solid #2ecc71",
                }}
              >
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>💎</div>
                <h3
                  className="cinzel"
                  style={{
                    color: "#0d1b3e",
                    fontSize: "1.3rem",
                    fontWeight: 700,
                    marginBottom: "1.25rem",
                  }}
                >
                  Our Core Values
                </h3>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                    gap: "1.5rem",
                    marginTop: "1rem",
                  }}
                >
                  {[
                    {
                      v: "Excellence",
                      d: "We set the highest standards in every endeavour, from Quranic recitation to academic study.",
                      icon: "⭐",
                    },
                    {
                      v: "Integrity",
                      d: "We model and demand honesty, transparency, and moral courage in all our interactions.",
                      icon: "🤝",
                    },
                    {
                      v: "Compassion",
                      d: "We nurture every student with the gentleness of a parent and the wisdom of a scholar.",
                      icon: "💛",
                    },
                    {
                      v: "Community",
                      d: "We are a family — bound by faith, strengthened by service, united in purpose.",
                      icon: "🕌",
                    },
                  ].map((item) => (
                    <div
                      key={item.v}
                      style={{
                        padding: "1.25rem",
                        background: "rgba(13,27,62,.04)",
                        borderRadius: 4,
                        borderLeft: "3px solid #2ecc71",
                      }}
                    >
                      <div
                        style={{ fontSize: "1.5rem", marginBottom: ".5rem" }}
                      >
                        {item.icon}
                      </div>
                      <div
                        className="cinzel"
                        style={{
                          color: "#0d1b3e",
                          fontWeight: 700,
                          fontSize: ".9rem",
                          marginBottom: ".5rem",
                        }}
                      >
                        {item.v}
                      </div>
                      <div
                        style={{
                          color: "#666",
                          fontSize: ".9rem",
                          lineHeight: 1.7,
                        }}
                      >
                        {item.d}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* ══════════ THREE PILLARS ══════════ */}
      <section
        style={{
          padding: "7rem 2rem",
          background: "#0d1b3e",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="pattern-bg"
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
          <Reveal style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div
              className="cinzel"
              style={{
                color: "#c9a227",
                fontSize: ".72rem",
                letterSpacing: ".25em",
                marginBottom: ".75rem",
              }}
            >
              ✦ OUR PHILOSOPHY ✦
            </div>
            <h2
              className="cinzel"
              style={{
                fontSize: "clamp(1.8rem,3.5vw,2.8rem)",
                color: "white",
                fontWeight: 900,
              }}
            >
              Three <span style={{ color: "#c9a227" }}>Pillars</span> of
              Learning
            </h2>
            <div
              style={{
                width: 50,
                height: 2,
                background: "#c9a227",
                margin: "1.25rem auto 0",
              }}
            />
          </Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
              gap: "2rem",
            }}
          >
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.15}>
                <div className="pillar-card">
                  <div
                    className="pillar-bar"
                    style={{
                      background: `linear-gradient(90deg, ${p.color}, ${p.color}88)`,
                    }}
                  />
                  <div style={{ padding: "2.5rem 2rem" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        marginBottom: "1rem",
                      }}
                    >
                      <div style={{ fontSize: "2.8rem" }}>{p.icon}</div>
                      <div
                        style={{
                          color: p.color,
                          fontSize: "2.2rem",
                          opacity: 0.3,
                          fontFamily: "serif",
                          lineHeight: 1,
                        }}
                      >
                        {p.arabic}
                      </div>
                    </div>
                    <h3
                      className="cinzel"
                      style={{
                        color: "#0d1b3e",
                        fontSize: "1.15rem",
                        fontWeight: 700,
                        marginBottom: ".75rem",
                        letterSpacing: ".05em",
                      }}
                    >
                      {p.title}
                    </h3>
                    <p
                      style={{
                        color: "#666",
                        lineHeight: 1.8,
                        fontSize: ".97rem",
                      }}
                    >
                      {p.desc}
                    </p>
                    <div
                      style={{
                        marginTop: "1.5rem",
                        display: "flex",
                        alignItems: "center",
                        gap: ".5rem",
                      }}
                    >
                      <div
                        style={{
                          width: 30,
                          height: 2,
                          background: p.color,
                          borderRadius: 1,
                        }}
                      />
                      <div
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          background: p.color,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ QURAN QUOTE ══════════ */}
      <section style={{ padding: "5rem 2rem", background: "#f8f5ef" }}>
        <div style={{ maxWidth: 750, margin: "0 auto" }}>
          <Reveal>
            <div
              className="quote-block"
              style={{
                padding: "3rem 3rem 3rem 3.5rem",
                borderRadius: "0 6px 6px 0",
              }}
            >
              <div
                style={{
                  fontSize: "4rem",
                  color: "#c9a227",
                  opacity: 0.4,
                  lineHeight: 1,
                  marginBottom: ".5rem",
                  fontFamily: "serif",
                }}
              >
                "
              </div>
              <p
                style={{
                  color: "#0d1b3e",
                  fontSize: "clamp(1.1rem,2.5vw,1.5rem)",
                  lineHeight: 1.8,
                  fontStyle: "italic",
                  fontWeight: 600,
                  marginBottom: "1.5rem",
                }}
              >
                Allah will raise those who have believed among you and those who
                were given knowledge, by many degrees.
              </p>
              <div
                style={{ display: "flex", alignItems: "center", gap: "1rem" }}
              >
                <div style={{ width: 40, height: 2, background: "#c9a227" }} />
                <div
                  className="cinzel"
                  style={{
                    color: "#c9a227",
                    fontSize: ".75rem",
                    letterSpacing: ".15em",
                  }}
                >
                  SURAH AL-MUJADILA · 58:11
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════ HISTORY TIMELINE ══════════ */}
      <section
        style={{
          padding: "7rem 2rem 7rem",
          background: "#f8f5ef",
          position: "relative",
        }}
      >
        <div
          className="pattern-bg"
          style={{ position: "absolute", inset: 0, opacity: 0.4 }}
        />
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            position: "relative",
            zIndex: 1,
          }}
        >
          <Reveal style={{ textAlign: "center", marginBottom: "5rem" }}>
            <div
              className="cinzel"
              style={{
                color: "#c9a227",
                fontSize: ".72rem",
                letterSpacing: ".25em",
                marginBottom: ".75rem",
              }}
            >
              ✦ OUR JOURNEY ✦
            </div>
            <h2
              className="cinzel"
              style={{
                fontSize: "clamp(1.8rem,3.5vw,2.8rem)",
                color: "#0d1b3e",
                fontWeight: 900,
              }}
            >
              A <span style={{ color: "#c9a227" }}>History</span> of Excellence
            </h2>
            <div
              style={{
                width: 50,
                height: 2,
                background: "#c9a227",
                margin: "1.25rem auto 0",
              }}
            />
          </Reveal>

          {/* Timeline */}
          <div style={{ position: "relative" }}>
            <div className="tl-line" />
            {TIMELINE.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <Reveal
                  key={item.year}
                  delay={i * 0.1}
                  dir={isLeft ? "left" : "right"}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: isLeft ? "flex-end" : "flex-start",
                      marginBottom: "3.5rem",
                      position: "relative",
                    }}
                  >
                    <div className="tl-dot" style={{ top: 8 }} />
                    <div
                      style={{
                        width: "44%",
                        marginRight: isLeft ? "calc(6% + 16px)" : 0,
                        marginLeft: isLeft ? 0 : "calc(6% + 16px)",
                        background: "white",
                        borderRadius: 4,
                        padding: "1.75rem 2rem",
                        boxShadow: "0 6px 30px rgba(13,27,62,.1)",
                        borderTop: "3px solid #c9a227",
                        position: "relative",
                      }}
                    >
                      <div
                        className="cinzel"
                        style={{
                          color: "#c9a227",
                          fontSize: "1.6rem",
                          fontWeight: 900,
                          lineHeight: 1,
                          marginBottom: ".25rem",
                        }}
                      >
                        {item.year}
                      </div>
                      <div
                        className="cinzel"
                        style={{
                          color: "#0d1b3e",
                          fontWeight: 700,
                          fontSize: ".9rem",
                          marginBottom: ".75rem",
                          letterSpacing: ".05em",
                        }}
                      >
                        {item.title}
                      </div>
                      <p
                        style={{
                          color: "#666",
                          lineHeight: 1.75,
                          fontSize: ".9rem",
                        }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════ ACHIEVEMENTS ══════════ */}
      <section
        style={{
          padding: "5rem 2rem",
          background: "linear-gradient(135deg,#0d1b3e,#0a2340)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="pattern-bg"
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
          <Reveal style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div
              className="cinzel"
              style={{
                color: "#c9a227",
                fontSize: ".72rem",
                letterSpacing: ".25em",
                marginBottom: ".75rem",
              }}
            >
              ✦ BY THE NUMBERS ✦
            </div>
            <h2
              className="cinzel"
              style={{
                fontSize: "clamp(1.8rem,3.5vw,2.6rem)",
                color: "white",
                fontWeight: 900,
              }}
            >
              The Impact of <span style={{ color: "#c9a227" }}>25 Years</span>
            </h2>
          </Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))",
              gap: "2rem",
            }}
          >
            {ACHIEVEMENTS.map((a, i) => (
              <Reveal key={a.label} delay={i * 0.08}>
                <div
                  style={{
                    textAlign: "center",
                    padding: "2rem 1rem",
                    borderRadius: 4,
                    background: "rgba(255,255,255,.04)",
                    border: "1px solid rgba(201,162,39,.18)",
                  }}
                >
                  <div
                    className="cinzel"
                    style={{
                      color: "#c9a227",
                      fontSize: "clamp(1.8rem,3.5vw,2.6rem)",
                      fontWeight: 900,
                      lineHeight: 1,
                    }}
                  >
                    {a.num}
                  </div>
                  <div
                    style={{
                      color: "rgba(255,255,255,.55)",
                      fontSize: ".78rem",
                      letterSpacing: ".1em",
                      fontFamily: "Cinzel,serif",
                      marginTop: ".6rem",
                    }}
                  >
                    {a.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ LEADERSHIP ══════════ */}
      <section
        style={{
          padding: "7rem 2rem",
          background: "#f8f5ef",
          position: "relative",
        }}
      >
        <div
          className="pattern-bg"
          style={{ position: "absolute", inset: 0, opacity: 0.5 }}
        />
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            position: "relative",
            zIndex: 1,
          }}
        >
          <Reveal style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div
              className="cinzel"
              style={{
                color: "#c9a227",
                fontSize: ".72rem",
                letterSpacing: ".25em",
                marginBottom: ".75rem",
              }}
            >
              ✦ OUR SCHOLARS ✦
            </div>
            <h2
              className="cinzel"
              style={{
                fontSize: "clamp(1.8rem,3.5vw,2.8rem)",
                color: "#0d1b3e",
                fontWeight: 900,
              }}
            >
              Meet Our <span style={{ color: "#c9a227" }}>Leadership</span>
            </h2>
            <div
              style={{
                width: 50,
                height: 2,
                background: "#c9a227",
                margin: "1.25rem auto 0",
              }}
            />
          </Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
              gap: "2rem",
            }}
          >
            {LEADERSHIP.map((l, i) => (
              <Reveal key={l.name} delay={i * 0.12}>
                <div className="leader-card">
                  {/* Avatar header */}
                  <div
                    style={{
                      background: "linear-gradient(135deg,#0d1b3e,#1a3060)",
                      padding: "2.5rem 2rem 1.5rem",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: "50%",
                        background: "linear-gradient(135deg,#c9a227,#e8c85a)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto 1rem",
                        fontSize: "1.8rem",
                        color: "#0d1b3e",
                        fontFamily: "Cinzel,serif",
                        fontWeight: 900,
                        boxShadow: "0 4px 20px rgba(201,162,39,.4)",
                      }}
                    >
                      {l.initial}
                    </div>
                    <div
                      className="cinzel"
                      style={{
                        color: "white",
                        fontWeight: 700,
                        fontSize: ".95rem",
                        marginBottom: ".3rem",
                      }}
                    >
                      {l.name}
                    </div>
                    <div
                      style={{
                        color: "#c9a227",
                        fontSize: ".72rem",
                        fontFamily: "Cinzel,serif",
                        letterSpacing: ".1em",
                      }}
                    >
                      {l.role}
                    </div>
                  </div>
                  <div style={{ padding: "1.5rem 2rem 2rem" }}>
                    <p
                      style={{
                        color: "#666",
                        lineHeight: 1.75,
                        fontSize: ".9rem",
                        marginBottom: "1rem",
                      }}
                    >
                      {l.bio}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: ".5rem",
                        paddingTop: ".75rem",
                        borderTop: "1px solid rgba(13,27,62,.08)",
                      }}
                    >
                      <span style={{ fontSize: ".8rem" }}>🎓</span>
                      <span
                        style={{
                          color: "#999",
                          fontSize: ".78rem",
                          fontStyle: "italic",
                        }}
                      >
                        {l.chain}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section
        style={{
          padding: "7rem 2rem",
          background: "linear-gradient(160deg,#060c1e,#0d1b3e)",
          position: "relative",
          overflow: "hidden",
          textAlign: "center",
        }}
      >
        <div
          className="pattern-bg"
          style={{ position: "absolute", inset: 0 }}
        />
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: 600,
            height: 600,
            background:
              "radial-gradient(circle,rgba(201,162,39,.08) 0%,transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />
        <Reveal
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: 640,
            margin: "0 auto",
          }}
        >
          <div
            className="cinzel"
            style={{
              color: "#c9a227",
              fontSize: ".72rem",
              letterSpacing: ".3em",
              marginBottom: "1.25rem",
            }}
          >
            ✦ JOIN OUR FAMILY ✦
          </div>
          <h2
            className="cinzel"
            style={{
              fontSize: "clamp(2rem,4vw,3rem)",
              color: "white",
              fontWeight: 900,
              lineHeight: 1.2,
              marginBottom: "1.5rem",
            }}
          >
            Be Part of
            <br />
            <span style={{ color: "#c9a227" }}>Our Story</span>
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,.6)",
              lineHeight: 1.85,
              fontSize: "1.05rem",
              fontStyle: "italic",
              marginBottom: "2.5rem",
            }}
          >
            Whether you are a parent seeking the finest Islamic education for
            your child, or a student hungry for authentic knowledge — the gates
            of Maktab Imamia are open for you.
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
                fontSize: ".8rem",
                letterSpacing: ".12em",
                borderRadius: 2,
              }}
            >
              APPLY FOR ADMISSION
            </button>
            <button
              style={{
                padding: "1rem 2.5rem",
                fontSize: ".8rem",
                letterSpacing: ".12em",
                border: "2px solid rgba(201,162,39,.5)",
                color: "rgba(255,255,255,.8)",
                background: "transparent",
                fontFamily: "Cinzel,serif",
                fontWeight: 600,
                cursor: "pointer",
                borderRadius: 2,
                transition: "all .3s",
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = "#c9a227";
                e.target.style.color = "#c9a227";
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = "rgba(201,162,39,.5)";
                e.target.style.color = "rgba(255,255,255,.8)";
              }}
            >
              CONTACT US
            </button>
          </div>
        </Reveal>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 3,
            background:
              "linear-gradient(90deg,transparent,#c9a227,transparent)",
          }}
        />
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer
        style={{
          background: "#040a18",
          padding: "2.5rem 2rem",
          borderTop: "1px solid rgba(201,162,39,.15)",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: ".75rem" }}>
            <img
              src="/mnt/user-data/uploads/Gemini_Generated_Image_xi3el1xi3el1xi3e.png"
              alt="Logo"
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
            <div
              className="cinzel"
              style={{
                color: "rgba(255,255,255,.35)",
                fontSize: ".72rem",
                letterSpacing: ".1em",
              }}
            >
              © 2026 MAKTAB IMAMIA · JAMAUTIYA SADAT
            </div>
          </div>
          <div
            className="cinzel"
            style={{
              color: "rgba(201,162,39,.4)",
              fontSize: ".68rem",
              letterSpacing: ".2em",
            }}
          >
            KNOWLEDGE · FAITH · ETHICS
          </div>
        </div>
      </footer>
    </div>
  );
}

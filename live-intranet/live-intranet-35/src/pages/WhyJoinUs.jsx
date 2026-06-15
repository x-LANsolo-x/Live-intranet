import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./WhyJoinUs.module.css";

const WhyJoinUs = () => {
  const navigate = useNavigate();
  const rafRef = useRef(0);
  const revealRefs = useRef([]);
  const [revealed, setRevealed] = useState({});
  const [impactSwap, setImpactSwap] = useState(false);
  const [statsActive, setStatsActive] = useState(false);
  const videoRef = useRef(null);

  const heroVideoSrc = "/hero-bw.mp4";

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch((err) => {
        console.warn("Video autoplay failed:", err);
      });
    }
  }, []);

  const skills = useMemo(
    () => [
      "Hackathons",
      "Startups",
      "Research",
      "Public Speaking",
      "Innovation",
      "Competitions",
    ],
    []
  );

  const stats = useMemo(
    () => [
      { label: "Certifications", value: 60, suffix: "+" },
      { label: "Leadership Roles", value: 25, suffix: "+" },
      { label: "Competition Wins", value: 30, suffix: "+" },
      { label: "Research Projects", value: 15, suffix: "+" },
    ],
    []
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const key = entry.target.dataset.revealKey;
          if (!key) return;
          setRevealed((prev) => (prev[key] ? prev : { ...prev, [key]: true }));

          if (key === "stats") setStatsActive(true);
          if (key === "impact") {
            setTimeout(() => setImpactSwap(true), 700);
          }

          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -12% 0px" }
    );

    const els = revealRefs.current.filter(Boolean);
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const setTilt = (el, e) => {
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
    if (window.matchMedia?.("(pointer: coarse)")?.matches) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 10;
    const ry = (px - 0.5) * 14;

    el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(px * 100).toFixed(2)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(2)}%`);
    el.style.setProperty("--tilt", "1");
  };

  const onTiltMove = (e) => {
    const el = e.currentTarget;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => setTilt(el, e));
  };

  const onTiltEnter = (e) => {
    e.currentTarget.style.setProperty("--tilt", "1");
  };

  const onTiltLeave = (e) => {
    const el = e.currentTarget;
    el.style.setProperty("--tilt", "0");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "20%");
  };

  const splitWords = (text) =>
    text.split(" ").map((w, i) => (
      <span key={`${w}-${i}`} className={styles.word} style={{ animationDelay: `${i * 80}ms` }}>
        {w}{" "}
      </span>
    ));

  const Stat = ({ value, suffix, label }) => {
    const [n, setN] = useState(0);

    useEffect(() => {
      if (!statsActive) return;
      let start;
      let raf;
      const duration = 1200;

      const tick = (t) => {
        if (!start) start = t;
        const p = Math.min((t - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setN(Math.round(value * eased));
        if (p < 1) raf = requestAnimationFrame(tick);
      };

      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }, [statsActive, value]);

    return (
      <div className={styles.stat}>
        <div className={styles.statNum}>
          {n}
          {suffix}
        </div>
        <div className={styles.statLabel}>{label}</div>
      </div>
    );
  };

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroVideo} aria-hidden="true">
          <video
            ref={videoRef}
            className={styles.heroVideoEl}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            crossOrigin="anonymous"
          >
            <source src={heroVideoSrc} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className={styles.heroBg} aria-hidden="true">
          <div className={styles.orbA} />
          <div className={styles.orbB} />
          <div className={styles.orbC} />
          <div className={styles.particles} />
        </div>

        <div
          className={styles.heroInner}
          onPointerMove={onTiltMove}
          onPointerEnter={onTiltEnter}
          onPointerLeave={onTiltLeave}
        >
          <div className={styles.kicker}>WHY JOIN US</div>
          <h1 className={styles.heroTitle}>
            <span className={styles.line}>{splitWords("Don’t Just Study.")}</span>
            <span className={styles.line}>
              {splitWords("Build")}
              <span className={styles.gradText}>{splitWords("Your Story.")}</span>
            </span>
          </h1>
          <div className={styles.heroSub}>4 Years. Infinite Possibilities.</div>
          <div className={styles.heroActions}>
            <button className={styles.primaryCta} onClick={() => navigate("/join-now")}>
              Join Now
            </button>
            <button className={styles.secondaryCta} onClick={() => navigate("/clubs")}>
              Explore Clubs →
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section
          ref={(el) => {
            if (!el) return;
            el.dataset.revealKey = "transition";
            revealRefs.current[0] = el;
          }}
          className={`${styles.transition} ${styles.reveal} ${revealed.transition ? styles.revealVisible : ""}`}
        >
          <div className={styles.bigCenter}>
            <div className={styles.bigLine}>This Is Where You Find Your People.</div>
            <div className={styles.underline} />
            <div className={styles.bigLineMuted}>And Build What Actually Matters.</div>
          </div>
        </section>

        <section className={styles.skillsSection} aria-label="Skills">
          <div className={styles.skillsHeader}>
            <div className={styles.skillsTitle}>Learn. Build. Lead. Repeat.</div>
            <div className={styles.skillsHint}>
            {/* <button className={styles.skillsHintBtn} onClick={() => navigate("/join-now")}>
              Join Now
            </button> */}
          </div>
          </div>

          <div className={styles.hScroll}>
            <div className={styles.hTrack}>
              <div className={styles.hPanel}>
                <div className={styles.hPanelText}>Your skills should feel like momentum.</div>
              </div>

              <div className={styles.hPanel}>
                <div className={styles.floatingGrid}>
                  {skills.map((t) => (
                    <div
                      key={t}
                      className={styles.floatingCard}
                      onPointerMove={onTiltMove}
                      onPointerEnter={onTiltEnter}
                      onPointerLeave={onTiltLeave}
                    >
                      <div className={styles.cardGlow} aria-hidden="true" />
                      <div className={styles.cardText}>{t}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          ref={(el) => {
            if (!el) return;
            el.dataset.revealKey = "stats";
            revealRefs.current[1] = el;
          }}
          className={`${styles.parallax} ${styles.reveal} ${revealed.stats ? styles.revealVisible : ""}`}
        >
          <div className={styles.parallaxTitle}>Your Resume Shouldn’t Be Empty.</div>
          <div className={styles.statsRow}>
            {stats.map((s) => (
              <Stat key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </section>

        <section className={styles.growth}>
          <div className={styles.growthBg} aria-hidden="true">
            <svg className={styles.graph} viewBox="0 0 800 240" preserveAspectRatio="none">
              <path
                d="M20 200 C 120 180, 190 120, 260 150 C 330 180, 380 110, 450 120 C 520 130, 590 70, 660 85 C 720 95, 760 40, 780 30"
                fill="none"
                stroke="rgba(124,58,237,0.55)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className={styles.growthCenter}>
            <div className={styles.growthLine}>Member → Core → Leader</div>
            <div className={styles.growthSub}>Your Growth Isn’t Linear. It’s Exponential.</div>
          </div>
        </section>

        <section className={styles.network}>
          <div className={styles.networkTop}>
            <div className={styles.networkTitle}>Your Network = Your Net Worth.</div>
            <div className={styles.networkSub}>Connections that actually move your life forward.</div>
          </div>
          <div className={styles.bubbles} aria-hidden="true">
            <div className={styles.bubble} />
            <div className={styles.bubble} />
            <div className={styles.bubble} />
            <div className={styles.bubble} />
            <div className={styles.bubble} />
          </div>
        </section>

        {/* <section className={styles.innovation}>
          <div className={styles.innovationTitle}>Don’t Consume Ideas. Create Them.</div>
          <button className={styles.neonBtn} onClick={() => navigate("/clubs")}>
            Launch Your Journey →
          </button>
        </section> */}

        <section
          ref={(el) => {
            if (!el) return;
            el.dataset.revealKey = "impact";
            revealRefs.current[2] = el;
          }}
          className={`${styles.impact} ${styles.reveal} ${revealed.impact ? styles.revealVisible : ""}`}
        >
          <div className={styles.impactTitle}>This Isn’t Just Ecosystem.</div>
          <div className={`${styles.impactSwap} ${impactSwap ? styles.impactSwapOn : ""}`}>
            It’s Your Launchpad.
          </div>
          <div className={styles.impactActions}>
            <button className={styles.primaryCta} onClick={() => navigate("/join-now")}>
              Join Now
            </button>
          </div>
        </section>

        {/* <section className={styles.finalCta}>
          <div className={styles.finalTitle}>Ready to Level Up?</div>
          <div className={styles.heroActions}>
            <button className={styles.primaryCta} onClick={() => navigate("/join-now")}>
              Join Now
            </button>
            <button className={styles.secondaryCta} onClick={() => navigate("/clubs")}>
              Explore All Clubs
            </button>
          </div>
        </section> */}
      </main>
    </div>
  );
};

export default WhyJoinUs;

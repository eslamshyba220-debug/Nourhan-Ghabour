"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function HeroText() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".hero-label", {
        y: 30,
        opacity: 0,
      });

      gsap.set(".hero-title-line", {
        y: 120,
        opacity: 0,
        rotateX: -45,
        transformOrigin: "50% 100%",
      });

      gsap.set(".hero-tagline", {
        y: 35,
        opacity: 0,
        scale: 0.96,
      });

      gsap.set(".hero-cta", {
        y: 28,
        opacity: 0,
        scale: 0.9,
      });

      gsap
        .timeline({ delay: 0.25 })
        .to(".hero-label", {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: "power3.out",
        })
        .to(
          ".hero-title-line",
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1,
            stagger: 0.13,
            ease: "expo.out",
          },
          "-=0.2"
        )
        .to(
          ".hero-tagline",
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.45"
        )
        .to(
          ".hero-cta",
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "back.out(1.8)",
          },
          "-=0.35"
        );

      gsap.to(".hero-gold-word", {
        backgroundPosition: "200% center",
        duration: 3,
        repeat: -1,
        ease: "none",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        padding: "100px 20px",
        background: "#ffffff",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "24px",
        width: "100%",
        overflow: "hidden",
        perspective: 1200,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "50%",
          width: 520,
          height: 520,
          transform: "translateX(-50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(201,162,39,0.16), transparent 65%)",
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      />

      <p
        className="hero-label"
        style={{
          margin: 0,
          fontSize: 12,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          fontWeight: 900,
          fontFamily: "'Syne', sans-serif",
          color: "#C9A227",
          position: "relative",
          zIndex: 2,
        }}
      >
        ✦ Ghabour Designs
      </p>

      <h1
        style={{
          margin: 0,
          fontFamily: "'Syne', sans-serif",
          fontSize: "clamp(50px, 10vw, 120px)",
          fontWeight: 900,
          lineHeight: 0.9,
          letterSpacing: "-0.05em",
          color: "#000",
          textTransform: "uppercase",
          position: "relative",
          zIndex: 2,
        }}
      >
        <span className="hero-title-line" style={{ display: "block" }}>
          Nourhan
        </span>
        <span
          className="hero-title-line hero-gold-word"
          style={{
            display: "block",
            color: "#C9A227",
            background:
              "linear-gradient(90deg, #8A6A12, #C9A227, #F5E6A0, #C9A227, #8A6A12)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Ghabour
        </span>
      </h1>

      <p
        className="hero-tagline"
        style={{
          margin: 0,
          maxWidth: 540,
          fontSize: "clamp(14px, 1.4vw, 17px)",
          lineHeight: 1.8,
          color: "rgba(0,0,0,0.6)",
          fontFamily: "'Syne', sans-serif",
          position: "relative",
          zIndex: 2,
        }}
      >
        Multidisciplinary designer crafting visual identities, illustrations
        &amp; social media — where strategy meets artistry.
      </p>

      <div
        style={{
          marginTop: 10,
          display: "flex",
          gap: 24,
          flexWrap: "wrap",
          justifyContent: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <a
          className="hero-cta"
          href="#work"
          style={{
            background: "#C9A227",
            color: "#fff",
            padding: "16px 44px",
            textDecoration: "none",
            fontWeight: 900,
            fontSize: 13,
            textTransform: "uppercase",
            borderRadius: 999,
            fontFamily: "'Syne', sans-serif",
            boxShadow: "0 18px 45px rgba(201,162,39,0.25)",
            transition: "transform 0.3s, box-shadow 0.3s, background 0.3s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-4px) scale(1.04)";
            e.currentTarget.style.boxShadow =
              "0 24px 60px rgba(201,162,39,0.35)";
            e.currentTarget.style.background = "#000";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0) scale(1)";
            e.currentTarget.style.boxShadow =
              "0 18px 45px rgba(201,162,39,0.25)";
            e.currentTarget.style.background = "#C9A227";
          }}
        >
          View Work
        </a>

        <a
          className="hero-cta"
          href="#about"
          style={{
            color: "rgba(0,0,0,0.72)",
            textDecoration: "none",
            fontSize: 13,
            fontWeight: 900,
            textTransform: "uppercase",
            borderBottom: "1px solid rgba(0,0,0,0.22)",
            paddingBottom: 3,
            fontFamily: "'Syne', sans-serif",
            transition: "color 0.3s, border-color 0.3s, transform 0.3s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "#C9A227";
            e.currentTarget.style.borderBottomColor = "#C9A227";
            e.currentTarget.style.transform = "translateY(-3px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "rgba(0,0,0,0.72)";
            e.currentTarget.style.borderBottomColor = "rgba(0,0,0,0.22)";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          About me →
        </a>
      </div>
    </section>
  );
}
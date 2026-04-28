"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const tags = ["Branding", "Visual Identity", "Social Media", "Illustration"];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".about-label", {
        y: 30,
        opacity: 0,
      });

      gsap.set(".about-title-line", {
        y: 90,
        opacity: 0,
        rotateX: -35,
        transformOrigin: "50% 100%",
      });

      gsap.set(".about-card", {
        x: 120,
        y: 50,
        opacity: 0,
        scale: 0.92,
        rotate: 4,
      });

      gsap.set(".about-tag", {
        y: 24,
        opacity: 0,
        scale: 0.8,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      tl.to(".about-label", {
        y: 0,
        opacity: 1,
        duration: 0.55,
        ease: "power3.out",
      })
        .to(
          ".about-title-line",
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.95,
            stagger: 0.12,
            ease: "expo.out",
          },
          "-=0.15"
        )
        .to(
          ".about-card",
          {
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 1.1,
            ease: "back.out(1.35)",
          },
          "-=0.65"
        )
        .to(
          ".about-tag",
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: "back.out(1.8)",
          },
          "-=0.35"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      style={{
        padding: "140px 6vw",
        background: "#fff",
        position: "relative",
        overflow: "hidden",
        perspective: 1000,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "8%",
          right: "-8%",
          width: 460,
          height: 460,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(201,162,39,0.2), transparent 68%)",
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      />

      <div
        className="about-grid"
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr",
          gap: 80,
          alignItems: "start",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div>
          <p
            className="about-label"
            style={{
              margin: "0 0 18px",
              fontSize: 12,
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "#C9A227",
              fontWeight: 900,
              fontFamily: "'Syne', sans-serif",
            }}
          >
            About Us
          </p>

          <h2
            style={{
              margin: 0,
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(42px, 6vw, 86px)",
              fontWeight: 900,
              lineHeight: 0.95,
              letterSpacing: "-0.06em",
              textTransform: "uppercase",
              color: "#000",
            }}
          >
            <span className="about-title-line" style={{ display: "block" }}>
              Creative
            </span>
            <span
              className="about-title-line"
              style={{
                display: "block",
                color: "#C9A227",
                fontStyle: "normal",
              }}
            >
              Design Studio
            </span>
          </h2>
        </div>

        <div
          className="about-card"
          style={{
            padding: 44,
            borderRadius: 32,
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(250,246,235,0.9))",
            border: "1px solid rgba(201,162,39,0.22)",
            boxShadow:
              "0 30px 90px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.9)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 180,
              height: 180,
              right: -70,
              top: -70,
              borderRadius: "50%",
              background: "rgba(201,162,39,0.14)",
              filter: "blur(12px)",
            }}
          />

          <p
            style={{
              margin: 0,
              fontSize: "clamp(18px, 2vw, 28px)",
              lineHeight: 1.45,
              color: "#000",
              fontWeight: 900,
              fontFamily: "'Syne', sans-serif",
              position: "relative",
              zIndex: 2,
            }}
          >
            Ghabour Designs is a creative design studio specializing in
            branding, visual identity, and digital content.
          </p>

          <p
            style={{
              margin: "28px 0 0",
              fontSize: 16,
              lineHeight: 1.9,
              color: "rgba(0,0,0,0.62)",
              fontFamily: "'Syne', sans-serif",
              position: "relative",
              zIndex: 2,
            }}
          >
            Led by a Cairo-based product and graphic designer, the studio
            focuses on delivering unique, tailored design solutions that combine
            creativity with strategic thinking. From brand identity to social
            media visuals and illustrations, Ghabour Designs helps businesses
            stand out through impactful and visually compelling designs.
          </p>

          <div
            style={{
              marginTop: 36,
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              position: "relative",
              zIndex: 2,
            }}
          >
            {tags.map((item) => (
              <span
                key={item}
                className="about-tag"
                style={{
                  padding: "10px 16px",
                  borderRadius: 999,
                  background: "rgba(201,162,39,0.12)",
                  color: "#8A6A12",
                  fontSize: 12,
                  fontWeight: 900,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  fontFamily: "'Syne', sans-serif",
                  border: "1px solid rgba(201,162,39,0.18)",
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
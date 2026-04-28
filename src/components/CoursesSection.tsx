"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CoursesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".courses-label", { y: 20, opacity: 0 });

      gsap.set(".courses-title-line", {
        y: 80,
        opacity: 0,
        rotateX: -35,
        transformOrigin: "50% 100%",
      });

      gsap.set(".courses-card", {
        y: 80,
        opacity: 0,
        scale: 0.95,
      });

      gsap.set(".courses-btn", {
        y: 20,
        opacity: 0,
        scale: 0.9,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      tl.to(".courses-label", {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: "power3.out",
      })
        .to(
          ".courses-title-line",
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "expo.out",
          },
          "-=0.2"
        )
        .to(
          ".courses-card",
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .to(
          ".courses-btn",
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: "back.out(1.7)",
          },
          "-=0.3"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="courses"
      style={{
        padding: "140px 6vw",
        background: "#fff",
        borderTop: "1px solid rgba(0,0,0,0.08)",
        overflow: "hidden",
        perspective: 1000,
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <p
          className="courses-label"
          style={{
            fontSize: 12,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#C9A227",
            fontWeight: 900,
            marginBottom: 16,
          }}
        >
          Courses
        </p>

        <h2
          style={{
            fontSize: "clamp(42px, 6vw, 84px)",
            fontWeight: 900,
            margin: 0,
            color: "#000",
            lineHeight: 0.95,
            letterSpacing: "-0.05em",
            textTransform: "uppercase",
          }}
        >
          <span className="courses-title-line" style={{ display: "block" }}>
            Learn Design
          </span>
          <span
            className="courses-title-line"
            style={{ display: "block", color: "#C9A227" }}
          >
            Coming Soon
          </span>
        </h2>

        <div
          className="courses-card"
          style={{
            marginTop: 60,
            padding: 40,
            borderRadius: 32,
            border: "1px solid rgba(0,0,0,0.08)",
            background: "#fff",
            boxShadow: "0 30px 80px rgba(0,0,0,0.08)",
          }}
        >
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.8,
              color: "rgba(0,0,0,0.6)",
              maxWidth: 700,
            }}
          >
            Premium design courses are on the way. Learn branding, visual
            identity, and real-world design workflows step by step.
          </p>

          <button
            className="courses-btn"
            style={{
              marginTop: 30,
              padding: "16px 36px",
              borderRadius: 999,
              border: "1px solid #C9A227",
              background: "#C9A227",
              color: "#fff",
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px) scale(1.05)";
              e.currentTarget.style.background = "#000";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.background = "#C9A227";
            }}
          >
            Notify Me
          </button>
        </div>
      </div>
    </section>
  );
}
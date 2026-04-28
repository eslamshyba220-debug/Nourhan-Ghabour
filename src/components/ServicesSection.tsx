"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Visual Identity",
    icon: "✦",
    desc: "Brand systems that speak before words do",
  },
  {
    title: "Graphic Design",
    icon: "◈",
    desc: "Bold visuals with strategic precision",
  },
  {
    title: "Illustration",
    icon: "⬡",
    desc: "Hand-crafted art with a distinct voice",
  },
  {
    title: "Social Media",
    icon: "◎",
    desc: "Feeds that stop the scroll",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".service-header", {
        y: 30,
        opacity: 0,
      });

      gsap.set(".service-card", {
        x: 260,
        opacity: 0,
        scale: 1,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      tl.to(".service-header", {
        y: 0,
        opacity: 1,
        duration: 0.45,
        ease: "power3.out",
      }).to(
        ".service-card",
        {
          x: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power4.out",
        },
        "-=0.1"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      style={{
        padding: "140px 6vw",
        background: "#fff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "50%",
          width: 600,
          height: 600,
          transform: "translateX(-50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(201,162,39,0.18), transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="service-header" style={{ marginBottom: 90 }}>
        <p
          style={{
            fontSize: 12,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#C9A227",
            marginBottom: 16,
            fontWeight: 900,
          }}
        >
          What I Do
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
          Services
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 28,
          position: "relative",
          zIndex: 2,
        }}
      >
        {services.map((s, i) => (
          <div
            key={s.title}
            className="service-card"
            style={{
              minHeight: 260,
              borderRadius: 28,
              padding: "40px 28px",
              background: "#fff",
              border: "1px solid rgba(201,162,39,0.22)",
              boxShadow: "0 25px 70px rgba(0,0,0,0.08)",
              transition:
                "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
              cursor: "pointer",
              position: "relative",
              overflow: "hidden",
              willChange: "transform",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow =
                "0 35px 80px rgba(201,162,39,0.18)";
              e.currentTarget.style.borderColor = "#C9A227";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 25px 70px rgba(0,0,0,0.08)";
              e.currentTarget.style.borderColor = "rgba(201,162,39,0.22)";
            }}
          >
            <span
              style={{
                position: "absolute",
                top: 20,
                right: 20,
                fontSize: 12,
                color: "rgba(0,0,0,0.35)",
                fontWeight: 800,
              }}
            >
              0{i + 1}
            </span>

            <div
              style={{
                fontSize: 36,
                marginBottom: 20,
                color: "#C9A227",
              }}
            >
              {s.icon}
            </div>

            <h3
              style={{
                fontSize: 22,
                fontWeight: 900,
                marginBottom: 12,
                color: "#000",
                textTransform: "uppercase",
              }}
            >
              {s.title}
            </h3>

            <p
              style={{
                fontSize: 14,
                color: "rgba(0,0,0,0.6)",
                lineHeight: 1.7,
              }}
            >
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
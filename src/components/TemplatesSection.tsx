"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function TemplatesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".templates-label", {
        y: 24,
        opacity: 0,
      });

      gsap.set(".templates-title-line", {
        y: 80,
        opacity: 0,
        rotateX: -35,
        transformOrigin: "50% 100%",
      });

      gsap.set(".template-card", {
        x: -120,
        opacity: 0,
        scale: 0.92,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      tl.to(".templates-label", {
        y: 0,
        opacity: 1,
        duration: 0.45,
        ease: "power3.out",
      })
        .to(
          ".templates-title-line",
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "expo.out",
          },
          "-=0.15"
        )
        .to(
          ".template-card",
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.09,
            ease: "power4.out",
          },
          "-=0.35"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="templates"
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
          className="templates-label"
          style={{
            fontSize: 12,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#C9A227",
            fontWeight: 900,
            marginBottom: 16,
          }}
        >
          Templates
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
          <span className="templates-title-line" style={{ display: "block" }}>
            Design Assets
          </span>
          <span
            className="templates-title-line"
            style={{ display: "block", color: "#C9A227" }}
          >
            Coming Soon
          </span>
        </h2>

        <div
          style={{
            marginTop: 60,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 28,
          }}
        >
          {["Brand Kits", "Social Packs", "Mockups"].map((item, index) => (
            <div
              key={item}
              className="template-card"
              style={{
                height: 240,
                borderRadius: 28,
                border: "1px solid rgba(0,0,0,0.08)",
                background: "#fafafa",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 900,
                color: "#C9A227",
                fontSize: 14,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                boxShadow: "0 24px 70px rgba(0,0,0,0.06)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow =
                  "0 34px 90px rgba(201,162,39,0.16)";
                e.currentTarget.style.borderColor = "#C9A227";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 24px 70px rgba(0,0,0,0.06)";
                e.currentTarget.style.borderColor = "rgba(0,0,0,0.08)";
              }}
            >
              <span style={{ color: "rgba(0,0,0,0.35)", marginBottom: 14 }}>
                0{index + 1}
              </span>

              {item}

              <span
                style={{
                  marginTop: 14,
                  color: "rgba(0,0,0,0.45)",
                  fontSize: 11,
                }}
              >
                Coming Soon
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
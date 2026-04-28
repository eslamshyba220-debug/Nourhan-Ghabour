"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const videos = [
  "Brand Story",
  "Design Process",
  "Logo Breakdown",
  "Social Media Reel",
  "Illustration Reel",
  "Studio Behind Scenes",
];

export default function VideoLibrarySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".video-label", { y: 24, opacity: 0 });
      gsap.set(".video-title-line", {
        y: 80,
        opacity: 0,
        rotateX: -35,
        transformOrigin: "50% 100%",
      });

      gsap.set(".video-card", {
        y: 70,
        opacity: 0,
        scale: 0.94,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      tl.to(".video-label", {
        y: 0,
        opacity: 1,
        duration: 0.45,
        ease: "power3.out",
      })
        .to(
          ".video-title-line",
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
          ".video-card",
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: "power4.out",
          },
          "-=0.3"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="videos"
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
          className="video-label"
          style={{
            fontSize: 12,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#C9A227",
            fontWeight: 900,
            marginBottom: 16,
          }}
        >
          Video Library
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
          <span className="video-title-line" style={{ display: "block" }}>
            Visual
          </span>
          <span
            className="video-title-line"
            style={{ display: "block", color: "#C9A227" }}
          >
            Library
          </span>
        </h2>

        <p
          style={{
            marginTop: 24,
            maxWidth: 620,
            fontSize: 16,
            lineHeight: 1.8,
            color: "rgba(0,0,0,0.6)",
          }}
        >
          A curated space for upcoming videos, reels, tutorials, and behind the
          scenes content.
        </p>

        <div
          style={{
            marginTop: 60,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 28,
          }}
        >
          {videos.map((title, index) => (
            <div
              key={title}
              className="video-card"
              style={{
                minHeight: 280,
                borderRadius: 30,
                border: "1px solid rgba(0,0,0,0.08)",
                background: "#fafafa",
                boxShadow: "0 24px 70px rgba(0,0,0,0.06)",
                overflow: "hidden",
                position: "relative",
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
              <div
                style={{
                  height: 170,
                  background:
                    "linear-gradient(135deg, rgba(201,162,39,0.18), rgba(0,0,0,0.04))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    background: "#000",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                    boxShadow: "0 20px 50px rgba(0,0,0,0.22)",
                  }}
                >
                  ▶
                </div>

                <span
                  style={{
                    position: "absolute",
                    top: 18,
                    right: 18,
                    fontSize: 11,
                    fontWeight: 900,
                    color: "#C9A227",
                    letterSpacing: "0.12em",
                  }}
                >
                  0{index + 1}
                </span>
              </div>

              <div style={{ padding: 24 }}>
                <h3
                  style={{
                    margin: 0,
                    fontSize: 20,
                    fontWeight: 900,
                    color: "#000",
                    textTransform: "uppercase",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {title}
                </h3>

                <p
                  style={{
                    margin: "12px 0 0",
                    fontSize: 13,
                    lineHeight: 1.7,
                    color: "rgba(0,0,0,0.55)",
                  }}
                >
                  Video placeholder — content will be added soon.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
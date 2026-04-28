"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Navbar from "./Navbar";

const cards = [
  { x: -450, y: 135, rotate: -25, z: 1, image: "/work/project-1.jpg" },
  { x: -270, y: 55, rotate: -15, z: 2, image: "/work/project-2.jpg" },
  { x: -90, y: 0, rotate: -5, z: 5, image: "/work/project-3.jpg" },
  { x: 90, y: 0, rotate: 5, z: 6, image: "/work/project-4.jpg" },
  { x: 270, y: 55, rotate: 15, z: 3, image: "/work/project-5.jpg" },
  { x: 450, y: 135, rotate: 25, z: 1, image: "/work/project-6.jpg" },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.25 });

      gsap.set(".hero-card", {
        xPercent: -50,
        yPercent: -50,
        x: 0,
        y: 0,
        rotate: 0,
        opacity: 0,
        scale: 0.65,
      });

      tl.to(".hero-card", {
        opacity: 1,
        scale: 0.9,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
      });

      tl.to(
        ".hero-card",
        {
          x: (i) => cards[i].x,
          y: (i) => cards[i].y,
          rotate: (i) => cards[i].rotate,
          scale: 1,
          duration: 1.4,
          stagger: 0.08,
          ease: "expo.out",
        },
        "-=0.15"
      );

      gsap.to(".hero-card", {
        y: "+=8",
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        stagger: 0.18,
        delay: 2,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      style={{
        height: "100vh",
        position: "relative",
        background: "#ffffff", // 👈 خلفية بيضاء
        overflow: "hidden",
      }}
    >
      {/* Navbar */}
      <div style={{ position: "relative", zIndex: 9999 }}>
        <Navbar />
      </div>

      {/* Glow خفيف */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 55%, rgba(0,0,0,0.05), transparent 60%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Cards */}
      <div
        className="cards-stage"
        style={{
          position: "absolute",
          left: "50%",
          top: "58%",
          width: 1100,
          height: 550,
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      >
        {cards.map((card, index) => (
          <div
            key={index}
            className="hero-card"
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 220,
              height: 310,
              zIndex: card.z,
              borderRadius: 30,
              overflow: "hidden",
              background: "rgba(255,255,255,0.7)", // 👈 مناسب للأبيض
              border: "1px solid rgba(0,0,0,0.1)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
              backdropFilter: "blur(10px)",
              willChange: "transform",
            }}
          >
            <img
              src={card.image}
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
        ))}
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 1200px) {
          .cards-stage {
            transform: translate(-50%, -50%) scale(0.75) !important;
          }
        }

        @media (max-width: 768px) {
          .cards-stage {
            transform: translate(-50%, -50%) scale(0.48) !important;
            top: 62% !important;
          }
        }
      `}</style>
    </section>
  );
}
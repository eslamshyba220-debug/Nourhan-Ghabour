"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FooterCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".footer-label", {
        y: 24,
        opacity: 0,
      });

      gsap.set(".footer-title-line", {
        y: 80,
        opacity: 0,
        rotateX: -35,
        transformOrigin: "50% 100%",
      });

      gsap.set(".footer-text, .footer-info, .footer-whatsapp", {
        y: 35,
        opacity: 0,
      });

      gsap.set(".footer-form", {
        x: 120,
        opacity: 0,
        scale: 0.94,
      });

      gsap.set(".form-item", {
        y: 24,
        opacity: 0,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });

      tl.to(".footer-label", {
        y: 0,
        opacity: 1,
        duration: 0.45,
        ease: "power3.out",
      })
        .to(
          ".footer-title-line",
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "expo.out",
          },
          "-=0.15"
        )
        .to(
          ".footer-text",
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
          },
          "-=0.45"
        )
        .to(
          ".footer-info",
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
          },
          "-=0.35"
        )
        .to(
          ".footer-whatsapp",
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "back.out(1.7)",
          },
          "-=0.25"
        )
        .to(
          ".footer-form",
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "expo.out",
          },
          "-=0.75"
        )
        .to(
          ".form-item",
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.07,
            ease: "power3.out",
          },
          "-=0.45"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{
        padding: "120px 6vw",
        background: "#fff",
        borderTop: "1px solid rgba(0,0,0,0.08)",
        overflow: "hidden",
        perspective: 1000,
      }}
    >
      <div
        className="footer-grid"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 60,
          alignItems: "start",
        }}
      >
        <div>
          <p
            className="footer-label"
            style={{
              margin: "0 0 16px",
              fontSize: 12,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#C9A227",
              fontWeight: 900,
              fontFamily: "'Syne', sans-serif",
            }}
          >
            Contact Us
          </p>

          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(38px, 6vw, 76px)",
              fontWeight: 900,
              lineHeight: 0.95,
              letterSpacing: "-0.05em",
              color: "#000",
              margin: 0,
              textTransform: "uppercase",
            }}
          >
            <span className="footer-title-line" style={{ display: "block" }}>
              Let&apos;s create
            </span>
            <span
              className="footer-title-line"
              style={{ display: "block", color: "#C9A227" }}
            >
              something bold.
            </span>
          </h2>

          <p
            className="footer-text"
            style={{
              marginTop: 28,
              maxWidth: 460,
              fontSize: 16,
              lineHeight: 1.8,
              color: "rgba(0,0,0,0.6)",
              fontFamily: "'Syne', sans-serif",
            }}
          >
            Tell us about your project and we&apos;ll get back to you soon.
            These contact details are temporary until the final client info is
            ready.
          </p>

          <div
            style={{
              marginTop: 34,
              display: "grid",
              gap: 14,
              fontFamily: "'Syne', sans-serif",
            }}
          >
            {[
              ["Email", "hello@yourstudio.com"],
              ["Phone", "+20 100 000 0000"],
              ["Location", "Cairo, Egypt"],
            ].map(([label, value]) => (
              <div className="footer-info" key={label}>
                <p
                  style={{
                    margin: "0 0 4px",
                    fontSize: 11,
                    fontWeight: 900,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "#C9A227",
                  }}
                >
                  {label}
                </p>
                <p
                  style={{
                    margin: 0,
                    fontSize: 15,
                    color: "#000",
                    fontWeight: 700,
                  }}
                >
                  {value}
                </p>
              </div>
            ))}
          </div>

          <a
            className="footer-whatsapp"
            href="https://wa.me/201000000000"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              marginTop: 34,
              display: "inline-block",
              background: "#000",
              color: "#fff",
              padding: "16px 30px",
              borderRadius: 999,
              textDecoration: "none",
              fontSize: 13,
              fontWeight: 900,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontFamily: "'Syne', sans-serif",
              border: "1px solid #000",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#C9A227";
              e.currentTarget.style.borderColor = "#C9A227";
              e.currentTarget.style.transform = "translateY(-4px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#000";
              e.currentTarget.style.borderColor = "#000";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            WhatsApp Now
          </a>
        </div>

        <form
          className="footer-form"
          style={{
            padding: 34,
            borderRadius: 32,
            background: "#fff",
            border: "1px solid rgba(0,0,0,0.08)",
            boxShadow: "0 30px 90px rgba(0,0,0,0.08)",
            fontFamily: "'Syne', sans-serif",
          }}
        >
          {[
            { label: "Name", type: "text", placeholder: "Your name" },
            { label: "Email", type: "email", placeholder: "Your email" },
            {
              label: "Project Type",
              type: "text",
              placeholder: "Branding, social media...",
            },
          ].map((field) => (
            <label
              className="form-item"
              key={field.label}
              style={{
                display: "block",
                marginBottom: 20,
              }}
            >
              <span
                style={{
                  display: "block",
                  marginBottom: 8,
                  fontSize: 11,
                  fontWeight: 900,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#000",
                }}
              >
                {field.label}
              </span>

              <input
                type={field.type}
                placeholder={field.placeholder}
                style={{
                  width: "100%",
                  padding: "16px 18px",
                  borderRadius: 16,
                  border: "1px solid rgba(0,0,0,0.1)",
                  outline: "none",
                  fontSize: 14,
                  fontFamily: "'Syne', sans-serif",
                  background: "#FAFAFA",
                }}
              />
            </label>
          ))}

          <label
            className="form-item"
            style={{ display: "block", marginBottom: 24 }}
          >
            <span
              style={{
                display: "block",
                marginBottom: 8,
                fontSize: 11,
                fontWeight: 900,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#000",
              }}
            >
              Message
            </span>

            <textarea
              placeholder="Tell us about your project"
              rows={5}
              style={{
                width: "100%",
                padding: "16px 18px",
                borderRadius: 16,
                border: "1px solid rgba(0,0,0,0.1)",
                outline: "none",
                fontSize: 14,
                fontFamily: "'Syne', sans-serif",
                background: "#FAFAFA",
                resize: "vertical",
              }}
            />
          </label>

          <button
            className="form-item"
            type="button"
            style={{
              width: "100%",
              padding: "18px 24px",
              borderRadius: 999,
              border: "1px solid #C9A227",
              background: "#C9A227",
              color: "#fff",
              fontSize: 13,
              fontWeight: 900,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontFamily: "'Syne', sans-serif",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#000";
              e.currentTarget.style.borderColor = "#000";
              e.currentTarget.style.transform = "translateY(-3px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#C9A227";
              e.currentTarget.style.borderColor = "#C9A227";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Send Message
          </button>
        </form>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
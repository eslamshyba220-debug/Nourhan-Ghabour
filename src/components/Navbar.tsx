"use client";

import { useState } from "react";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Videos", href: "#videos" },
  { label: "Courses", href: "#courses" },
  { label: "Templates", href: "#templates" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        padding: "18px 6vw",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 9999,
        background: "rgba(255,255,255,0.92)",
        boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
        backdropFilter: "blur(14px)",
      }}
    >
      <a
        href="#home"
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 900,
          fontSize: 18,
          color: "#000",
          letterSpacing: "0.04em",
          lineHeight: 1.05,
          textDecoration: "none",
          textTransform: "uppercase",
        }}
      >
        Nourhan <br />
        <span style={{ color: "#C9A227" }}>Ghabour</span>
      </a>

      <div className="desktop-links" style={{ display: "flex", gap: 28 }}>
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            style={{
              color: "rgba(0,0,0,0.72)",
              textDecoration: "none",
              fontSize: 12,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontWeight: 800,
              transition: "color 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#C9A227";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(0,0,0,0.72)";
            }}
          >
            {item.label}
          </a>
        ))}
      </div>

      <button
        className="mobile-menu-btn"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        style={{
          display: "none",
          width: 44,
          height: 44,
          borderRadius: "50%",
          border: "1px solid rgba(201,162,39,0.35)",
          background: "#fff",
          cursor: "pointer",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        }}
      >
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            style={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              background: "#C9A227",
              display: "block",
              transform: open
                ? dot === 0
                  ? "translateY(9px) scale(1.2)"
                  : dot === 1
                  ? "scale(1.6)"
                  : "translateY(-9px) scale(1.2)"
                : "translateY(0) scale(1)",
              transition: "transform 0.35s cubic-bezier(.22,1,.36,1)",
            }}
          />
        ))}
      </button>

      <div
        className="mobile-menu"
        style={{
          position: "absolute",
          top: 76,
          left: "6vw",
          right: "6vw",
          padding: 22,
          borderRadius: 24,
          background: "#fff",
          boxShadow: "0 24px 70px rgba(0,0,0,0.14)",
          border: "1px solid rgba(0,0,0,0.06)",
          display: "none",
          flexDirection: "column",
          gap: 16,
          opacity: open ? 1 : 0,
          transform: open
            ? "translateY(0) scale(1)"
            : "translateY(-18px) scale(0.96)",
          pointerEvents: open ? "auto" : "none",
          transition: "all 0.35s cubic-bezier(.22,1,.36,1)",
        }}
      >
        {navItems.map((item, index) => (
          <a
            key={item.label}
            href={item.href}
            onClick={() => setOpen(false)}
            style={{
              color: "#000",
              textDecoration: "none",
              fontSize: 13,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontWeight: 900,
              padding: "12px 0",
              borderBottom:
                index === navItems.length - 1
                  ? "none"
                  : "1px solid rgba(0,0,0,0.06)",
            }}
          >
            {item.label}
          </a>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .desktop-links {
            display: none !important;
          }

          .mobile-menu-btn {
            display: flex !important;
          }

          .mobile-menu {
            display: flex !important;
          }
        }
      `}</style>
    </nav>
  );
}
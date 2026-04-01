"use client";

import { useState } from "react";
import { person } from "@/lib/content";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
] as const;

function WinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <rect x="1" y="1" width="6" height="6" fill="#ff0000" />
      <rect x="9" y="1" width="6" height="6" fill="#00ff00" />
      <rect x="1" y="9" width="6" height="6" fill="#0000ff" />
      <rect x="9" y="9" width="6" height="6" fill="#ffff00" />
    </svg>
  );
}

export function Nav() {
  const [activeTask, setActiveTask] = useState<string | null>(null);
  const [time] = useState(() => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  });

  return (
    <header
      className="sticky bottom-0 top-auto z-50"
      style={{
        background: "linear-gradient(to bottom, #c0bdb6 0%, #a8a39a 100%)",
        borderTop: "2px solid #ffffff",
        height: "38px",
        display: "flex",
        alignItems: "stretch",
        padding: "2px",
        gap: "2px",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      {/* Start button */}
      <button
        style={{
          background: "linear-gradient(to bottom, #e0ddd6 0%, #b8b4ac 100%)",
          border: "2px solid",
          borderColor: "#ffffff #404040 #404040 #ffffff",
          boxShadow: "inset -1px -1px 0 #808080, inset 1px 1px 0 #dfdfdf",
          padding: "0 10px",
          fontWeight: "bold",
          fontSize: "11px",
          fontFamily: "Tahoma, sans-serif",
          display: "flex",
          alignItems: "center",
          gap: "4px",
          cursor: "pointer",
          minWidth: "80px",
        }}
        aria-label="Start menu"
      >
        <WinIcon />
        <span style={{ fontWeight: 700 }}>Start</span>
      </button>

      {/* Separator */}
      <div
        style={{
          width: "2px",
          background: "#808080",
          margin: "2px 2px",
          borderRight: "1px solid #fff",
        }}
      />

      {/* Nav task buttons */}
      <nav aria-label="Site navigation" style={{ display: "flex", gap: "2px", alignItems: "stretch" }}>
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setActiveTask(l.href)}
            style={{
              background:
                activeTask === l.href
                  ? "linear-gradient(to bottom, #a8a39a 0%, #c0bdb6 100%)"
                  : "linear-gradient(to bottom, #e0ddd6 0%, #b8b4ac 100%)",
              border: "2px solid",
              borderColor:
                activeTask === l.href
                  ? "#404040 #ffffff #ffffff #404040"
                  : "#ffffff #404040 #404040 #ffffff",
              boxShadow:
                activeTask === l.href
                  ? "inset 1px 1px 0 #404040"
                  : "inset -1px -1px 0 #808080, inset 1px 1px 0 #dfdfdf",
              padding: "0 12px",
              fontSize: "11px",
              fontFamily: "Tahoma, sans-serif",
              display: "flex",
              alignItems: "center",
              gap: "5px",
              cursor: "pointer",
              color: "#000",
              textDecoration: "none",
              minWidth: "90px",
            }}
          >
            <span
              style={{
                width: "14px",
                height: "14px",
                background: "#316ac5",
                border: "1px solid #0a246a",
                display: "inline-block",
                flexShrink: 0,
                fontSize: "8px",
                color: "#fff",
                textAlign: "center",
                lineHeight: "14px",
              }}
            >
              {l.label[0]}
            </span>
            {l.label}
          </a>
        ))}
      </nav>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* System tray */}
      <div
        style={{
          background: "linear-gradient(to bottom, #a8a39a 0%, #c0bdb6 100%)",
          border: "2px solid",
          borderColor: "#808080 #ffffff #ffffff #808080",
          boxShadow: "inset 1px 1px 0 #404040",
          padding: "0 8px",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          fontSize: "11px",
          fontFamily: "Tahoma, sans-serif",
        }}
        aria-label="System tray"
      >
        {/* Network icon */}
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
          <rect x="6" y="2" width="4" height="3" fill="#316ac5" />
          <rect x="1" y="7" width="4" height="3" fill="#316ac5" />
          <rect x="11" y="7" width="4" height="3" fill="#316ac5" />
          <rect x="4" y="4" width="8" height="1" fill="#316ac5" />
          <rect x="3" y="5" width="1" height="3" fill="#316ac5" />
          <rect x="12" y="5" width="1" height="3" fill="#316ac5" />
          <rect x="6" y="10" width="4" height="3" fill="#316ac5" />
          <rect x="5" y="8" width="6" height="1" fill="#316ac5" />
        </svg>
        <span aria-live="polite">{time}</span>
      </div>
    </header>
  );
}

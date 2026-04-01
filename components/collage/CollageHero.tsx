"use client";

import { useState } from "react";

function TitleBarButtons({ onMinimize }: { onMinimize?: () => void }) {
  return (
    <div style={{ display: "flex", gap: "2px" }}>
      <button
        onClick={onMinimize}
        style={{
          width: "16px",
          height: "14px",
          backgroundColor: "#d4d0c8",
          border: "2px solid",
          borderColor: "#ffffff #404040 #404040 #ffffff",
          boxShadow: "inset -1px -1px 0 #808080, inset 1px 1px 0 #dfdfdf",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "9px",
          cursor: "pointer",
          fontFamily: "Tahoma, sans-serif",
          color: "#000",
          padding: 0,
        }}
        aria-label="Minimize"
        title="Minimize"
      >
        _
      </button>
      <button
        style={{
          width: "16px",
          height: "14px",
          backgroundColor: "#d4d0c8",
          border: "2px solid",
          borderColor: "#ffffff #404040 #404040 #ffffff",
          boxShadow: "inset -1px -1px 0 #808080, inset 1px 1px 0 #dfdfdf",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "9px",
          cursor: "pointer",
          fontFamily: "Tahoma, sans-serif",
          color: "#000",
          padding: 0,
        }}
        aria-label="Maximize"
        title="Maximize"
      >
        □
      </button>
      <button
        style={{
          width: "16px",
          height: "14px",
          backgroundColor: "#d4d0c8",
          border: "2px solid",
          borderColor: "#ffffff #404040 #404040 #ffffff",
          boxShadow: "inset -1px -1px 0 #808080, inset 1px 1px 0 #dfdfdf",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "10px",
          fontWeight: "bold",
          cursor: "pointer",
          fontFamily: "Tahoma, sans-serif",
          color: "#000",
          padding: 0,
        }}
        aria-label="Close"
        title="Close"
      >
        ×
      </button>
    </div>
  );
}

export function CollageHero() {
  const [minimized, setMinimized] = useState(false);

  return (
    <section
      id="home"
      style={{
        padding: "20px",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        paddingTop: "24px",
      }}
    >
      <div
        style={{
          backgroundColor: "#d4d0c8",
          border: "2px solid",
          borderColor: "#ffffff #404040 #404040 #ffffff",
          boxShadow: "3px 3px 8px rgba(0,0,0,0.5)",
          width: "100%",
          maxWidth: "680px",
        }}
        role="dialog"
        aria-label="Welcome window"
      >
        {/* Title bar */}
        <div
          className="win-titlebar"
          style={{
            background: "linear-gradient(to right, #0a246a, #a6caf0)",
            padding: "3px 4px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            {/* App icon */}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <rect x="2" y="2" width="5" height="5" fill="#ff6b6b" />
              <rect x="9" y="2" width="5" height="5" fill="#4ecdc4" />
              <rect x="2" y="9" width="5" height="5" fill="#45b7d1" />
              <rect x="9" y="9" width="5" height="5" fill="#f9ca24" />
            </svg>
            <span
              style={{
                color: "#ffffff",
                fontSize: "11px",
                fontFamily: "Tahoma, sans-serif",
                fontWeight: "bold",
                textShadow: "1px 1px 0 rgba(0,0,0,0.5)",
              }}
            >
              Elena Pechurina — Portfolio.exe
            </span>
          </div>
          <TitleBarButtons onMinimize={() => setMinimized(!minimized)} />
        </div>

        {/* Menu bar */}
        <div
          style={{
            backgroundColor: "#d4d0c8",
            borderBottom: "1px solid #808080",
            padding: "1px 4px",
            display: "flex",
            gap: 0,
          }}
        >
          {["File", "Edit", "View", "Favorites", "Help"].map((item) => (
            <span
              key={item}
              style={{
                padding: "2px 8px",
                fontSize: "11px",
                fontFamily: "Tahoma, sans-serif",
                cursor: "default",
                textDecoration: item === "File" ? "underline" : "none",
              }}
            >
              {item}
            </span>
          ))}
        </div>

        {!minimized && (
          <>
            {/* Content area */}
            <div
              style={{
                backgroundColor: "#ffffff",
                border: "2px solid",
                borderColor: "#808080 #ffffff #ffffff #808080",
                boxShadow: "inset 1px 1px 0 #404040",
                margin: "8px",
                padding: "20px 24px",
                display: "flex",
                gap: "20px",
                alignItems: "center",
              }}
            >
              {/* Portrait */}
              <div style={{ flexShrink: 0 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/portrait.png"
                  alt="Elena Pechurina"
                  width={100}
                  height={125}
                  style={{
                    width: "100px",
                    height: "125px",
                    objectFit: "cover",
                    border: "2px solid",
                    borderColor: "#808080 #ffffff #ffffff #808080",
                    boxShadow: "inset 1px 1px 0 #404040",
                    display: "block",
                    imageRendering: "pixelated",
                  }}
                />
              </div>

              {/* Text */}
              <div>
                <h1
                  style={{
                    fontFamily: "Tahoma, sans-serif",
                    fontSize: "22px",
                    fontWeight: "bold",
                    color: "#000000",
                    margin: 0,
                    lineHeight: 1.2,
                  }}
                >
                  Elena Pechurina
                </h1>
                <p
                  style={{
                    fontFamily: "Tahoma, sans-serif",
                    fontSize: "13px",
                    color: "#316ac5",
                    margin: "4px 0 12px",
                    fontStyle: "italic",
                  }}
                >
                  Designer &amp; Vibe Coder
                </p>
                <p
                  style={{
                    fontFamily: "Tahoma, sans-serif",
                    fontSize: "11px",
                    color: "#000000",
                    margin: 0,
                    lineHeight: 1.6,
                  }}
                >
                  Web design, Figma, Vercel — projects with personality.
                  <br />
                  Frontend dev turned full-stack designer.
                </p>
              </div>
            </div>

            {/* Status bar */}
            <div
              style={{
                borderTop: "2px solid #808080",
                padding: "2px 8px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <div
                style={{
                  flex: 1,
                  border: "2px solid",
                  borderColor: "#808080 #ffffff #ffffff #808080",
                  padding: "1px 4px",
                  fontSize: "11px",
                  fontFamily: "Tahoma, sans-serif",
                  boxShadow: "inset 1px 1px 0 #404040",
                }}
              >
                Ready
              </div>
              <div
                style={{
                  border: "2px solid",
                  borderColor: "#808080 #ffffff #ffffff #808080",
                  padding: "1px 8px",
                  fontSize: "11px",
                  fontFamily: "Tahoma, sans-serif",
                  boxShadow: "inset 1px 1px 0 #404040",
                }}
              >
                3 Projects deployed
              </div>
              <div
                style={{
                  border: "2px solid",
                  borderColor: "#808080 #ffffff #ffffff #808080",
                  padding: "1px 8px",
                  fontSize: "11px",
                  fontFamily: "Tahoma, sans-serif",
                  boxShadow: "inset 1px 1px 0 #404040",
                }}
              >
                4 yrs exp
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

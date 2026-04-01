"use client";

import { aboutBody } from "@/lib/content";

const skills = [
  { label: "LOW CODE", color: "#316ac5" },
  { label: "VIBE CODING", color: "#0a246a" },
  { label: "12+ PROJECTS", color: "#008000" },
  { label: "4 YRS IN IT", color: "#800000" },
  { label: "FULL-STACK DESIGNER", color: "#800080" },
  { label: "FIGMA", color: "#c87137" },
  { label: "NEXT.JS", color: "#000000" },
  { label: "VERCEL", color: "#316ac5" },
] as const;

const tabs = ["About", "Skills", "System Info"] as const;

export function CollageAbout() {
  const bodyParagraphs = aboutBody.trim().split("\n");

  return (
    <section
      id="about"
      style={{
        padding: "0 20px 20px",
        display: "flex",
        justifyContent: "center",
        scrollMarginTop: "56px",
      }}
    >
      <div
        style={{
          backgroundColor: "#d4d0c8",
          border: "2px solid",
          borderColor: "#ffffff #404040 #404040 #ffffff",
          boxShadow: "3px 3px 8px rgba(0,0,0,0.5)",
          width: "100%",
          maxWidth: "780px",
        }}
        role="dialog"
        aria-labelledby="about-title"
      >
        {/* Title bar */}
        <div
          style={{
            background: "linear-gradient(to right, #0a246a, #a6caf0)",
            padding: "3px 4px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <circle cx="8" cy="8" r="6" fill="#d4d0c8" stroke="#808080" strokeWidth="1" />
              <text x="5" y="12" fontSize="9" fontFamily="Tahoma" fill="#316ac5" fontWeight="bold">i</text>
            </svg>
            <span
              id="about-title"
              style={{
                color: "#ffffff",
                fontSize: "11px",
                fontFamily: "Tahoma, sans-serif",
                fontWeight: "bold",
              }}
            >
              About Elena Pechurina — Properties
            </span>
          </div>
          <div style={{ display: "flex", gap: "2px" }}>
            {["_", "□", "×"].map((btn, i) => (
              <button
                key={btn}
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
                  fontSize: i === 2 ? "10px" : "9px",
                  fontWeight: i === 2 ? "bold" : "normal",
                  cursor: "pointer",
                  fontFamily: "Tahoma, sans-serif",
                  color: "#000",
                  padding: 0,
                }}
                aria-label={["Minimize", "Maximize", "Close"][i]}
              >
                {btn}
              </button>
            ))}
          </div>
        </div>

        {/* Tab strip */}
        <div
          style={{
            backgroundColor: "#d4d0c8",
            padding: "6px 8px 0",
            display: "flex",
            gap: "2px",
          }}
          role="tablist"
        >
          {tabs.map((tab, i) => (
            <div
              key={tab}
              role="tab"
              aria-selected={i === 0}
              style={{
                padding: "3px 12px",
                fontSize: "11px",
                fontFamily: "Tahoma, sans-serif",
                cursor: "default",
                backgroundColor: i === 0 ? "#d4d0c8" : "#b8b4ac",
                border: "2px solid",
                borderColor: i === 0
                  ? "#ffffff #d4d0c8 #d4d0c8 #ffffff"
                  : "#ffffff #808080 #808080 #ffffff",
                boxShadow: i === 0
                  ? "none"
                  : "inset -1px 0 0 #808080",
                borderBottom: i === 0 ? "2px solid #d4d0c8" : "2px solid #808080",
                marginBottom: i === 0 ? "-2px" : "0",
                position: "relative",
                zIndex: i === 0 ? 2 : 1,
              }}
            >
              {tab}
            </div>
          ))}
        </div>

        {/* Tab content panel */}
        <div
          style={{
            backgroundColor: "#d4d0c8",
            border: "2px solid",
            borderColor: "#ffffff #808080 #808080 #ffffff",
            margin: "0 4px 6px",
            padding: "16px",
          }}
          role="tabpanel"
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
            }}
          >
            {/* Left: bio text in a sunken field */}
            <div>
              <p
                style={{
                  fontSize: "11px",
                  fontFamily: "Tahoma, sans-serif",
                  fontWeight: "bold",
                  margin: "0 0 4px",
                  color: "#000",
                }}
              >
                User Description:
              </p>
              <div
                style={{
                  backgroundColor: "#ffffff",
                  border: "2px solid",
                  borderColor: "#808080 #ffffff #ffffff #808080",
                  boxShadow: "inset 1px 1px 0 #404040",
                  padding: "8px",
                  minHeight: "160px",
                }}
              >
                {bodyParagraphs.map((p, i) => (
                  <p
                    key={i}
                    style={{
                      fontSize: "11px",
                      fontFamily: "Tahoma, sans-serif",
                      margin: "0 0 6px",
                      lineHeight: "1.5",
                      color: "#000",
                    }}
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* Right: skills as checkboxes/tags */}
            <div>
              <p
                style={{
                  fontSize: "11px",
                  fontFamily: "Tahoma, sans-serif",
                  fontWeight: "bold",
                  margin: "0 0 4px",
                  color: "#000",
                }}
              >
                Installed Features:
              </p>
              <div
                style={{
                  backgroundColor: "#ffffff",
                  border: "2px solid",
                  borderColor: "#808080 #ffffff #ffffff #808080",
                  boxShadow: "inset 1px 1px 0 #404040",
                  padding: "8px",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px",
                }}
              >
                {skills.map((s) => (
                  <div
                    key={s.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      fontSize: "11px",
                      fontFamily: "Tahoma, sans-serif",
                      color: "#000",
                    }}
                  >
                    <div
                      style={{
                        width: "12px",
                        height: "12px",
                        border: "2px solid",
                        borderColor: "#808080 #ffffff #ffffff #808080",
                        boxShadow: "inset 1px 1px 0 #404040",
                        backgroundColor: "#ffffff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                      aria-hidden
                    >
                      <span style={{ color: s.color, fontSize: "9px", lineHeight: 1, fontWeight: "bold" }}>
                        ✓
                      </span>
                    </div>
                    <span style={{ color: s.color, fontWeight: "bold", fontSize: "10px" }}>
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* System info box */}
              <div
                style={{
                  marginTop: "10px",
                  backgroundColor: "#000080",
                  border: "2px solid #000",
                  padding: "6px 8px",
                }}
              >
                <p style={{ color: "#ffffff", fontFamily: "Courier New, monospace", fontSize: "10px", margin: 0, lineHeight: 1.6 }}>
                  C:\Users\Elena&gt; whoami<br />
                  designer + developer<br />
                  C:\Users\Elena&gt; uptime<br />
                  4 years in the field<br />
                  C:\Users\Elena&gt; _
                </p>
              </div>
            </div>
          </div>

          {/* Dialog buttons */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "6px",
              marginTop: "14px",
              paddingTop: "10px",
              borderTop: "2px solid #808080",
            }}
          >
            {["OK", "Cancel", "Apply"].map((btn) => (
              <button
                key={btn}
                style={{
                  backgroundColor: "#d4d0c8",
                  border: "2px solid",
                  borderColor: "#ffffff #808080 #808080 #ffffff",
                  boxShadow: "inset -1px -1px 0 #404040, inset 1px 1px 0 #dfdfdf",
                  padding: "3px 18px",
                  fontSize: "11px",
                  fontFamily: "Tahoma, sans-serif",
                  cursor: "pointer",
                  color: "#000",
                  minWidth: "70px",
                }}
              >
                {btn}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

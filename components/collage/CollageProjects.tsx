"use client";

import { useState } from "react";
import { projects, type Project } from "@/lib/content";

const FOLDER_COLORS = [
  "#316ac5",
  "#800000",
  "#008000",
  "#800080",
  "#c87137",
  "#0a246a",
] as const;

function FolderIcon({ color }: { color: string }) {
  return (
    <svg width="32" height="28" viewBox="0 0 32 28" fill="none" aria-hidden>
      <rect x="1" y="8" width="30" height="19" fill={color} />
      <rect x="1" y="7" width="30" height="20" rx="0" fill={color} opacity="0.8" />
      <rect x="1" y="6" width="13" height="4" fill={color} />
      <rect x="2" y="9" width="28" height="17" fill={color} opacity="0.6" />
      <rect x="1" y="8" width="30" height="1" fill="#000000" opacity="0.3" />
    </svg>
  );
}

function ProjectCard({ project, index, isSelected, onSelect }: {
  project: Project;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const color = FOLDER_COLORS[index % FOLDER_COLORS.length] ?? "#316ac5";

  return (
    <article
      onClick={onSelect}
      onDoubleClick={() => window.open(project.liveHref, "_blank")}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "4px",
        padding: "8px 6px",
        cursor: "pointer",
        backgroundColor: isSelected ? "#316ac5" : "transparent",
        userSelect: "none",
        width: "90px",
      }}
      aria-selected={isSelected}
      role="option"
    >
      <FolderIcon color={color} />
      <span
        style={{
          fontSize: "11px",
          fontFamily: "Tahoma, sans-serif",
          color: isSelected ? "#ffffff" : "#000000",
          textAlign: "center",
          lineHeight: 1.3,
          wordBreak: "break-word",
          width: "100%",
        }}
      >
        {project.name}
      </span>
    </article>
  );
}

export function CollageProjects() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [view, setView] = useState<"icons" | "list">("icons");

  const selected = projects.find((p) => p.id === selectedId);

  return (
    <section
      id="projects"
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
              <rect x="1" y="5" width="14" height="10" fill="#c8a000" stroke="#000" strokeWidth="0.5" />
              <rect x="1" y="4" width="7" height="3" fill="#c8a000" stroke="#000" strokeWidth="0.5" />
            </svg>
            <span
              style={{
                color: "#ffffff",
                fontSize: "11px",
                fontFamily: "Tahoma, sans-serif",
                fontWeight: "bold",
              }}
            >
              My Projects — Windows Explorer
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
          {["File", "Edit", "View", "Favorites", "Tools", "Help"].map((item) => (
            <span
              key={item}
              style={{
                padding: "2px 8px",
                fontSize: "11px",
                fontFamily: "Tahoma, sans-serif",
                cursor: "default",
              }}
            >
              {item}
            </span>
          ))}
        </div>

        {/* Toolbar */}
        <div
          style={{
            backgroundColor: "#d4d0c8",
            borderBottom: "2px solid #808080",
            padding: "3px 6px",
            display: "flex",
            gap: "4px",
            alignItems: "center",
          }}
        >
          {[
            { label: "Back", symbol: "◄" },
            { label: "Forward", symbol: "►" },
            { label: "Up", symbol: "▲" },
          ].map((btn) => (
            <button
              key={btn.label}
              style={{
                backgroundColor: "#d4d0c8",
                border: "2px solid",
                borderColor: "#ffffff #808080 #808080 #ffffff",
                boxShadow: "inset -1px -1px 0 #404040, inset 1px 1px 0 #dfdfdf",
                padding: "2px 8px",
                fontSize: "11px",
                fontFamily: "Tahoma, sans-serif",
                cursor: "pointer",
                color: "#000",
                display: "flex",
                alignItems: "center",
                gap: "3px",
              }}
            >
              <span style={{ fontSize: "8px" }}>{btn.symbol}</span>
              {btn.label}
            </button>
          ))}

          <div
            style={{
              marginLeft: "8px",
              flex: 1,
              backgroundColor: "#ffffff",
              border: "2px solid",
              borderColor: "#808080 #ffffff #ffffff #808080",
              boxShadow: "inset 1px 1px 0 #404040",
              padding: "2px 6px",
              fontSize: "11px",
              fontFamily: "Tahoma, sans-serif",
              display: "flex",
              alignItems: "center",
            }}
          >
            <span style={{ color: "#808080", marginRight: "4px" }}>Address:</span>
            C:\Elena\Projects
          </div>

          <div style={{ display: "flex", gap: "2px", marginLeft: "6px" }}>
            {(["icons", "list"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                style={{
                  backgroundColor: "#d4d0c8",
                  border: "2px solid",
                  borderColor: view === v
                    ? "#808080 #ffffff #ffffff #808080"
                    : "#ffffff #808080 #808080 #ffffff",
                  boxShadow: view === v
                    ? "inset 1px 1px 0 #404040"
                    : "inset -1px -1px 0 #404040, inset 1px 1px 0 #dfdfdf",
                  padding: "2px 6px",
                  fontSize: "10px",
                  cursor: "pointer",
                  fontFamily: "Tahoma, sans-serif",
                }}
              >
                {v === "icons" ? "⊞" : "☰"}
              </button>
            ))}
          </div>
        </div>

        {/* Explorer layout */}
        <div style={{ display: "flex", minHeight: "320px" }}>
          {/* Left panel - folder tree */}
          <div
            style={{
              width: "160px",
              flexShrink: 0,
              backgroundColor: "#ffffff",
              border: "2px solid",
              borderColor: "#808080 #ffffff #ffffff #808080",
              boxShadow: "inset 1px 1px 0 #404040",
              margin: "6px 0 6px 6px",
              padding: "6px 0",
              overflow: "auto",
            }}
            aria-label="Folder navigation"
          >
            <div
              style={{
                fontSize: "11px",
                fontFamily: "Tahoma, sans-serif",
                padding: "2px 6px",
                color: "#000",
                fontWeight: "bold",
                borderBottom: "1px solid #c0c0c0",
                marginBottom: "4px",
              }}
            >
              Folders
            </div>
            {[
              "Desktop",
              "  My Documents",
              "  ▼ My Projects",
              "    Web Design",
              "    Dev Projects",
              "  My Computer",
              "  My Network",
            ].map((item) => (
              <div
                key={item}
                style={{
                  fontSize: "11px",
                  fontFamily: "Tahoma, sans-serif",
                  padding: "1px 8px",
                  cursor: "default",
                  color: item.includes("My Projects") ? "#316ac5" : "#000000",
                  fontWeight: item.includes("My Projects") ? "bold" : "normal",
                  whiteSpace: "pre",
                  backgroundColor: item.includes("My Projects") ? "#c8d8f0" : "transparent",
                }}
              >
                {item}
              </div>
            ))}
          </div>

          {/* Right panel - file area */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#ffffff",
              border: "2px solid",
              borderColor: "#808080 #ffffff #ffffff #808080",
              boxShadow: "inset 1px 1px 0 #404040",
              margin: "6px 6px 6px 4px",
              padding: "6px",
              overflowY: "auto",
            }}
            role="listbox"
            aria-label="Project files"
          >
            {view === "icons" ? (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "4px",
                  alignContent: "flex-start",
                }}
              >
                {projects.map((p, i) => (
                  <ProjectCard
                    key={p.id}
                    project={p}
                    index={i}
                    isSelected={selectedId === p.id}
                    onSelect={() => setSelectedId(p.id === selectedId ? null : p.id)}
                  />
                ))}
              </div>
            ) : (
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "11px",
                  fontFamily: "Tahoma, sans-serif",
                }}
              >
                <thead>
                  <tr>
                    {["Name", "Type", "Tags"].map((col) => (
                      <th
                        key={col}
                        style={{
                          backgroundColor: "#d4d0c8",
                          border: "1px solid #808080",
                          padding: "2px 8px",
                          textAlign: "left",
                          fontWeight: "bold",
                          cursor: "default",
                        }}
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {projects.map((p, i) => (
                    <tr
                      key={p.id}
                      onClick={() => setSelectedId(p.id === selectedId ? null : p.id)}
                      style={{
                        backgroundColor: selectedId === p.id ? "#316ac5" : i % 2 === 0 ? "#ffffff" : "#f0f0f0",
                        cursor: "pointer",
                      }}
                    >
                      <td style={{ padding: "2px 8px", color: selectedId === p.id ? "#fff" : "#000" }}>
                        <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <svg width="16" height="14" viewBox="0 0 16 14" fill="none" aria-hidden>
                            <rect x="0" y="3" width="16" height="10" fill={FOLDER_COLORS[i % FOLDER_COLORS.length]} opacity="0.7" />
                            <rect x="0" y="2" width="7" height="3" fill={FOLDER_COLORS[i % FOLDER_COLORS.length]} />
                          </svg>
                          {p.name}
                        </span>
                      </td>
                      <td style={{ padding: "2px 8px", color: selectedId === p.id ? "#fff" : "#808080" }}>
                        Project Folder
                      </td>
                      <td style={{ padding: "2px 8px", color: selectedId === p.id ? "#fff" : "#000" }}>
                        {p.tags.join(", ")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Status bar */}
        <div
          style={{
            borderTop: "2px solid #808080",
            padding: "2px 6px",
            display: "flex",
            gap: "6px",
            alignItems: "center",
          }}
        >
          <div
            style={{
              flex: 1,
              border: "2px solid",
              borderColor: "#808080 #ffffff #ffffff #808080",
              padding: "1px 6px",
              fontSize: "11px",
              fontFamily: "Tahoma, sans-serif",
              boxShadow: "inset 1px 1px 0 #404040",
            }}
          >
            {selected
              ? `${selected.name} — ${selected.description}`
              : `${projects.length} object(s)`}
          </div>
          {selected && (
            <a
              href={selected.liveHref}
              style={{
                backgroundColor: "#d4d0c8",
                border: "2px solid",
                borderColor: "#ffffff #808080 #808080 #ffffff",
                boxShadow: "inset -1px -1px 0 #404040, inset 1px 1px 0 #dfdfdf",
                padding: "2px 12px",
                fontSize: "11px",
                fontFamily: "Tahoma, sans-serif",
                cursor: "pointer",
                color: "#000",
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              Open →
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

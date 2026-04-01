import { person } from "@/lib/content";

export function CollageFooter() {
  return (
    <footer
      style={{
        background: "linear-gradient(to bottom, #c0bdb6 0%, #a8a39a 100%)",
        borderTop: "2px solid #ffffff",
        padding: "4px 8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "8px",
        flexWrap: "wrap",
      }}
    >
      <p
        style={{
          fontFamily: "Tahoma, sans-serif",
          fontSize: "11px",
          color: "#000",
          margin: 0,
        }}
      >
        {person.name} — Portfolio.exe
      </p>
      <p
        style={{
          fontFamily: "Tahoma, sans-serif",
          fontSize: "11px",
          color: "#404040",
          margin: 0,
        }}
      >
        © 2026 Elena Pechurina. All rights reserved.
      </p>
      <div
        style={{
          border: "2px solid",
          borderColor: "#808080 #ffffff #ffffff #808080",
          boxShadow: "inset 1px 1px 0 #404040",
          padding: "1px 8px",
          fontSize: "11px",
          fontFamily: "Tahoma, sans-serif",
          color: "#000",
          backgroundColor: "#d4d0c8",
        }}
      >
        Windows 2000 Edition
      </div>
    </footer>
  );
}

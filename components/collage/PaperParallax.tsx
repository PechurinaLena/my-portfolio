"use client";

export function PaperParallax({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative min-h-full"
      style={{
        backgroundColor: "#008080",
        minHeight: "100vh",
      }}
    >
      {children}
    </div>
  );
}

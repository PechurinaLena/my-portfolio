"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "code" | "design";

function readCursorMode(el: Element | null): CursorMode {
  let node: Element | null = el;
  while (node) {
    const v = node instanceof HTMLElement && node.dataset.cursor;
    if (v === "code" || v === "design") return v;
    node = node.parentElement;
  }
  return "default";
}

export function CollageCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const target = useRef({ x: 0, y: 0 });
  const smooth = useRef({ x: 0, y: 0 });
  const mover = useRef<HTMLDivElement>(null);
  const raf = useRef<number>(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    const apply = () => setEnabled(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("cursor-none");
    let active = true;

    const loop = () => {
      if (!active) return;
      // Snap cursor immediately for Win2000 feel — no lag
      smooth.current.x = target.current.x;
      smooth.current.y = target.current.y;
      const el = mover.current;
      if (el) {
        el.style.transform = `translate3d(${smooth.current.x}px,${smooth.current.y}px,0)`;
      }
      raf.current = requestAnimationFrame(loop);
    };

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      const hit = document.elementFromPoint(e.clientX, e.clientY);
      setMode(readCursorMode(hit));
    };

    raf.current = requestAnimationFrame(loop);
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      active = false;
      cancelAnimationFrame(raf.current);
      document.body.classList.remove("cursor-none");
      window.removeEventListener("mousemove", onMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden>
      <div ref={mover} className="absolute left-0 top-0 will-change-transform">
        {/* Classic Win2000 arrow cursor shape */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          style={{ display: "block" }}
        >
          {mode === "default" && (
            <>
              <polygon points="2,2 2,16 6,12 9,18 11,17 8,11 13,11" fill="white" stroke="black" strokeWidth="1" />
            </>
          )}
          {mode === "code" && (
            <>
              {/* I-beam cursor */}
              <line x1="10" y1="2" x2="10" y2="18" stroke="black" strokeWidth="2" />
              <line x1="7" y1="2" x2="13" y2="2" stroke="black" strokeWidth="1.5" />
              <line x1="7" y1="18" x2="13" y2="18" stroke="black" strokeWidth="1.5" />
            </>
          )}
          {mode === "design" && (
            <>
              {/* Crosshair cursor */}
              <line x1="10" y1="2" x2="10" y2="8" stroke="black" strokeWidth="1.5" />
              <line x1="10" y1="12" x2="10" y2="18" stroke="black" strokeWidth="1.5" />
              <line x1="2" y1="10" x2="8" y2="10" stroke="black" strokeWidth="1.5" />
              <line x1="12" y1="10" x2="18" y2="10" stroke="black" strokeWidth="1.5" />
              <circle cx="10" cy="10" r="2" stroke="black" strokeWidth="1.5" fill="none" />
            </>
          )}
        </svg>
      </div>
    </div>
  );
}

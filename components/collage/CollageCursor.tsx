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
      const lerp = 0.15;
      smooth.current.x += (target.current.x - smooth.current.x) * lerp;
      smooth.current.y += (target.current.y - smooth.current.y) * lerp;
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
    <div
      className="pointer-events-none fixed inset-0 z-[9999]"
      aria-hidden
    >
      <div ref={mover} className="absolute left-0 top-0 will-change-transform">
        <div className="-translate-x-1/2 -translate-y-1/2">
          {mode === "default" && (
            <span
              className="block rounded-full bg-accent-red"
              style={{ width: 12, height: 12 }}
            />
          )}
          {mode === "code" && (
            <span className="font-mono-ui text-sm font-bold text-burgundy drop-shadow-sm">
              &lt;/&gt;
            </span>
          )}
          {mode === "design" && (
            <span className="text-lg leading-none text-burgundy drop-shadow-sm">
              ✦
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

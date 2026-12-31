"use client";

import { useEffect, useState } from "react";

export default function PremiumCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const move = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
      setVisible(true);
    };
    const leave = () => setVisible(false);
    const enterTarget = (event: MouseEvent) => {
      setInteractive(Boolean((event.target as HTMLElement)?.closest("a, button, [role='button'], input, textarea, select, summary")));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseout", leave);
    window.addEventListener("mouseover", enterTarget);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseout", leave);
      window.removeEventListener("mouseover", enterTarget);
    };
  }, []);

  return (
    <div className={`iccPremiumCursor ${visible ? "is-visible" : ""} ${interactive ? "is-interactive" : ""}`} style={{ left: position.x, top: position.y }} aria-hidden="true">
      <span className="iccCursorCore" />
      <span className="iccCursorRing" />
      <span className="iccCursorAura" />
    </div>
  );
}

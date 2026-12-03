"use client";

import { useEffect } from "react";

// Cahaya yang mengikuti kursor dan kartu miring 3D (hanya untuk mouse)
export default function Effects() {
  useEffect(() => {
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mouse.matches || calm.matches) return;

    const glow = document.getElementById("cursor-glow");
    let card: HTMLElement | null = null;

    const reset = () => {
      if (card) card.style.transform = "";
      card = null;
    };

    const move = (e: PointerEvent) => {
      if (glow) {
        glow.style.opacity = "1";
        glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
      const next = (e.target as Element).closest<HTMLElement>("[data-tilt]");
      if (next !== card) reset();
      if (!next) return;
      card = next;
      const box = card.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width - 0.5;
      const y = (e.clientY - box.top) / box.height - 0.5;
      const max = Number(card.dataset.tilt) || 6;
      card.style.transform = `perspective(900px) rotateX(${-y * max}deg) rotateY(${x * max}deg)`;
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      reset();
    };
  }, []);

  return (
    <div aria-hidden="true" className="no-print">
      <div className="scroll-progress" />
      <div id="cursor-glow" />
    </div>
  );
}

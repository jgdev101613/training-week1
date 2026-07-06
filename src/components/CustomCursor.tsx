import { useEffect, useRef, useState } from "react";
import "./CustomCursor.css";

/**
 * A glowing circular cursor that follows the mouse with a slight lag,
 * plus a tight dot that tracks exactly. Grows on hover over clickable elements.
 * Automatically disables itself on touch devices and when the user
 * prefers reduced motion.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isTouch) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    let mouseX = 0;
    let mouseY = 0;
    let glowX = 0;
    let glowY = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement;
      const clickable = target.closest(
        "a, button, input, textarea, [role='button']",
      );
      setIsPointer(Boolean(clickable));
    };

    let rafId: number;
    const animateGlow = () => {
      // ease the glow toward the real cursor position for a soft trailing feel
      glowX += (mouseX - glowX) * 0.15;
      glowY += (mouseY - glowY) * 0.15;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
      }
      rafId = requestAnimationFrame(animateGlow);
    };

    window.addEventListener("mousemove", onMove);
    rafId = requestAnimationFrame(animateGlow);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={glowRef} className="cursor-glow">
        <div
          className={`cursor-glow-inner ${isPointer ? "cursor-glow-inner--pointer" : ""}`}
        />
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
}

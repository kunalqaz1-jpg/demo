"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");

    const syncEnabled = () => {
      setEnabled(mediaQuery.matches);
    };

    syncEnabled();
    mediaQuery.addEventListener("change", syncEnabled);

    return () => {
      mediaQuery.removeEventListener("change", syncEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const handleMove = (event: PointerEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
      setVisible(true);
    };

    const handleLeave = () => {
      setVisible(false);
    };

    const handleOver = (event: MouseEvent) => {
      const target = event.target as Element | null;
      setActive(
        Boolean(
          target?.closest(
            "a, button, input, textarea, select, [data-cursor='interactive']"
          )
        )
      );
    };

    const handlePointerDown = () => {
      setPressed(true);
    };

    const handlePointerUp = () => {
      setPressed(false);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("mouseleave", handleLeave);
    window.addEventListener("mouseover", handleOver);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("mouseover", handleOver);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden rounded-full border border-white/16 bg-white/[0.03] backdrop-blur-sm lg:block"
        animate={{
          x: position.x - (active ? 34 : 24),
          y: position.y - (active ? 34 : 24),
          width: active ? 68 : 48,
          height: active ? 68 : 48,
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.9 : 1
        }}
        transition={{
          type: "spring",
          stiffness: 320,
          damping: 30,
          mass: 0.4
        }}
        style={{
          boxShadow: active
            ? "0 0 36px rgba(92, 182, 255, 0.26)"
            : "0 0 24px rgba(92, 182, 255, 0.14)"
        }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[91] hidden rounded-full bg-[var(--color-accent)] lg:block"
        animate={{
          x: position.x - 4,
          y: position.y - 4,
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.75 : 1
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 32,
          mass: 0.3
        }}
        style={{
          width: 8,
          height: 8,
          boxShadow: "0 0 18px rgba(92, 182, 255, 0.7)"
        }}
      />
    </>
  );
}

"use client";

import { MouseEvent, ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  magneticStrength?: number;
  onClick?: () => void;
};

export function MagneticButton({
  children,
  className,
  href,
  target,
  rel,
  type = "button",
  magneticStrength = 0.32,
  onClick
}: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.35 });

  const handleMove = (
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>
  ) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - (bounds.left + bounds.width / 2);
    const offsetY = event.clientY - (bounds.top + bounds.height / 2);

    x.set(offsetX * magneticStrength);
    y.set(offsetY * magneticStrength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sharedClassName = cn(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-white/12 px-6 py-3 text-xs font-medium uppercase tracking-[0.32em] text-white transition-colors duration-300",
    "before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(circle_at_top,rgba(92,182,255,0.28),transparent_55%)] before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100",
    "after:absolute after:inset-[1px] after:-z-10 after:rounded-full after:bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.02))]",
    className
  );

  if (href) {
    return (
      <motion.a
        className={sharedClassName}
        data-cursor="interactive"
        href={href}
        onMouseLeave={handleLeave}
        onMouseMove={handleMove}
        rel={rel}
        style={{ x: springX, y: springY }}
        target={target}
        whileTap={{ scale: 0.97 }}
      >
        <span className="relative z-10">{children}</span>
      </motion.a>
    );
  }

  return (
    <motion.button
      className={sharedClassName}
      data-cursor="interactive"
      onClick={onClick}
      onMouseLeave={handleLeave}
      onMouseMove={handleMove}
      style={{ x: springX, y: springY }}
      type={type}
      whileTap={{ scale: 0.97 }}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}

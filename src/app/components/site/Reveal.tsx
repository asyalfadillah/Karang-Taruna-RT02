import { motion, useReducedMotion } from "motion/react";
import React from "react";

// Muncul dengan naik halus saat di-scroll. Dimatikan kalau pengguna memilih "kurangi gerakan".
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay: Math.min(delay, 0.4), ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  title,
  desc,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  align?: "center" | "left";
}) {
  return (
    <div className="mb-10 md:mb-14 grid gap-4 md:grid-cols-12 md:items-start">
      <h2 className="md:col-span-7 text-[2rem] md:text-5xl leading-[1.06] tracking-[-0.03em] text-[#101923]" style={{ fontWeight: 700 }}>
        {title}
      </h2>
      {desc && <p className="md:col-span-5 md:justify-self-end md:pt-3 max-w-md text-[#4A5560] leading-relaxed">{desc}</p>}
    </div>
  );
}

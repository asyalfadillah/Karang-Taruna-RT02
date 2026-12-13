import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Reveal } from "./Reveal";
import { Countdown } from "./Countdown";
import { useLang } from "../../i18n/i18n";

// Jayakarta didirikan 22 Juni 1527 -> HUT ke-500 jatuh pada 22 Juni 2027.
const JAKARTA_500_DATE = "2027-06-22";

export function JakartaAnniversary() {
  const { td } = useLang();
  const j = (td as any).jakarta;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Judul bergeser pelan ke kiri saat di-scroll.
  const x = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 80, reduce ? 0 : -80]);

  return (
    <section ref={ref} className="bg-white px-3 md:px-6 py-3 md:py-6">
      <div className="max-w-[88rem] mx-auto rounded-[2rem] md:rounded-[3rem] bg-[#1C3A54] py-16 md:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 md:px-12 grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <motion.h2
              style={{ x }}
              className="text-white text-5xl sm:text-6xl md:text-8xl leading-[0.98] tracking-[-0.04em]"
            >
              <span style={{ fontWeight: 700 }}>{j.title}</span>
            </motion.h2>
            <Reveal>
              <p className="mt-5 text-white/75 max-w-md leading-relaxed">{j.desc}</p>
            </Reveal>
          </div>
          <Reveal className="md:col-span-5">
            <Countdown date={JAKARTA_500_DATE} large />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

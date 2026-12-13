import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { HERO_SLIDES } from "../../data/store";
import { useLang } from "../../i18n/i18n";
import { scrollToTarget } from "./smoothScroll";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const ref = useRef<HTMLElement>(null);

  // Parallax: foto turun lebih lambat dari scroll, teks naik dan memudar.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-25%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  useEffect(() => {
    const timer = setInterval(() => setIdx((i) => (i + 1) % HERO_SLIDES.length), 5500);
    return () => clearInterval(timer);
  }, []);

  const words = `${t("hero.titlePrefix")} ${t("hero.titleHighlight")}`.split(" ");

  return (
    <section
      ref={ref}
      id="beranda"
      className="relative min-h-[88svh] md:min-h-screen flex items-end md:items-center overflow-hidden rounded-b-[2rem] md:rounded-b-[3.5rem] bg-[#101923]"
    >
      <motion.div className="absolute inset-0" style={{ y: imgY, scale: imgScale }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={idx}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: "easeOut" }}
          >
            <img
              src={HERO_SLIDES[idx].image}
              srcSet={`${HERO_SLIDES[idx].image.replace("w=1200", "w=640")} 640w, ${HERO_SLIDES[idx].image} 1200w`}
              sizes="100vw"
              alt={HERO_SLIDES[idx].title}
              width={1200}
              height={800}
              className="size-full object-cover"
              fetchPriority={idx === 0 ? "high" : "auto"}
              decoding="async"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/5" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/40 to-transparent" />

      <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pb-20 pt-28 md:py-28 w-full">
        <div className="max-w-3xl">
          <h1 className="text-white text-[2.6rem] sm:text-6xl md:text-7xl leading-[1.04] tracking-[-0.035em]" style={{ fontWeight: 700 }}>
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.08em] mr-[0.25em]">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.09, ease }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="mt-5 md:mt-6 text-white/80 text-base md:text-lg max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease }}
          >
            {t("hero.desc")}
          </motion.p>
          <motion.div
            className="mt-7 md:mt-9"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease }}
          >
            <button
              onClick={() => scrollToTarget("#dokumentasi")}
              className="group inline-flex items-center gap-2.5 rounded-full bg-white text-[#1C3A54] pl-6 pr-5 py-3.5 hover:bg-[#F2F4F6] hover:scale-[1.03] active:scale-95 transition"
              style={{ fontWeight: 600 }}
            >
              {t("hero.cta")}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </motion.div>

      <div className="absolute bottom-7 right-6 md:right-10 z-10 flex items-center gap-2 text-white/70 text-sm">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className="transition-colors"
            style={{ color: i === idx ? "#d9bd7a" : undefined, fontWeight: i === idx ? 700 : 400 }}
            aria-label={`Slide 0${i + 1}`}
          >
            0{i + 1}
          </button>
        ))}
      </div>
    </section>
  );
}

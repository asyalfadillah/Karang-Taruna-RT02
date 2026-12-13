import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { HERO_SLIDES } from "../../data/store";
import { useLang } from "../../i18n/i18n";

export function Hero() {
  const { t } = useLang();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % HERO_SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);

  const scrollTo = (hash: string) => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="beranda" className="relative min-h-[88svh] md:min-h-screen flex items-end md:items-center overflow-hidden">
      {/* slider */}
      <AnimatePresence initial={false}>
        <motion.div
          key={idx}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        >
          <img src={HERO_SLIDES[idx].image} srcSet={`${HERO_SLIDES[idx].image.replace("w=1200","w=640")} 640w, ${HERO_SLIDES[idx].image} 1200w`} sizes="100vw" alt={HERO_SLIDES[idx].title} width={1200} height={800} className="size-full object-cover" fetchPriority={idx === 0 ? "high" : "auto"} decoding="async" />
        </motion.div>
      </AnimatePresence>
      {/* Overlay lebih gelap di bawah (tempat teks), lebih terang di atas — bukan gradient penuh warna */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/5" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/40 to-transparent" />

      {/* content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pb-16 pt-24 md:py-28 w-full">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
          <h1 className="text-white text-[2.6rem] sm:text-6xl md:text-7xl leading-[1.02] tracking-[-0.035em]" style={{ fontWeight: 700 }}>
            {t("hero.titlePrefix")} {t("hero.titleHighlight")}
          </h1>
          <p className="mt-5 md:mt-6 text-white/80 text-base md:text-lg max-w-xl leading-relaxed">
            {t("hero.desc")}
          </p>

          <div className="mt-7 md:mt-9">
            <button
              onClick={() => scrollTo("#dokumentasi")}
              className="inline-flex items-center gap-2.5 rounded-full bg-white text-[#1C3A54] pl-6 pr-5 py-3.5 hover:bg-[#F2F4F6] transition-colors"
              style={{ fontWeight: 600 }}
            >
              {t("hero.cta")}
              <ArrowRight className="size-4" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* slide indicator — angka, bukan dots generik */}
      <div className="absolute bottom-6 right-6 md:right-10 z-10 flex items-center gap-2 text-white/70 text-sm">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className="transition-colors"
            style={{ color: i === idx ? "#A8802F" : undefined, fontWeight: i === idx ? 700 : 400 }}
            aria-label={`Slide 0${i + 1}`}
          >
            0{i + 1}
          </button>
        ))}
      </div>
    </section>
  );
}

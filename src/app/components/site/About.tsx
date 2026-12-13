import { Reveal } from "./Reveal";
import { useLang } from "../../i18n/i18n";

export function About() {
  const { t } = useLang();

  const FEATURES = [
    { title: t("about.f1t"), desc: t("about.f1d") },
    { title: t("about.f2t"), desc: t("about.f2d") },
    { title: t("about.f3t"), desc: t("about.f3d") },
    { title: t("about.f4t"), desc: t("about.f4d") },
  ];

  return (
    <section id="tentang" className="py-16 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid gap-10 md:grid-cols-12 md:gap-12">
        <Reveal className="md:col-span-5">
          <h2 className="text-[2rem] md:text-5xl leading-[1.06] tracking-[-0.03em] text-[#101923]" style={{ fontWeight: 700 }}>
            {t("about.title")}
          </h2>
          <p className="mt-5 text-[#4A5560] leading-relaxed max-w-md">{t("about.desc")}</p>
        </Reveal>
        <Reveal className="md:col-span-7">
          <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
            {FEATURES.map((f) => (
              <div key={f.title}>
                <dt className="text-[#1C3A54] text-lg" style={{ fontWeight: 650 }}>{f.title}</dt>
                <dd className="mt-1.5 text-[#4A5560] leading-relaxed">{f.desc}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

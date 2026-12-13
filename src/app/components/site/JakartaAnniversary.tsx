import { Reveal } from "./Reveal";
import { Countdown } from "./Countdown";
import { useLang } from "../../i18n/i18n";

// Jayakarta didirikan 22 Juni 1527 -> HUT ke-500 jatuh pada 22 Juni 2027.
const JAKARTA_500_DATE = "2027-06-22";

export function JakartaAnniversary() {
  const { td } = useLang();
  const j = (td as any).jakarta;
  return (
    <section className="py-16 md:py-24 bg-[#1C3A54]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid gap-10 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-7">
          <h2 className="text-white text-5xl sm:text-6xl md:text-8xl leading-[0.98] tracking-[-0.04em]" style={{ fontWeight: 700 }}>
            {j.title}
          </h2>
          <p className="mt-5 text-white/75 max-w-md leading-relaxed">{j.desc}</p>
        </Reveal>
        <Reveal className="md:col-span-5">
          <Countdown date={JAKARTA_500_DATE} large />
        </Reveal>
      </div>
    </section>
  );
}

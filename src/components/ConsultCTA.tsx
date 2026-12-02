import { Building2, ArrowRight, Clock3 } from "lucide-react";

interface ConsultCTAProps {
  onConsult: () => void;
}

export default function ConsultCTA({ onConsult }: ConsultCTAProps) {
  return (
    <section id="consult" aria-label="Бесплатная консультация" className="relative mt-10 overflow-hidden bg-ink-900 scroll-mt-24">
      {/* Skyline background */}
      <img
        src="/images/cta-skyline.jpg"
        alt="Панорама ночного Санкт-Петербурга"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-[30%_center] sm:object-center opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-900/95 via-ink-900/55 to-ink-900/5" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent" />

      <div className="relative mx-auto flex max-w-[1440px] flex-col items-start gap-6 px-4 py-12 sm:px-6 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-start gap-4 sm:items-center sm:gap-5">
          <span className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-600/15 text-brand-300 backdrop-blur sm:flex">
            <Building2 size={40} strokeWidth={1.6} />
          </span>
          <div>
            <h2 className="max-w-[560px] text-[22px] font-black leading-[1.15] tracking-tight text-white sm:text-[30px]">
              Бесплатная консультация по подбору недвижимости
            </h2>
            <p className="mt-2 flex max-w-[480px] items-start gap-2 text-[12.5px] leading-snug text-white/75 sm:text-[13.5px]">
              <Clock3 size={16} className="mt-0.5 shrink-0 text-brand-300" />
              Оставьте заявку, и мы свяжемся с вами в течение 15 минут
            </p>
          </div>
        </div>

        <button
          onClick={onConsult}
          className="group inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-white px-8 text-[15px] font-extrabold text-ink-900 shadow-xl transition hover:bg-brand-50 active:scale-[.98] sm:w-auto sm:rounded-full"
        >
          Получить консультацию
          <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    </section>
  );
}

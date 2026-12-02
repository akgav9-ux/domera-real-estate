import { MapPin, ArrowRight, Play, ShieldCheck } from "lucide-react";

interface HeroProps {
  onFind: () => void;
  onWatchVideo: () => void;
}

export default function Hero({ onFind, onWatchVideo }: HeroProps) {
  return (
    <section id="top" className="relative overflow-hidden bg-ink-900">
      {/* Background */}
      <img
        src="/images/hero-bridge.jpg"
        alt="Разведённый Дворцовый мост в Санкт-Петербурге на рассвете — Санкт-Петербург и Ленинградская область"
        className="absolute inset-0 h-full w-full object-cover object-[68%_center] sm:object-[62%_center] lg:object-right"
      />
      {/* Readability gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink-900/95 via-ink-900/55 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-transparent to-ink-900/30" />
      {/* subtle river glow */}
      <div className="animate-shimmer pointer-events-none absolute bottom-16 right-0 h-40 w-2/3 bg-gradient-to-t from-amber-400/10 to-transparent blur-2xl" />

      <div className="relative mx-auto flex min-h-[560px] max-w-[1440px] flex-col justify-center px-4 pb-28 pt-24 sm:px-6 sm:min-h-[620px] lg:px-8 lg:min-h-[680px] lg:pb-36 lg:pt-28">
        <div className="max-w-[640px]">
          {/* Location badge */}
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 py-1.5 pl-2 pr-4 backdrop-blur-md">
            <MapPin size={15} className="text-brand-300" />
            <span className="text-[11px] font-semibold tracking-wide text-white/95 sm:text-[12px]">
              Санкт-Петербург и Ленинградская область
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-up delay-100 mt-5 text-[38px] font-black leading-[1.04] tracking-tight text-white drop-shadow-lg sm:text-6xl lg:text-[68px]">
            Находим место,
            <br />
            которое станет
            <br />
            <span className="bg-gradient-to-r from-[#c4b0ff] via-[#9a6ff5] to-[#6d3df5] bg-clip-text text-transparent">
              вашим домом
            </span>
          </h1>

          {/* Subtext */}
          <p className="animate-fade-up delay-200 mt-4 max-w-[420px] text-[14px] leading-snug text-white/90 sm:text-[17px]">
            Покупка, продажа и аренда недвижимости
            с профессиональным сопровождением
          </p>

          {/* CTAs */}
          <div className="animate-fade-up delay-300 mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <button
              onClick={onFind}
              className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-b from-brand-500 to-brand-700 px-7 text-[15px] font-bold text-white shadow-xl shadow-brand-700/40 ring-1 ring-white/20 transition hover:brightness-110 active:scale-[.98] sm:h-12 sm:rounded-full sm:text-[14px]"
            >
              Найти недвижимость
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button
              onClick={onWatchVideo}
              className="group inline-flex h-12 items-center gap-3 text-[14px] font-semibold text-white/90 transition hover:text-white"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/10 backdrop-blur-md transition group-hover:scale-105 group-hover:border-white/70">
                <Play size={17} fill="currentColor" className="ml-0.5" />
              </span>
              Смотреть видео
            </button>
          </div>
        </div>

        {/* Shield badge — bottom-right, desktop */}
        <div className="absolute bottom-24 right-4 hidden items-center gap-3 rounded-2xl border border-white/15 bg-black/45 p-3 pr-5 backdrop-blur-xl md:flex lg:right-16 lg:bottom-32 animate-fade-up delay-300">
          <span className="animate-shield-pulse flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-400">
            <ShieldCheck size={26} strokeWidth={2.2} />
          </span>
          <span className="leading-tight">
            <span className="block text-[13.5px] font-bold text-white">Безопасные сделки</span>
            <span className="block text-[11.5px] text-white/70">и полное сопровождение</span>
          </span>
        </div>
      </div>
    </section>
  );
}

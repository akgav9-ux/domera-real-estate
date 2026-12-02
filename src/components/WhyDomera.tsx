import { useState } from "react";
import { Crown, HeartHandshake, ShieldCheck, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Category } from "../data/listings";

interface WhyDomeraProps {
  onShowCategory: (category: Category) => void;
  onDetails: () => void;
}

const REASONS = [
  { icon: Crown, title: "Опыт и репутация", text: "Более 10 лет успешной работы на рынке недвижимости" },
  { icon: HeartHandshake, title: "Индивидуальный подход", text: "Учитываем ваши пожелания" },
  { icon: ShieldCheck, title: "Надёжность", text: "Проверенные объекты и безопасные сделки" },
];

const SLIDES: { img: string; title: string; cta: string; category: Category }[] = [
  { img: "/images/banner-house.jpg", title: "Загородные дома от 7,9 млн ₽", cta: "Смотреть предложения", category: "country" },
  { img: "/images/card-novostroiki.jpg", title: "Новостройки от 6,4 млн ₽", cta: "Смотреть новостройки", category: "new" },
  { img: "/images/card-zagorodnaya.jpg", title: "Дома и коттеджи у КАД-11", cta: "Смотреть дома", category: "country" },
];

export default function WhyDomera({ onShowCategory, onDetails }: WhyDomeraProps) {
  const [slide, setSlide] = useState(0);
  const current = SLIDES[slide];

  return (
    <section id="about" className="mx-auto max-w-[1440px] scroll-mt-24 px-4 pt-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left: text */}
        <div className="flex flex-col justify-center lg:col-span-4">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand-600">Почему выбирают DOMERA?</p>
          <h2 className="mt-2 text-[26px] font-black leading-[1.12] tracking-tight text-ink-900 sm:text-[31px]">
            Профессиональный подход и забота о клиентах
          </h2>
          <p className="mt-3 max-w-[380px] text-[13.5px] leading-relaxed text-slate-500">
            Мы помогаем найти идеальный вариант и сопровождаем сделку на всех этапах — от первой консультации до получения ключей.
          </p>
          <button
            onClick={onDetails}
            className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-b from-brand-500 to-brand-700 px-6 py-3 text-[13px] font-bold text-white shadow-lg shadow-brand-600/30 transition hover:brightness-110 active:scale-[.98]"
          >
            Узнать больше
            <ArrowRight size={16} />
          </button>
        </div>

        {/* Middle: reasons with dotted rail */}
        <div className="relative flex flex-col justify-center gap-5 lg:col-span-3">
          <span aria-hidden="true" className="dot-line absolute bottom-4 left-[13px] top-4 w-[2px]" />
          {REASONS.map((r) => (
            <div key={r.title} className="relative flex items-start gap-4 pl-0.5">
              <span className="relative z-10 flex h-[27px] w-[27px] shrink-0 items-center justify-center rounded-full border-2 border-brand-200 bg-[#eef0f4]">
                <span className="h-2 w-2 rounded-full bg-brand-500" />
              </span>
              <div className="flex items-start gap-3">
                <r.icon size={30} strokeWidth={1.6} className="mt-0.5 shrink-0 text-brand-600" />
                <span>
                  <span className="block text-[14px] font-extrabold leading-snug text-ink-900">{r.title}</span>
                  <span className="mt-0.5 block text-[11.5px] leading-snug text-slate-500">{r.text}</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Right: property banner carousel */}
        <div className="lg:col-span-5">
          <div className="group relative h-56 overflow-hidden rounded-[20px] shadow-lg ring-1 ring-black/10 sm:h-64 lg:h-full lg:min-h-[228px]">
            <img
              key={current.img}
              src={current.img}
              alt={current.title}
              className="absolute inset-0 h-full w-full object-cover object-center animate-fade-up"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink-900/85 via-ink-900/35 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-5">
              <p className="max-w-[240px] text-[19px] font-black leading-[1.15] text-white sm:text-[22px]">
                {current.title}
              </p>
              <button
                onClick={() => onShowCategory(current.category)}
                className="mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[12px] font-bold text-ink-900 shadow transition hover:bg-brand-50 active:scale-[.98]"
              >
                {current.cta}
                <ArrowRight size={15} />
              </button>
            </div>
            {/* Arrows */}
            <div className="absolute bottom-4 right-4 flex gap-2">
              {([ChevronLeft, ChevronRight] as const).map((Icon, i) => (
                <button
                  key={i}
                  onClick={() => setSlide((s) => (s + (i === 0 ? SLIDES.length - 1 : 1)) % SLIDES.length)}
                  aria-label={i === 0 ? "Предыдущий слайд" : "Следующий слайд"}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink-900 shadow-md transition hover:bg-brand-50 active:scale-95"
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
            {/* Dots */}
            <div className="absolute right-4 top-4 flex gap-1.5">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  aria-label={`Слайд ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === slide ? "w-5 bg-white" : "w-1.5 bg-white/50"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

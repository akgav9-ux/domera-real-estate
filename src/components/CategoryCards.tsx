import { Building2, Home, Building, ArrowRight } from "lucide-react";
import type { Category } from "../data/listings";

interface CategoryCardsProps {
  onSelect: (category: Category) => void;
}

const CARDS: { id: Category; title: string; subtitle: string; img: string; icon: typeof Building2; alt: string }[] = [
  { id: "new", title: "Новостройки", subtitle: "Квартиры от застройщиков с выгодными условиями", img: "/images/card-novostroiki.jpg", icon: Building2, alt: "Современные новостройки в Санкт-Петербурге" },
  { id: "country", title: "Загородная недвижимость", subtitle: "Дома, коттеджи и участки", img: "/images/card-zagorodnaya.jpg", icon: Home, alt: "Загородный дом с участком и соснами" },
  { id: "secondary", title: "Вторичная недвижимость", subtitle: "Квартиры и комнаты", img: "/images/card-vtorichka.jpg", icon: Building, alt: "Многоквартирный дом вторичного рынка" },
];

export default function CategoryCards({ onSelect }: CategoryCardsProps) {
  return (
    <section className="mx-auto max-w-[1440px] px-4 pt-7 sm:px-6 lg:px-8" aria-label="Категории недвижимости">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((card) => (
          <button
            key={card.id}
            onClick={() => onSelect(card.id)}
            className="group overflow-hidden rounded-[20px] bg-white text-left shadow-md shadow-slate-900/5 ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl focus-visible:-translate-y-1"
          >
            <span className="block h-36 overflow-hidden sm:h-40">
              <img
                src={card.img}
                alt={card.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </span>
            <span className="relative flex items-center gap-4 px-5 pb-5 pt-1">
              <span className="-mt-9 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-lg shadow-brand-600/40 ring-4 ring-white transition group-hover:scale-105">
                <card.icon size={26} strokeWidth={2} />
              </span>
              <span className="min-w-0 flex-1 pt-1">
                <span className="block text-[15.5px] font-extrabold leading-tight tracking-tight text-ink-900">{card.title}</span>
                <span className="mt-1 block text-[11.5px] leading-snug text-slate-500">{card.subtitle}</span>
              </span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-200 text-brand-600 transition group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white">
                <ArrowRight size={17} />
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

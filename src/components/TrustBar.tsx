import { ShieldCheck, Scale, Headset, Star } from "lucide-react";

const ITEMS = [
  { icon: ShieldCheck, title: "Гарантия", sub: "безопасности" },
  { icon: Scale, title: "Честные цены", sub: "и прозрачные условия" },
  { icon: Headset, title: "Личный менеджер", sub: "на всех этапах" },
  { icon: Star, title: "Более 10 лет", sub: "на рынке недвижимости" },
];

export default function TrustBar() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
      <div className="mt-5 grid grid-cols-2 gap-y-4 rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-4 backdrop-blur md:grid-cols-4 md:divide-x md:divide-slate-200 md:gap-y-0 md:py-5">
        {ITEMS.map((item) => (
          <div key={item.title} className="flex items-center gap-3 md:justify-center md:px-4">
            <item.icon size={27} strokeWidth={1.8} className="shrink-0 text-ink-800" />
            <span className="leading-tight">
              <span className="block text-[12.5px] font-bold text-ink-900">{item.title}</span>
              <span className="block text-[10.5px] font-medium text-slate-500">{item.sub}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

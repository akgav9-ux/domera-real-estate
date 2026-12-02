import { Star, BadgeCheck } from "lucide-react";

const REVIEWS = [
  { name: "Мария Ковалёва", deal: "Новостройка · Девяткино", text: "Нашли квартиру мечты за две недели. Менеджер проверил документы, съездили на просмотры, сделку закрыли без нервов." },
  { name: "Дмитрий Орлов", deal: "Загородный дом · Репино", text: "Помогли продать дом за месяц по высокой цене. Профессиональная оценка, грамотные переговоры — рекомендадую." },
  { name: "Алина Сафарова", deal: "Аренда · Центральный район", text: "Срочно нужен был вариант у метро — нашли за три дня. Договор, залог, акт приёма — всё оформили сами." },
  { name: "Сергей Литвиненко", deal: "Вторичное жильё · Московский р-н", text: "Сопровождали покупку от подбора до ключей. Юрист проверил чистоту сделки, ни одной проблемы не возникло." },
  { name: "Елена Жукова", deal: "Новостройка · Приморский район", text: "Взял ипотеку через DOMERA — одобрили в двух банках, выбрали лучшую ставку. Экономия около 900 тысяч за срок." },
  { name: "Артём Громов", deal: "Комната в коммуналке · Купчино", text: "Честно сказали, какой объект брать, а какой обходить. Цена прозрачная, комиссия фиксированная." },
];

export default function ReviewsStrip() {
  const doubled = [...REVIEWS, ...REVIEWS];
  return (
    <section id="reviews" className="scroll-mt-24 overflow-hidden pt-9" aria-label="Отзывы клиентов">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand-600">Отзывы</p>
          <h2 className="mt-1 text-[19px] font-black tracking-tight text-ink-900">Клиенты о работе с нами</h2>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-[12px] font-bold text-ink-900 shadow-sm">
          <span className="flex items-center gap-1 text-amber-500">
            {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={13} fill="currentColor" />)}
          </span>
          4,9 · 812 отзывов на Яндекс Картах
        </div>
      </div>

      <div className="marquee-mask marquee-paused mt-4">
        <div className="animate-marquee flex w-max gap-4 px-4 py-1">
          {doubled.map((r, i) => (
            <figure key={i} className="w-[300px] shrink-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:w-[340px]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: 5 }).map((_, j) => <Star key={j} size={12} fill="currentColor" />)}
                </div>
                <BadgeCheck size={16} className="text-brand-500" aria-label="Проверенный отзыв" />
              </div>
              <blockquote className="mt-2.5 min-h-[60px] text-[11.5px] leading-snug text-slate-600">«{r.text}»</blockquote>
              <figcaption className="mt-2 border-t border-slate-100 pt-2">
                <span className="block text-[12px] font-extrabold text-ink-900">{r.name}</span>
                <span className="block text-[10.5px] text-slate-400">{r.deal}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

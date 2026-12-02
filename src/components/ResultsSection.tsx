import { BedDouble, Ruler, Layers, Heart, X, SearchX, TrainFront, MapPin } from "lucide-react";
import { formatPrice, type Listing } from "../data/listings";

interface ResultsSectionProps {
  results: Listing[];
  favorites: number[];
  onToggleFavorite: (id: number) => void;
  onOpen: (listing: Listing) => void;
  onClose: () => void;
}

export default function ResultsSection({ results, favorites, onToggleFavorite, onOpen, onClose }: ResultsSectionProps) {
  return (
    <section className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 mt-6" aria-live="polite">
      <div className="rounded-[22px] border border-brand-100 bg-white p-4 shadow-xl shadow-brand-600/5 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-brand-600">Результаты поиска</p>
            <h2 className="text-lg font-extrabold text-ink-900">
              {results.length > 0 ? `Найдено объектов: ${results.length}` : "Ничего не найдено"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-ink-900"
            aria-label="Скрыть результаты поиска"
          >
            <X size={18} />
          </button>
        </div>

        {results.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-10 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-500">
              <SearchX size={30} />
            </span>
            <p className="max-w-md text-sm text-slate-500">
              По заданным фильтрам объектов не нашлось. Измените параметры или оставьте заявку — подберём вручную.
            </p>
            <button onClick={onClose} className="mt-1 rounded-full bg-brand-600 px-5 py-2.5 text-[13px] font-bold text-white hover:bg-brand-700">
              Изменить фильтры
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {results.map((l) => {
              const fav = favorites.includes(l.id);
              return (
                <article key={l.id} className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                  <div className="relative h-40 overflow-hidden">
                    <img src={l.image} alt={l.title} loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute left-3 top-3 rounded-full bg-ink-900/80 px-3 py-1 text-[10.5px] font-bold uppercase tracking-wide text-white backdrop-blur">
                      {l.badge}
                    </span>
                    <button
                      onClick={() => onToggleFavorite(l.id)}
                      aria-pressed={fav}
                      aria-label={fav ? "Убрать из избранного" : "В избранное"}
                      className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition ${
                        fav ? "bg-brand-600 text-white" : "bg-black/45 text-white hover:bg-black/60"
                      }`}
                    >
                      <Heart size={17} fill={fav ? "currentColor" : "none"} />
                    </button>
                  </div>
                  <div className="p-3.5">
                    <p className="text-[17px] font-extrabold tracking-tight text-ink-900">{formatPrice(l.price, l.deal)}</p>
                    <h3 className="mt-0.5 line-clamp-2 min-h-[38px] text-[12.5px] font-semibold leading-snug text-slate-700">{l.title}</h3>
                    <p className="mt-1.5 flex items-center gap-1 text-[11px] text-slate-400"><MapPin size={11} />{l.district}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-400"><TrainFront size={11} />{l.metro}</p>
                    <div className="mt-2 flex items-center gap-3 border-t border-slate-100 pt-2 text-[11.5px] font-medium text-slate-500">
                      <span className="flex items-center gap-1"><BedDouble size={13} />{l.rooms}</span>
                      <span className="flex items-center gap-1"><Ruler size={13} />{l.area} м²</span>
                      <span className="flex items-center gap-1"><Layers size={13} />{l.floor}</span>
                    </div>
                    <button
                      onClick={() => onOpen(l)}
                      className="mt-2.5 w-full rounded-xl border border-brand-200 bg-brand-50 py-2 text-[12.5px] font-bold text-brand-700 transition hover:bg-brand-100"
                    >
                      Подробнее
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

import { Home, KeyRound, Tag, Building2, Building, MapPin, Search, ChevronDown } from "lucide-react";
import { CATEGORIES, DISTRICTS, PRICE_OPTIONS, type Category } from "../data/listings";

export type SearchTab = "buy" | "sell" | "rent" | "lease";

export interface SearchState {
  tab: SearchTab;
  type: Category | "any";
  district: string;
  priceIdx: number;
}

export const dealOf = (tab: SearchTab): "buy" | "rent" =>
  tab === "buy" || tab === "sell" ? "buy" : "rent";

interface SearchPanelProps {
  value: SearchState;
  onChange: (next: SearchState) => void;
  onSearch: () => void;
}

const TABS: { id: SearchTab; label: string; icon: typeof Home }[] = [
  { id: "buy", label: "Купить", icon: Home },
  { id: "rent", label: "Снять", icon: KeyRound },
  { id: "sell", label: "Продать", icon: Tag },
  { id: "lease", label: "Арендовать", icon: Building2 },
];

export default function SearchPanel({ value, onChange, onSearch }: SearchPanelProps) {
  const deal = dealOf(value.tab);
  const priceOptions = PRICE_OPTIONS[deal];
  const safePriceIdx = Math.min(value.priceIdx, priceOptions.length - 1);

  const set = (patch: Partial<SearchState>) => onChange({ ...value, ...patch });

  const fieldShell =
    "group flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 transition focus-within:border-brand-400 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-100";
  const labelCls = "block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-slate-400";
  const selectCls =
    "w-full appearance-none bg-transparent text-[14px] font-semibold text-ink-900 outline-none cursor-pointer";

  return (
    <div className="relative z-20 -mt-16 sm:-mt-20 lg:-mt-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="rounded-[22px] bg-white shadow-2xl shadow-ink-900/15 ring-1 ring-black/5">
          {/* Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar border-b border-slate-100 p-2" role="tablist" aria-label="Тип сделки">
            {TABS.map((tab) => {
              const active = value.tab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => set({ tab: tab.id, priceIdx: 0 })}
                  className={`flex min-w-[96px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-2xl px-4 py-3 text-[13px] font-bold transition sm:min-w-0 sm:text-[13.5px] ${
                    active
                      ? "bg-brand-50 text-brand-700 ring-1 ring-brand-200"
                      : "text-slate-500 hover:bg-slate-50 hover:text-ink-900"
                  }`}
                >
                  <tab.icon size={17} strokeWidth={2.2} className={active ? "text-brand-600" : "text-slate-400"} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Fields */}
          <form
            className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-4 lg:grid-cols-[1.15fr_1fr_1fr_auto]"
            onSubmit={(e) => { e.preventDefault(); onSearch(); }}
          >
            {/* Type */}
            <label className={fieldShell}>
              <Building size={20} className="shrink-0 text-slate-400 transition group-focus-within:text-brand-600" />
              <span className="min-w-0 flex-1">
                <span className={labelCls}>Тип недвижимости</span>
                <span className="relative flex items-center">
                  <select className={selectCls} value={value.type} onChange={(e) => set({ type: e.target.value as SearchState["type"] })} aria-label="Тип недвижимости">
                    {CATEGORIES.map((c) => (<option key={c.value} value={c.value}>{c.label}</option>))}
                  </select>
                  <ChevronDown size={15} className="pointer-events-none absolute right-0 text-slate-400" />
                </span>
              </span>
            </label>

            {/* District */}
            <label className={fieldShell}>
              <MapPin size={20} className="shrink-0 text-slate-400 transition group-focus-within:text-brand-600" />
              <span className="min-w-0 flex-1">
                <span className={labelCls}>Район</span>
                <span className="relative flex items-center">
                  <select className={selectCls} value={value.district} onChange={(e) => set({ district: e.target.value })} aria-label="Район">
                    {DISTRICTS.map((d) => (<option key={d} value={d}>{d}</option>))}
                  </select>
                  <ChevronDown size={15} className="pointer-events-none absolute right-0 text-slate-400" />
                </span>
              </span>
            </label>

            {/* Price */}
            <label className={fieldShell}>
              <Tag size={20} className="shrink-0 text-slate-400 transition group-focus-within:text-brand-600" />
              <span className="min-w-0 flex-1">
                <span className={labelCls}>{deal === "buy" ? "Цена" : "Цена в месяц"}</span>
                <span className="relative flex items-center">
                  <select className={selectCls} value={safePriceIdx} onChange={(e) => set({ priceIdx: Number(e.target.value) })} aria-label="Цена">
                    {priceOptions.map((p, i) => (<option key={p.label} value={i}>{p.label}</option>))}
                  </select>
                  <ChevronDown size={15} className="pointer-events-none absolute right-0 text-slate-400" />
                </span>
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              className="flex h-[58px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-brand-500 to-brand-700 px-8 text-[15px] font-bold text-white shadow-lg shadow-brand-600/30 ring-1 ring-brand-800/30 transition hover:brightness-110 active:scale-[.98] sm:col-span-2 lg:col-span-1 lg:h-auto"
            >
              <Search size={19} strokeWidth={2.5} />
              Найти
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

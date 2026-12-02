import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Phone,
  Building2,
  Building,
  Home,
  KeyRound,
  Scale,
  Calculator,
  Landmark,
  Briefcase,
  Menu,
  X,
} from "lucide-react";

export type CatalogAction = "new" | "secondary" | "country" | "rent";
export type ServiceAction = string;

interface HeaderProps {
  onConsult: (prefill?: string) => void;
  onCatalog: (action: CatalogAction) => void;
  onService: (service: string) => void;
  onNavScroll: (id: string) => void;
}

const CATALOG_ITEMS: { icon: typeof Building2; label: string; action: CatalogAction }[] = [
  { icon: Building2, label: "Новостройки", action: "new" },
  { icon: Building, label: "Вторичная недвижимость", action: "secondary" },
  { icon: Home, label: "Загородная недвижимость", action: "country" },
  { icon: KeyRound, label: "Аренда квартир и домов", action: "rent" },
];

const SERVICE_ITEMS: { icon: typeof Scale; label: string }[] = [
  { icon: Scale, label: "Юридическое сопровождение сделки" },
  { icon: Calculator, label: "Оценка недвижимости" },
  { icon: Landmark, label: "Ипотека и рефинансирование" },
  { icon: Briefcase, label: "Управление арендой" },
];

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5 shrink-0 group" aria-label="DOMERA — наверх">
      <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true"
        className="transition-transform duration-300 group-hover:-translate-y-0.5">
        <path d="M6 25 L24 7 L42 25" stroke="url(#lg1)" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 22 V40 H21 V29 H27 V40 H36 V22" stroke="url(#lg1)" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="12.5" r="1.6" fill="#b79bf9" />
        <defs>
          <linearGradient id="lg1" x1="6" y1="7" x2="42" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#b79bf9" />
            <stop offset=".5" stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#6d3df5" />
          </linearGradient>
        </defs>
      </svg>
      {!compact && (
        <span className="leading-none">
          <span className="block text-[22px] font-black tracking-tight text-white">DOMERA</span>
          <span className="mt-1 block text-[10.5px] font-medium text-white/75">Агентство недвижимости</span>
        </span>
      )}
    </a>
  );
}

export default function Header({ onConsult, onCatalog, onService, onNavScroll }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<"catalog" | "services" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const navLink =
    "px-3 py-2 text-[13.5px] font-medium text-white/90 hover:text-white transition-colors rounded-lg hover:bg-white/10";

  const dropdownPanel =
    "absolute left-0 top-[calc(100%+14px)] w-[380px] rounded-2xl border border-white/10 bg-ink-800/95 backdrop-blur-xl shadow-2xl shadow-black/40 p-2 animate-modal-in z-50";

  return (
    <header
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-ink-900/92 backdrop-blur-xl shadow-lg shadow-black/30" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Основная навигация">
          <div className="relative">
            <button
              className={`${navLink} flex items-center gap-1`}
              aria-expanded={openMenu === "catalog"}
              onClick={() => setOpenMenu(openMenu === "catalog" ? null : "catalog")}
            >
              Каталог
              <ChevronDown size={14} className={`transition-transform duration-200 ${openMenu === "catalog" ? "rotate-180" : ""}`} />
            </button>
            {openMenu === "catalog" && (
              <div className={dropdownPanel} role="menu">
                {CATALOG_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    role="menuitem"
                    onClick={() => { setOpenMenu(null); onCatalog(item.action); }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-white/85 transition hover:bg-white/10 hover:text-white"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600/25 text-brand-300">
                      <item.icon size={18} />
                    </span>
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              className={`${navLink} flex items-center gap-1`}
              aria-expanded={openMenu === "services"}
              onClick={() => setOpenMenu(openMenu === "services" ? null : "services")}
            >
              Услуги
              <ChevronDown size={14} className={`transition-transform duration-200 ${openMenu === "services" ? "rotate-180" : ""}`} />
            </button>
            {openMenu === "services" && (
              <div className={dropdownPanel} role="menu">
                {SERVICE_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    role="menuitem"
                    onClick={() => { setOpenMenu(null); onService(item.label); }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-white/85 transition hover:bg-white/10 hover:text-white"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600/25 text-brand-300">
                      <item.icon size={18} />
                    </span>
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button className={navLink} onClick={() => onNavScroll("about")}>О компании</button>
          <button className={navLink} onClick={() => onNavScroll("reviews")}>Отзывы</button>
          <button className={navLink} onClick={() => onNavScroll("contacts")}>Контакты</button>
        </nav>

        {/* Phone + CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <a href="tel:+78121234567" className="group flex items-center gap-2 text-white">
            <Phone size={17} className="text-white/80 transition group-hover:text-white" />
            <span>
              <span className="block text-[14px] font-bold leading-tight tracking-tight group-hover:text-brand-200 transition-colors">+7 (812) 123-45-67</span>
              <span className="block text-[10px] text-white/60">Ежедневно с 9:00 до 21:00</span>
            </span>
          </a>
          <button
            onClick={() => onConsult()}
            className="rounded-full bg-gradient-to-b from-brand-500 to-brand-700 px-5 py-2.5 text-[13px] font-bold text-white shadow-lg shadow-brand-700/40 ring-1 ring-white/20 transition hover:brightness-110 active:scale-[.98]"
          >
            Оставить заявку
          </button>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <a href="tel:+78121234567" aria-label="Позвонить"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-white hover:bg-white/10">
            <Phone size={20} />
          </a>
          <button
            aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-xl text-white hover:bg-white/10"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-ink-900/97 backdrop-blur-xl">
          <div className="mx-auto max-w-[1440px] space-y-1 px-4 py-4 sm:px-6 animate-fade-up">
            <p className="px-2 pb-1 pt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-300">Каталог</p>
            <div className="grid grid-cols-2 gap-1.5">
              {CATALOG_ITEMS.map((item) => (
                <button key={item.label}
                  onClick={() => { setMobileOpen(false); onCatalog(item.action); }}
                  className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10">
                  <item.icon size={17} className="text-brand-300" /> {item.label}
                </button>
              ))}
            </div>
            <p className="px-2 pb-1 pt-3 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-300">Разделы</p>
            {[
              { label: "О компании", id: "about" },
              { label: "Отзывы", id: "reviews" },
              { label: "Контакты", id: "contacts" },
            ].map((l) => (
              <button key={l.id}
                onClick={() => { setMobileOpen(false); onNavScroll(l.id); }}
                className="block w-full rounded-xl px-3 py-2.5 text-left text-[14px] font-medium text-white/90 hover:bg-white/5">
                {l.label}
              </button>
            ))}
            <button
              onClick={() => { setMobileOpen(false); onConsult(); }}
              className="mt-2 w-full rounded-xl bg-gradient-to-b from-brand-500 to-brand-700 px-4 py-3.5 text-[14px] font-bold text-white shadow-lg shadow-brand-700/40"
            >
              Оставить заявку
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

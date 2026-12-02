import { Home, Map, Heart, User } from "lucide-react";

interface MobileBottomNavProps {
  favoritesCount: number;
  onHome: () => void;
  onCatalog: () => void;
  onFavorites: () => void;
  onProfile: () => void;
}

export default function MobileBottomNav({ favoritesCount, onHome, onCatalog, onFavorites, onProfile }: MobileBottomNavProps) {
  const item = "flex h-full flex-col items-center justify-center gap-0.5 text-slate-400 transition active:text-brand-700";
  const label = "text-[9.5px] font-semibold leading-none";

  return (
    <nav
      aria-label="Быстрая навигация"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      <div className="mx-auto grid h-16 max-w-md grid-cols-4">
        <button className={item} onClick={onHome} aria-label="Главная">
          <Home size={21} strokeWidth={2.1} className="text-brand-600" />
          <span className={`${label} text-brand-700`}>Главная</span>
        </button>
        <button className={item} onClick={onCatalog} aria-label="Каталог">
          <Map size={21} strokeWidth={2.1} />
          <span className={label}>Каталог</span>
        </button>
        <button className={item} onClick={onFavorites} aria-label={`Избранное, объектов: ${favoritesCount}`}>
          <span className="relative">
            <Heart size={21} strokeWidth={2.1} />
            {favoritesCount > 0 && (
              <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-600 px-1 text-[9px] font-black text-white">
                {favoritesCount}
              </span>
            )}
          </span>
          <span className={label}>Избранное</span>
        </button>
        <button className={item} onClick={onProfile} aria-label="Профиль">
          <User size={21} strokeWidth={2.1} />
          <span className={label}>Профиль</span>
        </button>
      </div>
    </nav>
  );
}

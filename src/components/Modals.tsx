import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  X, CheckCircle2, User, Phone, MessageSquare, ChevronDown, Play,
  Heart, TrainFront, MapPin, BedDouble, Ruler, Layers, Building, CheckCheck,
} from "lucide-react";
import { formatPrice, type Listing } from "../data/listings";

/* ---------- Shared shell ---------- */
function ModalShell({ title, onClose, children, wide = false }: {
  title?: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-0 sm:p-6" role="dialog" aria-modal="true" aria-label={title ?? "Диалог"}>
      <button aria-label="Закрыть" onClick={onClose} className="absolute inset-0 cursor-default bg-ink-900/70 backdrop-blur-sm" />
      <div className={`thin-scroll animate-modal-in relative w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl ${wide ? "max-w-2xl" : "max-w-lg"} max-h-[94dvh] sm:max-h-[88vh]`}>
        {title && (
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white/95 px-5 py-4 backdrop-blur">
            <p className="text-[15px] font-extrabold tracking-tight text-ink-900">{title}</p>
            <button onClick={onClose} aria-label="Закрыть окно" className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-ink-900">
              <X size={19} />
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

/* ---------- Phone mask ---------- */
const formatPhone = (raw: string) => {
  let d = raw.replace(/\D/g, "");
  if (d.startsWith("8")) d = "7" + d.slice(1);
  if (d && !d.startsWith("7")) d = "7" + d;
  d = d.slice(0, 11);
  const p = [d.slice(1, 4), d.slice(4, 7), d.slice(7, 9), d.slice(9, 11)];
  let out = "+7";
  if (p[0]) out += ` (${p[0]}`;
  if (p[0]?.length === 3) out += ")";
  if (p[1]) out += ` ${p[1]}`;
  if (p[2]) out += `-${p[2]}`;
  if (p[3]) out += `-${p[3]}`;
  return out;
};

/* ---------- Consult / lead form ---------- */
export function ConsultModal({ prefill, onClose, onSuccess }: {
  prefill: string;
  onClose: () => void;
  onSuccess: (msg: string) => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [deal, setDeal] = useState("Купить");
  const [comment, setComment] = useState(prefill);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [done, setDone] = useState(false);

  useEffect(() => { setComment(prefill); }, [prefill]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Укажите имя";
    if (phone.replace(/\D/g, "").length < 11) next.phone = "Введите телефон полностью";
    setErrors(next);
    if (Object.keys(next).length) return;
    setDone(true);
    onSuccess("Заявка отправлена. Мы перезвоним в течение 15 минут.");
  };

  const inputCls = (invalid: boolean) =>
    `w-full rounded-xl border bg-slate-50 px-4 py-3 text-[14px] font-medium text-ink-900 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-2 ${
      invalid ? "border-red-300 focus:ring-red-100" : "border-slate-200 focus:border-brand-400 focus:ring-brand-100"
    }`;

  if (done) {
    return (
      <ModalShell onClose={onClose}>
        <div className="flex flex-col items-center px-6 py-10 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
            <CheckCircle2 size={44} strokeWidth={1.8} />
          </span>
          <h3 className="mt-5 text-[22px] font-black tracking-tight text-ink-900">Заявка отправлена</h3>
          <p className="mt-2 max-w-[320px] text-[13px] leading-relaxed text-slate-500">
            Персональный менеджер DOMERA свяжется с вами в течение 15 минут в рабочее время.
          </p>
          <button onClick={onClose} className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-8 py-3.5 text-[14px] font-bold text-white transition hover:bg-brand-700">
            <CheckCheck size={17} /> Отлично
          </button>
        </div>
      </ModalShell>
    );
  }

  return (
    <ModalShell title="Бесплатная консультация" onClose={onClose}>
      <form onSubmit={submit} className="space-y-3.5 px-5 py-5" noValidate>
        <p className="text-[12px] leading-snug text-slate-500">
          Заполните форму — подберём варианты и расскажем о безопасной сделке. Это бесплатно и ни к чему не обязывает.
        </p>

        <label className="block">
          <span className="mb-1.5 block text-[10.5px] font-bold uppercase tracking-[0.1em] text-slate-400">Ваше имя *</span>
          <span className="relative flex items-center">
            <User size={17} className="pointer-events-none absolute left-4 text-slate-400" />
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Александр" autoFocus
              className={`${inputCls(!!errors.name)} pl-11`} aria-invalid={!!errors.name} />
          </span>
          {errors.name && <span className="mt-1 block text-[11px] font-semibold text-red-500">{errors.name}</span>}
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[10.5px] font-bold uppercase tracking-[0.1em] text-slate-400">Телефон *</span>
          <span className="relative flex items-center">
            <Phone size={17} className="pointer-events-none absolute left-4 text-slate-400" />
            <input value={phone} onChange={(e) => setPhone(formatPhone(e.target.value))} inputMode="tel" placeholder="+7 (___) ___-__-__"
              className={`${inputCls(!!errors.phone)} pl-11 tracking-wide`} aria-invalid={!!errors.phone} />
          </span>
          {errors.phone && <span className="mt-1 block text-[11px] font-semibold text-red-500">{errors.phone}</span>}
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[10.5px] font-bold uppercase tracking-[0.1em] text-slate-400">Что вас интересует</span>
          <span className="relative flex items-center">
            <Building size={17} className="pointer-events-none absolute left-4 text-slate-400" />
            <select value={deal} onChange={(e) => setDeal(e.target.value)} className={`${inputCls(false)} appearance-none pl-11`}>
              {["Купить", "Снять", "Продать", "Арендовать (сдать)", "Ипотека", "Оценка недвижимости", "Юридическое сопровождение"].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute right-4 text-slate-400" />
          </span>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[10.5px] font-bold uppercase tracking-[0.1em] text-slate-400">Комментарий</span>
          <span className="relative flex items-start">
            <MessageSquare size={17} className="pointer-events-none absolute left-4 top-3.5 text-slate-400" />
            <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} placeholder="Например: двушка до 12 млн, Адмиралтейский район"
              className={`${inputCls(false)} resize-none pl-11`} />
          </span>
        </label>

        <button type="submit" className="w-full rounded-2xl bg-gradient-to-b from-brand-500 to-brand-700 py-4 text-[15px] font-extrabold text-white shadow-lg shadow-brand-600/30 transition hover:brightness-110 active:scale-[.99]">
          Получить консультацию
        </button>
        <p className="text-center text-[10px] leading-snug text-slate-400">
          Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных DOMERA
        </p>
      </form>
    </ModalShell>
  );
}

/* ---------- Video modal ---------- */
export function VideoModal({ onClose }: { onClose: () => void }) {
  return (
    <ModalShell onClose={onClose} wide title="DOMERA · Видео о компании">
      <div className="p-3 sm:p-4">
        <video
          className="aspect-video w-full rounded-2xl bg-black object-cover"
          controls autoPlay muted playsInline loop
          poster="/images/hero-bridge.jpg"
          src="https://videos.pexels.com/video-files/2709908/2709908-hd_1920_1080_25fps.mp4"
        >
          Ваш браузер не поддерживает воспроизведение видео.
        </video>
        <div className="flex items-center gap-2 px-2 pb-2 pt-3 text-[12px] text-slate-500">
          <Play size={13} className="text-brand-600" fill="currentColor" />
          Санкт-Петербург глазами DOMERA: город, в котором мы ищем ваш дом.
        </div>
      </div>
    </ModalShell>
  );
}

/* ---------- Favorites modal ---------- */
export function FavoritesModal({ items, onClose, onToggleFavorite, onOpen, onExplore }: {
  items: Listing[];
  onClose: () => void;
  onToggleFavorite: (id: number) => void;
  onOpen: (l: Listing) => void;
  onExplore: () => void;
}) {
  return (
    <ModalShell title={`Избранное · ${items.length}`} onClose={onClose}>
      <div className="px-5 py-5">
        {items.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-400">
              <Heart size={30} />
            </span>
            <p className="text-[14px] font-bold text-ink-900">В избранном пока пусто</p>
            <p className="max-w-[300px] text-[12px] leading-snug text-slate-500">
              Нажмите на сердечко у любого объекта — он появится здесь.
            </p>
            <button onClick={onExplore} className="mt-2 rounded-full bg-brand-600 px-6 py-3 text-[13px] font-bold text-white hover:bg-brand-700">
              Смотреть каталог
            </button>
          </div>
        ) : (
          <ul className="space-y-2.5">
            {items.map((l) => (
              <li key={l.id} className="flex items-center gap-3 rounded-2xl border border-slate-100 p-2 transition hover:border-brand-100 hover:bg-brand-50/40">
                <img src={l.image} alt={l.title} className="h-20 w-24 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-extrabold text-ink-900">{formatPrice(l.price, l.deal)}</p>
                  <p className="line-clamp-2 text-[11px] font-medium leading-snug text-slate-500">{l.title}</p>
                  <button onClick={() => onOpen(l)} className="mt-1 text-[11px] font-bold text-brand-700 hover:underline">
                    Подробнее →
                  </button>
                </div>
                <button onClick={() => onToggleFavorite(l.id)} aria-label="Убрать из избранного"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-brand-600 transition hover:bg-brand-50">
                  <Heart size={19} fill="currentColor" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </ModalShell>
  );
}

/* ---------- Listing detail modal ---------- */
export function ListingModal({ listing, isFavorite, onToggleFavorite, onClose, onConsult }: {
  listing: Listing;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onClose: () => void;
  onConsult: (prefill: string) => void;
}) {
  const specs = useMemo(() => [
    { icon: BedDouble, label: "Комнаты", value: listing.rooms },
    { icon: Ruler, label: "Площадь", value: `${listing.area} м²` },
    { icon: Layers, label: "Этаж", value: listing.floor },
    { icon: TrainFront, label: "Метро / дорога", value: listing.metro },
  ], [listing]);

  return (
    <ModalShell onClose={onClose} wide>
      <div className="relative h-52 sm:h-64">
        <img src={listing.image} alt={listing.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/20 to-transparent" />
        <span className="absolute left-5 top-5 rounded-full bg-ink-900/75 px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-wide text-white backdrop-blur">
          {listing.badge}
        </span>
        <button onClick={onClose} aria-label="Закрыть" className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition hover:bg-black/70">
          <X size={19} />
        </button>
        <div className="absolute bottom-4 left-5 right-5">
          <p className="text-[26px] font-black leading-none text-white">{formatPrice(listing.price, listing.deal)}</p>
          <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-white/80"><MapPin size={12} />{listing.district}</p>
        </div>
      </div>

      <div className="px-5 py-5">
        <h3 className="text-[16px] font-extrabold leading-snug tracking-tight text-ink-900">{listing.title}</h3>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {specs.map((s) => (
            <div key={s.label} className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
              <s.icon size={16} className="text-brand-600" />
              <p className="mt-1.5 text-[9.5px] font-bold uppercase tracking-wide text-slate-400">{s.label}</p>
              <p className="mt-0.5 text-[11.5px] font-bold leading-tight text-ink-900">{s.value}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 rounded-xl border border-brand-100 bg-brand-50/60 px-4 py-3 text-[11.5px] leading-snug text-brand-800">
          Объект проверен юридическим отделом DOMERA. Показ в день обращения, сделка с сопровождением нотариуса и безопасными расчётами.
        </p>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
            onClick={() => onConsult(`Интересует объект: ${listing.title} (${formatPrice(listing.price, listing.deal)})`)}
            className="flex-1 rounded-2xl bg-gradient-to-b from-brand-500 to-brand-700 py-3.5 text-[14px] font-extrabold text-white shadow-lg shadow-brand-600/25 transition hover:brightness-110"
          >
            Оставить заявку на просмотр
          </button>
          <button
            onClick={() => onToggleFavorite(listing.id)}
            aria-pressed={isFavorite}
            className={`flex h-12 w-full items-center justify-center gap-2 rounded-2xl border px-5 text-[13px] font-bold transition sm:h-auto sm:w-auto ${
              isFavorite ? "border-brand-200 bg-brand-50 text-brand-700" : "border-slate-200 text-slate-600 hover:border-brand-200 hover:text-brand-700"
            }`}
          >
            <Heart size={17} fill={isFavorite ? "currentColor" : "none"} />
            {isFavorite ? "В избранном" : "В избранное"}
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

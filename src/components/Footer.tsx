import { Phone, Send, MessageCircle, MapPin } from "lucide-react";
import { Logo } from "./Header";

interface FooterProps {
  onNavScroll: (id: string) => void;
  onServices: () => void;
}

export default function Footer({ onNavScroll, onServices }: FooterProps) {
  const navBtn = "rounded-lg px-2 py-1.5 text-[12.5px] font-medium text-white/75 transition hover:bg-white/5 hover:text-white";
  const socialBase =
    "flex h-10 w-10 items-center justify-center rounded-full bg-[#229ED9] text-white transition hover:brightness-110 active:scale-95";

  return (
    <footer id="contacts" className="bg-ink-900 text-white">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Top row */}
        <div className="flex flex-col gap-6 border-b border-white/10 py-6 lg:flex-row lg:items-center lg:justify-between">
          <Logo />

          <nav className="flex flex-wrap items-center gap-x-1 gap-y-1" aria-label="Нижняя навигация">
            <button className={navBtn} onClick={() => onNavScroll("search")}>Каталог</button>
            <button className={navBtn} onClick={onServices}>Услуги</button>
            <button className={navBtn} onClick={() => onNavScroll("about")}>О компании</button>
            <button className={navBtn} onClick={() => onNavScroll("reviews")}>Отзывы</button>
            <button className={navBtn} onClick={() => onNavScroll("top")}>Контакты</button>
          </nav>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <a href="https://t.me/domera_spb" target="_blank" rel="noreferrer" aria-label="DOMERA в Telegram" className={socialBase} style={{ background: "#229ED9" }}>
                <Send size={18} />
              </a>
              <a href="https://wa.me/78121234567" target="_blank" rel="noreferrer" aria-label="Написать в WhatsApp" className={socialBase} style={{ background: "#25D366" }}>
                <MessageCircle size={18} />
              </a>
              <a href="https://vk.com/domera_spb" target="_blank" rel="noreferrer" aria-label="DOMERA во ВКонтакте"
                className={socialBase} style={{ background: "#0077FF" }}>
                <span className="text-[13px] font-black leading-none">VK</span>
              </a>
            </div>
            <a href="tel:+78121234567" className="flex items-center gap-2 text-white transition hover:text-brand-200">
              <Phone size={17} />
              <span className="text-[15px] font-bold tracking-tight">+7 (812) 123-45-67</span>
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col gap-2 py-4 text-[11px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 DOMERA. Все права защищены.</p>
          <p className="flex items-center gap-1.5">
            <MapPin size={12} className="text-brand-400" />
            Санкт-Петербург и Ленинградская область
          </p>
        </div>
      </div>
      {/* space for mobile bottom nav */}
      <div className="h-16 lg:hidden" aria-hidden="true" />
    </footer>
  );
}

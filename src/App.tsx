import { useEffect, useMemo, useRef, useState } from "react";
import Header, { type CatalogAction } from "./components/Header";
import Hero from "./components/Hero";
import SearchPanel, { dealOf, type SearchState } from "./components/SearchPanel";
import ResultsSection from "./components/ResultsSection";
import CategoryCards from "./components/CategoryCards";
import TrustBar from "./components/TrustBar";
import WhyDomera from "./components/WhyDomera";
import ReviewsStrip from "./components/ReviewsStrip";
import ConsultCTA from "./components/ConsultCTA";
import Footer from "./components/Footer";
import MobileBottomNav from "./components/MobileBottomNav";
import Toast from "./components/Toast";
import { ConsultModal, VideoModal, FavoritesModal, ListingModal } from "./components/Modals";
import { LISTINGS, PRICE_OPTIONS, type Category, type Listing } from "./data/listings";

export default function App() {
  const [search, setSearch] = useState<SearchState>({ tab: "buy", type: "any", district: "Любой район", priceIdx: 0 });
  const [results, setResults] = useState<Listing[] | null>(null);
  const [favorites, setFavorites] = useState<number[]>(() => {
    try { return JSON.parse(localStorage.getItem("domera-favorites") ?? "[]"); } catch { return []; }
  });
  const [modal, setModal] = useState<null | "consult" | "video" | "favorites">(null);
  const [detail, setDetail] = useState<Listing | null>(null);
  const [consultPrefill, setConsultPrefill] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const resultsRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    try { localStorage.setItem("domera-favorites", JSON.stringify(favorites)); } catch { /* private mode */ }
  }, [favorites]);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 4200);
  };

  useEffect(() => () => { if (toastTimer.current) window.clearTimeout(toastTimer.current); }, []);

  const navScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const runSearch = (override: Partial<SearchState> = {}) => {
    const next = { ...search, ...override };
    setSearch(next);

    const deal = dealOf(next.tab);
    const priceOpt = PRICE_OPTIONS[deal][Math.min(next.priceIdx, PRICE_OPTIONS[deal].length - 1)];

    const filtered = LISTINGS.filter((l) => {
      if (l.deal !== deal) return false;
      if (next.type !== "any" && l.category !== next.type) return false;
      if (next.district !== "Любой район") {
        const needle = next.district.split(" ")[0].toLowerCase();
        if (!l.district.toLowerCase().includes(needle)) return false;
      }
      if (priceOpt.max !== null) {
        const isFrom = priceOpt.label.startsWith("от");
        if (isFrom ? l.price < priceOpt.max : l.price > priceOpt.max) return false;
      }
      return true;
    });

    setResults(filtered);
    window.requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const openConsult = (prefill = "") => {
    setConsultPrefill(prefill);
    setModal("consult");
  };

  const handleCatalog = (action: CatalogAction) => {
    if (action === "rent") {
      runSearch({ tab: "rent", type: "any", district: "Любой район", priceIdx: 0 });
    } else {
      runSearch({ tab: "buy", type: action as Category, district: "Любой район", priceIdx: 0 });
    }
  };

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? "Объект убран из избранного" : "Объект добавлен в избранное");
      return exists ? prev.filter((f) => f !== id) : [...prev, id];
    });
  };

  const favoriteListings = useMemo(() => LISTINGS.filter((l) => favorites.includes(l.id)), [favorites]);

  const openListing = (l: Listing) => {
    setDetail(l);
    setModal(null);
  };

  return (
    <div className="min-h-screen bg-[#eef0f4] font-sans text-ink-900">
      <Header
        onConsult={() => openConsult()}
        onCatalog={handleCatalog}
        onService={(label) => openConsult(label)}
        onNavScroll={navScroll}
      />

      <main>
        <Hero onFind={() => navScroll("search")} onWatchVideo={() => setModal("video")} />

        {/* Search panel overlapping hero */}
        <div id="search" className="scroll-mt-24">
          <SearchPanel value={search} onChange={setSearch} onSearch={() => runSearch()} />
        </div>

        {/* Results */}
        {results && (
          <div ref={resultsRef} className="scroll-mt-24">
            <ResultsSection
              results={results}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onOpen={openListing}
              onClose={() => setResults(null)}
            />
          </div>
        )}

        <CategoryCards onSelect={(c) => runSearch({ tab: "buy", type: c, district: "Любой район", priceIdx: 0 })} />
        <TrustBar />
        <WhyDomera
          onShowCategory={(c) => runSearch({ tab: "buy", type: c, district: "Любой район", priceIdx: 0 })}
          onDetails={() => navScroll("consult")}
        />
        <ReviewsStrip />
      </main>

      <ConsultCTA onConsult={() => openConsult()} />
      <Footer onNavScroll={navScroll} onServices={() => openConsult("Услуги DOMERA")} />

      <MobileBottomNav
        favoritesCount={favorites.length}
        onHome={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        onCatalog={() => navScroll("search")}
        onFavorites={() => setModal("favorites")}
        onProfile={() => openConsult("Личный кабинет DOMERA — нужен доступ")}
      />

      {/* Modals */}
      {modal === "consult" && (
        <ConsultModal
          prefill={consultPrefill}
          onClose={() => setModal(null)}
          onSuccess={(msg) => showToast(msg)}
        />
      )}
      {modal === "video" && <VideoModal onClose={() => setModal(null)} />}
      {modal === "favorites" && (
        <FavoritesModal
          items={favoriteListings}
          onClose={() => setModal(null)}
          onToggleFavorite={toggleFavorite}
          onOpen={openListing}
          onExplore={() => { setModal(null); navScroll("search"); }}
        />
      )}
      {detail && (
        <ListingModal
          listing={detail}
          isFavorite={favorites.includes(detail.id)}
          onToggleFavorite={toggleFavorite}
          onClose={() => setDetail(null)}
          onConsult={(prefill) => { setDetail(null); openConsult(prefill); }}
        />
      )}

      {toast && <Toast message={toast} />}
    </div>
  );
}

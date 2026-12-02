export type Deal = "buy" | "rent";
export type Category = "new" | "secondary" | "country";

export interface Listing {
  id: number;
  deal: Deal;
  category: Category;
  badge: string;
  title: string;
  district: string;
  price: number;
  rooms: string;
  area: number;
  floor: string;
  image: string;
  metro: string;
}

export const CATEGORIES: { value: Category | "any"; label: string }[] = [
  { value: "any", label: "Любой" },
  { value: "new", label: "Новостройки" },
  { value: "secondary", label: "Вторичная недвижимость" },
  { value: "country", label: "Загородная недвижимость" },
];

export const DISTRICTS = [
  "Любой район",
  "Центральный",
  "Адмиралтейский",
  "Петроградский",
  "Василеостровский",
  "Московский",
  "Невский",
  "Приморский",
  "Калининский",
  "Красногвардейский",
  "Ленинградская область",
];

export const PRICE_OPTIONS: Record<Deal, { label: string; max: number | null }[]> = {
  buy: [
    { label: "Любая цена", max: null },
    { label: "до 5 000 000 ₽", max: 5_000_000 },
    { label: "до 10 000 000 ₽", max: 10_000_000 },
    { label: "до 15 000 000 ₽", max: 15_000_000 },
    { label: "до 25 000 000 ₽", max: 25_000_000 },
    { label: "от 25 000 000 ₽", max: 25_000_000 },
  ],
  rent: [
    { label: "Любая цена", max: null },
    { label: "до 40 000 ₽ / мес", max: 40_000 },
    { label: "до 80 000 ₽ / мес", max: 80_000 },
    { label: "до 150 000 ₽ / мес", max: 150_000 },
    { label: "от 150 000 ₽ / мес", max: 150_000 },
  ],
};

export const LISTINGS: Listing[] = [
  { id: 1, deal: "buy", category: "new", badge: "Новостройка", title: "2-комнатная, ЖК «Северный Город»", district: "Выборгский р-н", price: 11_450_000, rooms: "2 комн.", area: 54.2, floor: "7/16", image: "/images/card-novostroiki.jpg", metro: "Парнас · 8 мин" },
  { id: 2, deal: "buy", category: "new", badge: "Новостройка", title: "Студия, ЖК «Морская набережная»", district: "Приморский р-н", price: 7_950_000, rooms: "Студия", area: 28.4, floor: "12/24", image: "/images/card-novostroiki.jpg", metro: "Беговая · 6 мин" },
  { id: 3, deal: "buy", category: "secondary", badge: "Вторичная", title: "3-комнатная у метро Чернышевская", district: "Центральный р-н", price: 18_700_000, rooms: "3 комн.", area: 72.8, floor: "5/9", image: "/images/card-vtorichka.jpg", metro: "Чернышевская · 4 мин" },
  { id: 4, deal: "buy", category: "secondary", badge: "Вторичная", title: "1-комнатная, Адмиралтейский р-н", district: "Адмиралтейский р-н", price: 12_300_000, rooms: "1 комн.", area: 39.5, floor: "3/9", image: "/images/card-vtorichka.jpg", metro: "Садовая · 7 мин" },
  { id: 5, deal: "buy", category: "country", badge: "Загородный дом", title: "Дом 145 м², пос. Репино, участок 12 соток", district: "Ленинградская область", price: 24_900_000, rooms: "Дом · 5 комн.", area: 145, floor: "2 этажа", image: "/images/card-zagorodnaya.jpg", metro: "Финляндский вокзал · 40 мин" },
  { id: 6, deal: "buy", category: "country", badge: "Загородный дом", title: "Коттедж 210 м² у Сестрорецка", district: "Ленинградская область", price: 19_500_000, rooms: "Дом · 6 комн.", area: 210, floor: "2 этажа", image: "/images/banner-house.jpg", metro: "Старая Деревня · 35 мин" },
  { id: 7, deal: "buy", category: "new", badge: "Новостройка", title: "3-комнатная, ЖК «Невская Ривьера»", district: "Невский р-н", price: 14_200_000, rooms: "3 комн.", area: 78.1, floor: "9/18", image: "/images/card-novostroiki.jpg", metro: "Проспект Большевиков · 5 мин" },
  { id: 8, deal: "buy", category: "secondary", badge: "Вторичная", title: "Студия-апартаменты, Васильевский остров", district: "Василеостровский р-н", price: 8_600_000, rooms: "Студия", area: 24.7, floor: "17/25", image: "/images/card-vtorichka.jpg", metro: "Приморская · 9 мин" },
  { id: 9, deal: "rent", category: "secondary", badge: "Аренда", title: "2-комнатная у Новой Голландии", district: "Адмиралтейский р-н", price: 95_000, rooms: "2 комн.", area: 58.0, floor: "4/9", image: "/images/card-vtorichka.jpg", metro: "Адмиралтейская · 3 мин" },
  { id: 10, deal: "rent", category: "secondary", badge: "Аренда", title: "1-комнатная, Московский р-н, с ремонтом", district: "Московский р-н", price: 62_000, rooms: "1 комн.", area: 42.3, floor: "8/17", image: "/images/card-vtorichka.jpg", metro: "Московская · 6 мин" },
  { id: 11, deal: "rent", category: "country", badge: "Аренда · дома", title: "Дом с садом на Карельском перешейке", district: "Ленинградская область", price: 180_000, rooms: "Дом · 4 комн.", area: 160, floor: "2 этажа", image: "/images/card-zagorodnaya.jpg", metro: "Курортный р-н · КАД-11" },
  { id: 12, deal: "rent", category: "new", badge: "Аренда", title: "Студия в ЖК «Парк Легенд», закрытая территория", district: "Московский р-н", price: 54_000, rooms: "Студия", area: 30.1, floor: "14/17", image: "/images/card-novostroiki.jpg", metro: "Парк Победы · 10 мин" },
];

export const formatPrice = (price: number, deal: Deal) =>
  deal === "rent"
    ? `${price.toLocaleString("ru-RU")} ₽ / мес`
    : `${price.toLocaleString("ru-RU")} ₽`;

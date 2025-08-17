import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ShoppingCart,
  User,
  ChevronLeft,
  ChevronRight,
  Star,
  Heart,
  Gamepad2,
  LogIn,
  LogOut,
  Filter,
  X,
  Download,
  RefreshCw,
  Sun,
  Moon,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

// ================== OPTIONAL BACKEND (Supabase) ==================
// Если хотите реальные данные, раскомментируйте и добавьте ключи в .env:
// import { createClient } from "@supabase/supabase-js";
// const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
// const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
// const supabase = SUPABASE_URL && SUPABASE_ANON_KEY ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

// ------------------ MOCK DATA ------------------
const MOCK_GAMES = [
  {
    id: 1,
    title: "Cyber Streets 2079",
    price: 59.99,
    discount: 40,
    rating: 4.6,
    genres: ["Экшен", "RPG"],
    tags: ["Открытый мир", "Киберпанк", "Сюжет"],
    platform: ["Windows", "Linux"],
    cover: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=1600&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "Нарративный экшен в неоне мегаполиса. Ваши решения меняют мир и цены на черном рынке.",
    sysreq: {
      min: ["CPU: 4 cores", "RAM: 8 GB", "GPU: GTX 1060", "Storage: 40 GB"],
      rec: ["CPU: 6 cores", "RAM: 16 GB", "GPU: RTX 2060", "Storage: 40 GB SSD"],
    },
    reviews: [
      { user: "Pavel", rating: 5, text: "Улетная атмосфера и музыка." },
      { user: "Mila", rating: 4, text: "Сюжет крутой, но бывают баги." },
    ],
    version: "1.2.4",
  },
  {
    id: 2,
    title: "Valley of Whispers",
    price: 29.99,
    discount: 0,
    rating: 4.2,
    genres: ["Приключения"],
    tags: ["Атмосферная", "Однопользовательская"],
    platform: ["Windows", "macOS"],
    cover: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop",
    ],
    description: "Мистическая прогулка по туманным долинам с загадками и тихим ужасом.",
    sysreq: {
      min: ["CPU: 2 cores", "RAM: 4 GB", "GPU: Intel HD", "Storage: 10 GB"],
      rec: ["CPU: 4 cores", "RAM: 8 GB", "GPU: GTX 1050", "Storage: 10 GB SSD"],
    },
    reviews: [
      { user: "Oleg", rating: 4, text: "Красиво и спокойно." },
    ],
    version: "1.0.1",
  },
  {
    id: 3,
    title: "Mecha Arena Online",
    price: 19.99,
    discount: 15,
    rating: 4.0,
    genres: ["Экшен", "Сетевая"],
    tags: ["PvP", "Киберспорт", "Роботы"],
    platform: ["Windows"],
    cover: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1600&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1472457897821-70d3819a0e24?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1600&auto=format&fit=crop",
    ],
    description: "Арены с гигантскими роботами, ранкед-матчи и сезонные пропуски.",
    sysreq: {
      min: ["CPU: 4 cores", "RAM: 8 GB", "GPU: GTX 970", "Storage: 25 GB"],
      rec: ["CPU: 6 cores", "RAM: 16 GB", "GPU: RTX 2060", "Storage: 25 GB SSD"],
    },
    reviews: [
      { user: "Nasty", rating: 4, text: "Баланс ок, матчи быстрые." },
      { user: "Denis", rating: 3, text: "Иногда лаги на серверах." },
    ],
    version: "0.9.8",
  },
  {
    id: 4,
    title: "Pixel Farm Tycoon",
    price: 14.99,
    discount: 10,
    rating: 4.4,
    genres: ["Симулятор", "Инди"],
    tags: ["Пиксельная графика", "Релакс"],
    platform: ["Windows", "macOS", "Linux"],
    cover: "https://images.unsplash.com/photo-1511512578047-7b2356c27b3f?q=80&w=1600&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1526378722484-bd91ca387e72?q=80&w=1600&auto=format&fit=crop",
    ],
    description: "Поднимите деревню до агроимперии. Морковка решает всё!",
    sysreq: { min: ["CPU: 2 cores", "RAM: 4 GB", "GPU: любой", "Storage: 2 GB"], rec: ["CPU: 4 cores", "RAM: 8 GB", "GPU: любой", "Storage: 2 GB"] },
    reviews: [ { user: "Katya", rating: 5, text: "Идеально для релакса." } ],
    version: "1.1.0",
  },
  {
    id: 5,
    title: "Starship Architect",
    price: 49.99,
    discount: 35,
    rating: 4.8,
    genres: ["Стратегия", "Песочница"],
    tags: ["Космос", "Строительство", "Моды"],
    platform: ["Windows", "macOS"],
    cover: "https://images.unsplash.com/photo-1473929732082-91d7bb58b2a6?q=80&w=1600&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1447433819943-74a20887a81e?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?q=80&w=1600&auto=format&fit=crop",
    ],
    description: "Проектируйте корабли, колонии и сетевые экспедиции в процедурной галактике.",
    sysreq: {
      min: ["CPU: 4 cores", "RAM: 8 GB", "GPU: GTX 1060", "Storage: 20 GB"],
      rec: ["CPU: 8 cores", "RAM: 16 GB", "GPU: RTX 3060", "Storage: 20 GB SSD"],
    },
    reviews: [
      { user: "Ilya", rating: 5, text: "Глубокая стройка и моды!" },
    ],
    version: "2.0.0",
  },
];

// i18n словарь
const STR = {
  ru: {
    store: "Магазин",
    library: "Библиотека",
    community: "Сообщество",
    support: "Поддержка",
    search: "Поиск игр и DLC",
    cart: "Корзина",
    featured: "Рекомендуем",
    filters: "Фильтры",
    price: "Цена",
    genres: "Жанры",
    tags: "Теги",
    platforms: "Платформы",
    sort: "Сортировка",
    popular: "Популярные",
    rating: "Рейтинг",
    discount: "Скидка",
    nothingFound: "Ничего не найдено. Измените фильтры или запрос.",
    details: "Подробнее",
    toCart: "В корзину",
    buyNow: "Купить сейчас",
    purchased: "Куплено — доступно в Библиотеке",
    total: "Итого",
    checkout: "Оформить",
    clearFilters: "Сбросить фильтры",
    overview: "Обзор",
    reviews: "Отзывы",
    sysreq: "Системные требования",
    install: "Установить",
    installing: "Установка…",
    play: "Играть",
    update: "Обновить",
    updating: "Обновление…",
    version: "Версия",
    signIn: "Войти",
    signOut: "Выйти",
    account: "Аккаунт",
    wishlist: "Желанное",
    email: "Email",
    password: "Пароль",
    save: "Сохранить",
    theme: "Тема",
    lang: "Язык",
  },
  en: {
    store: "Store",
    library: "Library",
    community: "Community",
    support: "Support",
    search: "Search games & DLC",
    cart: "Cart",
    featured: "Featured",
    filters: "Filters",
    price: "Price",
    genres: "Genres",
    tags: "Tags",
    platforms: "Platforms",
    sort: "Sort",
    popular: "Popular",
    rating: "Rating",
    discount: "Discount",
    nothingFound: "Nothing found. Adjust filters or query.",
    details: "Details",
    toCart: "Add to cart",
    buyNow: "Buy now",
    purchased: "Purchased — available in Library",
    total: "Total",
    checkout: "Checkout",
    clearFilters: "Reset filters",
    overview: "Overview",
    reviews: "Reviews",
    sysreq: "System Requirements",
    install: "Install",
    installing: "Installing…",
    play: "Play",
    update: "Update",
    updating: "Updating…",
    version: "Version",
    signIn: "Sign In",
    signOut: "Sign Out",
    account: "Account",
    wishlist: "Wishlist",
    email: "Email",
    password: "Password",
    save: "Save",
    theme: "Theme",
    lang: "Language",
  },
};

// ------------------ HELPERS ------------------
function formatPrice(n, locale = "ru-RU") {
  return new Intl.NumberFormat(locale, { style: "currency", currency: "USD" }).format(n);
}
function applyDiscount(price, discount) { return +(price * (1 - discount / 100)).toFixed(2); }
function cls(...a){ return a.filter(Boolean).join(" "); }

// ------------------ MAIN APP ------------------
export default function GameStoreApp() {
  // theme & i18n
  const [dark, setDark] = useState(true);
  const [lang, setLang] = useState(() => typeof window!=="undefined" ? (localStorage.getItem("lang") || "ru") : "ru");
  const T = STR[lang];

  useEffect(()=>{ if (typeof document!=="undefined"){ document.documentElement.classList.toggle("dark", dark);} },[dark]);
  useEffect(()=>{ if (typeof window!=="undefined"){ localStorage.setItem("lang", lang);} },[lang]);

  // data
  const [games, setGames] = useState(MOCK_GAMES);
  // пример загрузки из Supabase (если настроен)
  // useEffect(()=>{ (async()=>{ if(!supabase) return; const { data, error } = await supabase.from("games").select("*"); if(!error && data?.length) setGames(data); })(); },[]);

  const ALL_GENRES = useMemo(()=>Array.from(new Set(games.flatMap(g => g.genres))),[games]);
  const ALL_TAGS = useMemo(()=>Array.from(new Set(games.flatMap(g => g.tags))),[games]);
  const ALL_PLATFORMS = useMemo(()=>Array.from(new Set(games.flatMap(g => g.platform))),[games]);

  // search & filters
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("store");
  const [priceRange, setPriceRange] = useState([0, 60]);
  const [genres, setGenres] = useState([]);
  const [tags, setTags] = useState([]);
  const [platforms, setPlatforms] = useState([]);
  const [sort, setSort] = useState("popular");

  // cart & auth & library
  const [cartOpen, setCartOpen] = useState(false);
  const [detail, setDetail] = useState(null);
  const [owned, setOwned] = useState(()=>{
    if (typeof window!=="undefined"){
      try { return JSON.parse(localStorage.getItem("owned")||"[]"); } catch { return []; }
    }
    return [];
  });
  const [cart, setCart] = useState(()=>{
    if (typeof window!=="undefined"){
      try { return JSON.parse(localStorage.getItem("cart")||"[]"); } catch { return []; }
    }
    return [];
  });

  const [user, setUser] = useState(()=>{
    if (typeof window!=="undefined"){ try { return JSON.parse(localStorage.getItem("user")||"null"); } catch { return null; } }
    return null;
  });
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(()=>{ if (typeof window!=="undefined"){ localStorage.setItem("cart", JSON.stringify(cart)); }},[cart]);
  useEffect(()=>{ if (typeof window!=="undefined"){ localStorage.setItem("owned", JSON.stringify(owned)); }},[owned]);
  useEffect(()=>{ if (typeof window!=="undefined"){ if(user) localStorage.setItem("user", JSON.stringify(user)); else localStorage.removeItem("user"); }},[user]);

  const filtered = useMemo(() => {
    return games.filter(g =>
      g.title.toLowerCase().includes(query.toLowerCase()) &&
      (genres.length ? g.genres.some(x => genres.includes(x)) : true) &&
      (tags.length ? g.tags.some(x => tags.includes(x)) : true) &&
      (platforms.length ? g.platform.some(x => platforms.includes(x)) : true) &&
      applyDiscount(g.price, g.discount) >= priceRange[0] &&
      applyDiscount(g.price, g.discount) <= priceRange[1]
    ).sort((a, b) => {
      if (sort === "price") return applyDiscount(a.price, a.discount) - applyDiscount(b.price, b.discount);
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "discount") return b.discount - a.discount;
      return b.rating - a.rating; // popular proxy
    });
  }, [games, query, genres, tags, platforms, priceRange, sort]);

  const featured = [games[0], games[4] ?? games[0], games[1] ?? games[0]].filter(Boolean);
  const [featIndex, setFeatIndex] = useState(0);

  function toggleSelect(list, setList, value) { setList(prev => prev.includes(value) ? prev.filter(x => x !== value) : [...prev, value]); }
  function addToCart(game) {
    setCart(prev => {
      const found = prev.find(x => x.id === game.id);
      if (found) return prev.map(x => x.id === game.id ? { ...x, qty: x.qty + 1 } : x);
      return [...prev, { id: game.id, title: game.title, price: game.price, discount: game.discount, qty: 1 }];
    });
    setCartOpen(true);
  }
  function buyNow(game) {
    setOwned(prev => prev.includes(game.id) ? prev : [...prev, game.id]);
    setDetail(null);
  }
  const subtotal = cart.reduce((s, i) => s + applyDiscount(i.price, i.discount) * i.qty, 0);

  // установки/обновления в библиотеке (мок)
  const [installs, setInstalls] = useState({}); // {gameId: {status: 'idle'|'installing'|'installed'|'updating', progress:0-100}}
  function startInstall(id){ setInstalls(p=>({ ...p, [id]: { status: 'installing', progress: 0 } })); const t = setInterval(()=>{ setInstalls(p=>{ const cur=p[id]; if(!cur) return p; const prog=Math.min(100,(cur.progress||0)+10); const status= prog>=100? 'installed':'installing'; const np={...p,[id]:{...cur, progress:prog, status}}; if(status==='installed') clearInterval(t); return np; }); }, 300); }
  function startUpdate(id){ setInstalls(p=>({ ...p, [id]: { status: 'updating', progress: 0 } })); const t = setInterval(()=>{ setInstalls(p=>{ const cur=p[id]; if(!cur) return p; const prog=Math.min(100,(cur.progress||0)+20); const status= prog>=100? 'installed':'updating'; const np={...p,[id]:{...cur, progress:prog, status}}; if(status==='installed') clearInterval(t); return np; }); }, 250); }

  // UI
  return (
    <div className={cls("min-h-screen", dark?"bg-slate-950 text-slate-100":"bg-slate-100 text-slate-900")}>      
      {/* Top bar */}
      <div className={cls("sticky top-0 z-50 backdrop-blur border-b", dark?"supports-[backdrop-filter]:bg-slate-900/70 border-slate-800":"supports-[backdrop-filter]:bg-white/70 border-slate-200")}>        
        <div className="mx-auto max-w-[1200px] px-4 py-3 flex items-center gap-3">
          <Gamepad2 className="h-6 w-6" />
          <span className="font-bold tracking-wide">Nebula Store</span>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="ml-6 hidden md:block">
            <TabsList className={cls(dark?"bg-slate-800":"bg-white")}>              
              <TabsTrigger value="store">{T.store}</TabsTrigger>
              <TabsTrigger value="library">{T.library}</TabsTrigger>
              <TabsTrigger value="community">{T.community}</TabsTrigger>
              <TabsTrigger value="support">{T.support}</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="ml-auto flex items-center gap-2 w-full md:w-auto">
            <div className="relative w-full md:w-80">
              <Search className={cls("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", dark?"text-slate-400":"text-slate-500")} />
              <Input value={query} onChange={e => setQuery(e.target.value)} placeholder={T.search} className={cls("pl-9", dark?"bg-slate-800 border-slate-700":"bg-white border-slate-300")} />
            </div>

            {/* lang */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" className={cls(dark?"bg-slate-800 border border-slate-700":"bg-white border border-slate-300")}>
                  <Globe className="h-4 w-4 mr-2"/> {T.lang}: {lang.toUpperCase()}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={()=>setLang("ru")}>RU</DropdownMenuItem>
                <DropdownMenuItem onClick={()=>setLang("en")}>EN</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* theme */}
            <Button variant="secondary" onClick={()=>setDark(d=>!d)} className={cls(dark?"bg-slate-800 border border-slate-700":"bg-white border border-slate-300")}>              
              {T.theme}: {dark? <Moon className="h-4 w-4 ml-2"/> : <Sun className="h-4 w-4 ml-2"/>}
            </Button>

            {/* cart */}
            <Sheet open={cartOpen} onOpenChange={setCartOpen}>
              <SheetTrigger asChild>
                <Button variant="secondary" className={cls(dark?"bg-slate-800 border border-slate-700":"bg-white border border-slate-300")}>                  
                  <ShoppingCart className="h-4 w-4 mr-2" /> {T.cart} ({cart.reduce((s,i)=>s+i.qty,0)})
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className={cls(dark?"bg-slate-900 border-slate-800 text-slate-100":"bg-white border-slate-200 text-slate-900","w-[360px]")}>                
                <SheetHeader>
                  <SheetTitle>{T.cart}</SheetTitle>
                </SheetHeader>
                <div className="mt-4 space-y-3">
                  {cart.length === 0 && (
                    <p className={cls(dark?"text-slate-400":"text-slate-500")}>Пусто. Добавьте игры из магазина.</p>
                  )}
                  {cart.map(item => (
                    <div key={item.id} className={cls("flex items-center gap-3 justify-between border rounded-xl p-3", dark?"border-slate-800":"border-slate-200")}>                      
                      <div>
                        <div className="font-medium">{item.title}</div>
                        <div className={cls("text-sm", dark?"text-slate-400":"text-slate-600")}>{formatPrice(applyDiscount(item.price, item.discount), lang==="ru"?"ru-RU":"en-US")} x {item.qty}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="icon" variant="outline" className={cls(dark?"border-slate-700":"border-slate-300")} onClick={()=>setCart(c=>c.map(x=>x.id===item.id?{...x,qty:Math.max(1,x.qty-1)}:x))}>-</Button>
                        <Button size="icon" variant="outline" className={cls(dark?"border-slate-700":"border-slate-300")} onClick={()=>setCart(c=>c.map(x=>x.id===item.id?{...x,qty:x.qty+1}:x))}>+</Button>
                        <Button size="icon" variant="ghost" onClick={()=>setCart(c=>c.filter(x=>x.id!==item.id))}><X className="h-4 w-4"/></Button>
                      </div>
                    </div>
                  ))}
                </div>
                <SheetFooter className="mt-4 w-full">
                  <div className="w-full space-y-3">
                    <Separator className={cls(dark?"bg-slate-800":"bg-slate-200")} />
                    <div className="flex items-center justify-between">
                      <span className={cls(dark?"text-slate-400":"text-slate-600")}>{T.total}</span>
                      <span className="text-lg font-semibold">{formatPrice(subtotal, lang==="ru"?"ru-RU":"en-US")}</span>
                    </div>
                    <Button className="w-full" disabled={!cart.length}>{T.checkout}</Button>
                  </div>
                </SheetFooter>
              </SheetContent>
            </Sheet>

            {/* account */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="rounded-full">
                  <Avatar>
                    <AvatarImage src="https://i.pravatar.cc/100?img=13" alt="avatar" />
                    <AvatarFallback>GA</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>{T.account}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={()=>setActiveTab("library")}>
                  <User className="mr-2 h-4 w-4" /> {T.library}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Heart className="mr-2 h-4 w-4" /> {T.wishlist}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {!user ? (
                  <DropdownMenuItem onClick={()=>setAuthOpen(true)}>
                    <LogIn className="mr-2 h-4 w-4" /> {T.signIn}
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem onClick={()=>setUser(null)}>
                    <LogOut className="mr-2 h-4 w-4" /> {T.signOut}
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <main className="mx-auto max-w-[1200px] px-4 py-6 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
        {/* Sidebar Filters (для магазина) */}
        {activeTab === "store" && (
          <aside className="lg:block">
            <Card className={cls(dark?"bg-slate-900/60 border-slate-800":"bg-white border-slate-200")}>              
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Filter className="h-5 w-5"/> {T.filters}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className={cls("mb-2 text-sm", dark?"text-slate-400":"text-slate-600")}>{T.price}</div>
                  <Slider value={priceRange} onValueChange={setPriceRange} min={0} max={60} step={1} className="w-full" />
                  <div className={cls("flex justify-between text-xs mt-1", dark?"text-slate-400":"text-slate-600")}>                    
                    <span>{formatPrice(priceRange[0], lang==="ru"?"ru-RU":"en-US")}</span>
                    <span>{formatPrice(priceRange[1], lang==="ru"?"ru-RU":"en-US")}</span>
                  </div>
                </div>
                <div>
                  <div className={cls("mb-2 text-sm", dark?"text-slate-400":"text-slate-600")}>{T.genres}</div>
                  <div className="flex flex-wrap gap-2">
                    {ALL_GENRES.map(g => (
                      <Badge key={g} onClick={()=>toggleSelect(genres, setGenres, g)} variant={genres.includes(g)?"default":"secondary"} className="cursor-pointer">
                        {g}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <div className={cls("mb-2 text-sm", dark?"text-slate-400":"text-slate-600")}>{T.tags}</div>
                  <ScrollArea className={cls("h-28 rounded-md border p-2", dark?"border-slate-800":"border-slate-200")}>                    
                    <div className="flex flex-wrap gap-2">
                      {ALL_TAGS.map(t => (
                        <Badge key={t} onClick={()=>toggleSelect(tags, setTags, t)} variant={tags.includes(t)?"default":"secondary"} className="cursor-pointer">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
                <div>
                  <div className={cls("mb-2 text-sm", dark?"text-slate-400":"text-slate-600")}>{T.platforms}</div>
                  <div className="flex flex-wrap gap-2">
                    {ALL_PLATFORMS.map(p => (
                      <Badge key={p} onClick={()=>toggleSelect(platforms, setPlatforms, p)} variant={platforms.includes(p)?"default":"secondary"} className="cursor-pointer">
                        {p}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <div className={cls("mb-2 text-sm", dark?"text-slate-400":"text-slate-600")}>{T.sort}</div>
                  <div className="flex flex-wrap gap-2">
                    {[{k:"popular",n:T.popular},{k:"price",n:T.price},{k:"rating",n:T.rating},{k:"discount",n:T.discount}].map(o => (
                      <Button key={o.k} size="sm" variant={sort===o.k?"default":"secondary"} onClick={()=>setSort(o.k)}>
                        {o.n}
                      </Button>
                    ))}
                  </div>
                </div>
                {(genres.length||tags.length||platforms.length) ? (
                  <Button variant="ghost" onClick={()=>{setGenres([]);setTags([]);setPlatforms([]);}}>{T.clearFilters}</Button>
                ) : null}
              </CardContent>
            </Card>
          </aside>
        )}

        {/* Main area */}
        <section className="space-y-6">
          {activeTab === "store" && (
            <>
              {/* Featured carousel */}
              <Card className={cls("overflow-hidden", dark?"bg-slate-900/60 border-slate-800":"bg-white border-slate-200")}>                
                <div className="relative h-56 md:h-80">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={featIndex}
                      src={featured[featIndex].cover}
                      alt={featured[featIndex].title}
                      className="absolute inset-0 h-full w-full object-cover"
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.4 }}
                    />
                  </AnimatePresence>
                  <div className={cls("absolute inset-0 bg-gradient-to-t via-40% to-transparent", dark?"from-slate-950 via-slate-950/40":"from-black/60 via-black/20")} />
                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 flex items-end justify-between">
                    <div>
                      <div className="text-xs opacity-80 mb-1">{T.featured}</div>
                      <h3 className="text-2xl md:text-3xl font-bold">{featured[featIndex].title}</h3>
                      <div className="mt-2 flex items-center gap-2">
                        <Badge>{featured[featIndex].genres[0]}</Badge>
                        <Badge variant="secondary">★ {featured[featIndex].rating}</Badge>
                        {featured[featIndex].discount>0 && (
                          <Badge className="bg-emerald-600">-{featured[featIndex].discount}%</Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="secondary" onClick={()=>setFeatIndex((featIndex-1+featured.length)%featured.length)}>
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      <Button variant="secondary" onClick={()=>setFeatIndex((featIndex+1)%featured.length)}>
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map(game => (
                  <GameCard key={game.id} game={game} onOpen={()=>setDetail(game)} onAdd={()=>addToCart(game)} owned={owned.includes(game.id)} dark={dark} lang={lang} T={T} />
                ))}
                {filtered.length===0 && (
                  <Card className={cls("col-span-full p-8 text-center", dark?"bg-slate-900/60 border-slate-800 text-slate-400":"bg-white border-slate-200 text-slate-600")}>{T.nothingFound}</Card>
                )}
              </div>
            </>
          )}

          {activeTab === "library" && (
            <LibraryView games={games} owned={owned} installs={installs} startInstall={startInstall} startUpdate={startUpdate} dark={dark} T={T} />
          )}

          {activeTab !== "store" && activeTab !== "library" && (
            <Card className={cls(dark?"bg-slate-900/60 border-slate-800":"bg-white border-slate-200","p-8 text-center opacity-80")}>WIP</Card>
          )}
        </section>
      </main>

      {/* Details modal (вкладки Обзор/Отзывы/Системные) */}
      <Dialog open={!!detail} onOpenChange={(v)=>!v && setDetail(null)}>
        <DialogContent className={cls("max-w-3xl", dark?"bg-slate-900 text-slate-100 border-slate-800":"bg-white text-slate-900 border-slate-200")}>          
          {detail && (
            <div className="space-y-4">
              <DialogHeader>
                <DialogTitle className="text-2xl">{detail.title}</DialogTitle>
              </DialogHeader>

              <Tabs defaultValue="overview">
                <TabsList>
                  <TabsTrigger value="overview">{T.overview}</TabsTrigger>
                  <TabsTrigger value="reviews">{T.reviews}</TabsTrigger>
                  <TabsTrigger value="sysreq">{T.sysreq}</TabsTrigger>
                </TabsList>
                <TabsContent value="overview">
                  <div className="grid md:grid-cols-[1.2fr_1fr] gap-4">
                    <div>
                      <img src={detail.screenshots?.[0] || detail.cover} alt={detail.title} className="w-full h-64 object-cover rounded-xl"/>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {detail.tags.map(t => <Badge key={t} variant="secondary">{t}</Badge>)}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm opacity-80">
                        {detail.genres.join(" • ")} • ★ {detail.rating} • {T.version}: {detail.version}
                      </div>
                      <p className={cls(dark?"text-slate-300":"text-slate-700")}>{detail.description}</p>
                      <div className="flex items-center gap-3">
                        {detail.discount>0 && (<Badge className="bg-emerald-600">-{detail.discount}%</Badge>)}
                        <div className="text-2xl font-semibold">{formatPrice(applyDiscount(detail.price, detail.discount), lang==="ru"?"ru-RU":"en-US")}</div>
                        {detail.discount>0 && (<div className={cls("line-through", dark?"text-slate-500":"text-slate-400")}>{formatPrice(detail.price, lang==="ru"?"ru-RU":"en-US")}</div>)}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button onClick={()=>addToCart(detail)}><ShoppingCart className="h-4 w-4 mr-2"/>{T.toCart}</Button>
                        <Button variant="secondary" onClick={()=>buyNow(detail)}>{T.buyNow}</Button>
                      </div>
                      <div className="text-xs opacity-70">Платформы: {detail.platform.join(', ')}</div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="reviews">
                  <div className="space-y-3">
                    {detail.reviews?.map((r,i)=> (
                      <div key={i} className={cls("rounded-xl p-3 border", dark?"border-slate-800 bg-slate-900/60":"border-slate-200 bg-slate-50")}>                        
                        <div className="flex items-center gap-2"><Avatar className="h-7 w-7"><AvatarImage src={`https://i.pravatar.cc/100?img=${i+20}`} /><AvatarFallback>{r.user[0]}</AvatarFallback></Avatar><div className="font-medium">{r.user}</div><div className="text-sm opacity-70">★ {r.rating}</div></div>
                        <div className={cls("mt-1", dark?"text-slate-300":"text-slate-700")}>{r.text}</div>
                      </div>
                    ))}
                    {!detail.reviews?.length && <div className="opacity-70">Отзывов пока нет.</div>}
                  </div>
                </TabsContent>

                <TabsContent value="sysreq">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Card className={cls(dark?"bg-slate-900/60 border-slate-800":"bg-white border-slate-200")}>                      
                      <CardHeader><CardTitle>MIN</CardTitle></CardHeader>
                      <CardContent>
                        <ul className="list-disc ml-5 space-y-1">{detail.sysreq?.min?.map((x,i)=>(<li key={i}>{x}</li>))}</ul>
                      </CardContent>
                    </Card>
                    <Card className={cls(dark?"bg-slate-900/60 border-slate-800":"bg-white border-slate-200")}>                      
                      <CardHeader><CardTitle>REC</CardTitle></CardHeader>
                      <CardContent>
                        <ul className="list-disc ml-5 space-y-1">{detail.sysreq?.rec?.map((x,i)=>(<li key={i}>{x}</li>))}</ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>

              <DialogFooter>
                <Button variant="ghost" onClick={()=>setDetail(null)}>OK</Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Auth dialog (мок) */}
      <Dialog open={authOpen} onOpenChange={setAuthOpen}>
        <DialogContent className={cls(dark?"bg-slate-900 text-slate-100 border-slate-800":"bg-white text-slate-900 border-slate-200","max-w-md")}>          
          <DialogHeader><DialogTitle>{T.signIn}</DialogTitle></DialogHeader>
          <AuthForm onSubmit={(email)=>{ setUser({ email }); setAuthOpen(false); }} T={T} />
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className={cls("mt-8 border-t", dark?"border-slate-800":"border-slate-200")}>        
        <div className="mx-auto max-w-[1200px] px-4 py-8 text-sm flex flex-col md:flex-row gap-4 md:gap-8 justify-between opacity-80">
          <div>
            <div className="font-semibold">Nebula Store</div>
            <div>Демо витрины игр. Не связана со Steam.</div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <div>Разделы</div>
              <a className="block hover:underline" href="#">О магазине</a>
              <a className="block hover:underline" href="#">Новости</a>
              <a className="block hover:underline" href="#">Блог</a>
            </div>
            <div className="space-y-2">
              <div>Правовое</div>
              <a className="block hover:underline" href="#">Пользовательское соглашение</a>
              <a className="block hover:underline" href="#">Политика конфиденциальности</a>
              <a className="block hover:underline" href="#">Возвраты</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ------------------ SUB-COMPONENTS ------------------
function GameCard({ game, onOpen, onAdd, owned, dark, lang, T }) {
  const finalPrice = applyDiscount(game.price, game.discount);
  return (
    <Card className={cls("group overflow-hidden", dark?"bg-slate-900/60 border-slate-800":"bg-white border-slate-200")}>      
      <div className="relative h-40">
        <img src={game.cover} alt={game.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute left-3 bottom-3 right-3 flex items-end justify-between">
          <div>
            <div className="font-semibold drop-shadow">{game.title}</div>
            <div className="text-xs drop-shadow flex items-center gap-1 opacity-90">
              <Star className="h-3 w-3"/> {game.rating}
            </div>
          </div>
          {game.discount>0 && <div className="px-2 py-1 rounded-md bg-emerald-600 text-white text-sm font-semibold">-{game.discount}%</div>}
        </div>
      </div>
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap gap-2 text-xs">
          {game.genres.slice(0,2).map(g => <Badge key={g} variant="secondary">{g}</Badge>)}
        </div>
        <div className="flex items-center gap-2">
          <div className="text-lg font-semibold">{formatPrice(finalPrice, lang==="ru"?"ru-RU":"en-US")}</div>
          {game.discount>0 && <div className={cls("text-sm line-through", dark?"text-slate-500":"text-slate-400")}>{formatPrice(game.price, lang==="ru"?"ru-RU":"en-US")}</div>}
        </div>
        <div className="flex items-center gap-2">
          <Button className="flex-1" onClick={onAdd} disabled={owned}><ShoppingCart className="h-4 w-4 mr-2"/>{T.toCart}</Button>
          <Button variant="secondary" onClick={onOpen}>{T.details}</Button>
        </div>
        {owned && <div className="text-xs text-emerald-500">{T.purchased}</div>}
      </CardContent>
    </Card>
  );
}

function LibraryView({ games, owned, installs, startInstall, startUpdate, dark, T }){
  const items = games.filter(g=>owned.includes(g.id));
  return (
    <div className="space-y-4">
      {items.length===0 && (
        <Card className={cls("p-8 text-center", dark?"bg-slate-900/60 border-slate-800":"bg-white border-slate-200")}>Нет приобретенных игр. Купите что-нибудь в Магазине.</Card>
      )}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map(g=> (
          <Card key={g.id} className={cls(dark?"bg-slate-900/60 border-slate-800":"bg-white border-slate-200")}>            
            <div className="h-36 relative">
              <img src={g.cover} className="absolute inset-0 w-full h-full object-cover rounded-t-xl"/>
            </div>
            <CardContent className="p-4 space-y-2">
              <div className="font-semibold">{g.title}</div>
              <div className="text-xs opacity-70">{T.version}: {g.version}</div>
              <div className="flex items-center gap-2 mt-2">
                {(!installs[g.id] || installs[g.id].status==='idle') && (
                  <Button onClick={()=>startInstall(g.id)}><Download className="h-4 w-4 mr-2"/>{T.install}</Button>
                )}
                {installs[g.id]?.status==='installing' && (
                  <Button variant="secondary" disabled>
                    <div className="w-24 h-2 bg-black/20 rounded mr-2 overflow-hidden">
                      <div className="h-2 bg-emerald-500" style={{width:`${installs[g.id].progress}%`}} />
                    </div>
                    {T.installing}
                  </Button>
                )}
                {installs[g.id]?.status==='installed' && (
                  <>
                    <Button>{T.play}</Button>
                    <Button variant="secondary" onClick={()=>startUpdate(g.id)}><RefreshCw className="h-4 w-4 mr-2"/>{T.update}</Button>
                  </>
                )}
                {installs[g.id]?.status==='updating' && (
                  <Button variant="secondary" disabled>
                    <div className="w-24 h-2 bg-black/20 rounded mr-2 overflow-hidden">
                      <div className="h-2 bg-blue-500" style={{width:`${installs[g.id].progress}%`}} />
                    </div>
                    {T.updating}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function AuthForm({ onSubmit, T }){
  const [email,setEmail]=useState("");
  const [pass,setPass]=useState("");
  return (
    <div className="space-y-3">
      <div>
        <div className="text-sm opacity-80 mb-1">{T.email}</div>
        <Input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/>
      </div>
      <div>
        <div className="text-sm opacity-80 mb-1">{T.password}</div>
        <Input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••••"/>
      </div>
      <div className="flex justify-end">
        <Button onClick={()=>onSubmit(email)}>{T.signIn}</Button>
      </div>
    </div>
  );
}

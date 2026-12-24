import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Gem,
  Gift,
  Heart,
  Instagram,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import type { Article, Product, ProductCategory } from '../utils/storeLogic';
import {
  formatToman,
  getCountdownParts,
  getStockSaleMetrics,
  toPersianDigits,
} from '../utils/storeLogic';
import { HERO_IMAGE, IMG } from '../data/catalog';
import { STORE_INFO } from '../data/storeInfo';
import { resolveAssetPath } from '../utils/assetPath';
import { ArticleVisual, ProductVisual } from './ProductVisual';
import { GoldFlourishDivider, OrnamentalMandala } from './OrnamentalMandala';
import type { AppPage } from './HeaderAndMobileNav';

interface HomeViewProps {
  products: Product[];
  articles: Article[];
  wishlistIds: string[];
  onNavigate: (
    page: AppPage,
    opts?: { category?: ProductCategory | 'all'; productId?: string; articleId?: string }
  ) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

const HERO_SLIDES = [
  {
    id: 'slide-natural-stones',
    kicker: 'طراحی خاص و طبیعی',
    title: 'مجموعه تخصصی\nطراحی، تولید و فروش جواهرات',
    subtitle:
      'در شوکا با انتخاب سنگ‌های طبیعی کریزوکولا، لاجورد، چشم ببر و مروارید آب شیرین، زیورآلاتی دست‌ساز با امضای طبیعت و بسته‌بندی فاخر خلق می‌کنیم.',
    cta: 'مشاهده محصولات',
    targetPage: 'shop' as const,
    targetCategory: 'all' as ProductCategory | 'all',
    image: HERO_IMAGE,
    insetImage: IMG.ringFlower,
    alt: 'مجموعه زیورآلات و دستبندهای سنگ طبیعی شوکا',
    insetAlt: 'انگشتر گل مارپیچ و مروارید شوکا',
  },
  {
    id: 'slide-pearls',
    kicker: 'درخشش مروارید و طلای ۱۸ عیار',
    title: 'انگشتر، گوشواره\nو مدال‌های دست‌ساز شوکا',
    subtitle:
      'همنشینی مروارید طبیعی آب شیرین، میناکاری ظریف و آبکاری طلای رنگ ثابت با حس اصیل و ماندگار برای استایل روزمره و رسمی.',
    cta: 'بررسی کالکشن مروارید',
    targetPage: 'product' as const,
    targetProductId: 'sh-rg-01',
    image: IMG.heroPearls,
    insetImage: IMG.earringsPearl,
    alt: 'انگشتر، گوشواره مروارید و گردنبند شوکا',
    insetAlt: 'گوشواره آویز مروارید شوکا',
  },
  {
    id: 'slide-mens-stone',
    kicker: 'کالکشن فاخر آقایان',
    title: 'سنگ‌های معدنی\nابسیدین، حدید و عقیق کلسدونی',
    subtitle:
      'ترکیب وقار سنگ‌های تیره طبیعی با یراق‌آلات برس‌خورده مات طلایی و نقره‌ای؛ انتخابی بااصالت برای هدیه‌دادن و استایل‌های رسمی.',
    cta: 'مشاهده کالکشن مردانه',
    targetPage: 'product' as const,
    targetProductId: 'sh-br-10',
    image: IMG.chalcedony,
    insetImage: IMG.mensStone,
    alt: 'دستبند مردانه عقیق کلسدونی شوکا',
    insetAlt: 'دستبند مردانه سنگ حدید شوکا',
  },
];

// Parse date string like "۱۵ آذر ۱۴۰۵" into day + month for the clean blog corner badge
function splitArticleDate(dateStr: string): { day: string; month: string } {
  const parts = dateStr.trim().split(/\s+/);
  if (parts.length >= 2) {
    return { day: parts[0], month: parts[1] };
  }
  return { day: toPersianDigits(15), month: 'آذر' };
}

interface CleanProductCardProps {
  product: Product;
  isWish: boolean;
  showStockBar?: boolean;
  compact?: boolean;
  onSelect: () => void;
  onQuickAdd: () => void;
  onToggleWishlist: () => void;
}

const CleanProductCard: React.FC<CleanProductCardProps> = ({
  product,
  isWish,
  showStockBar = false,
  compact = false,
  onSelect,
  onQuickAdd,
  onToggleWishlist,
}) => {
  const discountPercent =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;

  const stockMetrics = showStockBar ? getStockSaleMetrics(product.stock, product.reviewCount) : null;

  return (
    <article className="group h-full flex flex-col justify-between bg-white rounded-2xl border border-[#E8DEC9] hover:border-[#FDB913] p-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-18px_rgba(30,38,92,0.22)]">
      {/* Crisp Square Image Frame */}
      <div className="relative aspect-square rounded-xl bg-[#FFF9E9] overflow-hidden">
        <button
          type="button"
          onClick={onSelect}
          aria-label={`مشاهده ${product.name}`}
          className="w-full h-full block cursor-pointer"
        >
          <ProductVisual
            visualType={product.visualType}
            image={product.image}
            alt={product.name}
            className="group-hover:scale-[1.04] transition-transform duration-300"
          />
        </button>

        {discountPercent > 0 && (
          <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-[#1E265C] text-[#FDB913] text-[10px] font-bold tabular-nums pointer-events-none">
            {toPersianDigits(discountPercent)}٪-
          </span>
        )}

        <button
          type="button"
          onClick={onToggleWishlist}
          aria-label={
            isWish
              ? `حذف ${product.name} از علاقه‌مندی‌ها`
              : `افزودن ${product.name} به علاقه‌مندی‌ها`
          }
          className={`absolute top-2.5 left-2.5 w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
            isWish
              ? 'bg-[#1E265C] border-[#1E265C] text-[#FDB913]'
              : 'bg-white/95 border-[#E0D3BF] text-slate-500 hover:text-[#9A6A00] hover:border-[#FDB913]'
          }`}
        >
          <Heart className="w-3.5 h-3.5" fill={isWish ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Centered Clean Gallery Copy */}
      <div className={`flex-1 flex flex-col justify-between text-center ${compact ? 'pt-3 gap-2' : 'pt-3.5 gap-2.5'}`}>
        <button
          type="button"
          onClick={onSelect}
          className="cursor-pointer"
        >
          <h3 className="text-xs sm:text-[13px] font-bold text-[#1E265C] group-hover:text-[#9A6A00] transition-colors line-clamp-2 leading-snug min-h-[34px]">
            {product.name}
          </h3>
        </button>

        <div className="space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-center gap-x-2 gap-y-0.5">
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="text-[11px] text-slate-400 line-through tabular-nums">
                {toPersianDigits(String(Math.round(product.oldPrice)).replace(/\B(?=(\d{3})+(?!\d))/g, '٬'))}
              </span>
            )}
            <span className="text-xs sm:text-[13px] font-extrabold text-[#1E265C] tabular-nums">
              {formatToman(product.price)}
            </span>
          </div>

          {stockMetrics && (
            <div className="space-y-1 text-right pt-0.5">
              <div className="flex items-center justify-between text-[10px] font-medium text-slate-500 tabular-nums">
                <span>
                  فروخته شده: <strong className="text-[#1E265C]">{toPersianDigits(stockMetrics.sold)}</strong>
                </span>
                <span>
                  باقی‌مانده: <strong className="text-[#9A6A00]">{toPersianDigits(stockMetrics.remaining)}</strong>
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#F2E6CD] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-[#FDB913] to-[#1E265C]"
                  style={{ width: `${stockMetrics.percentSold}%` }}
                />
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onQuickAdd}
            disabled={product.stock <= 0}
            className="w-full h-9 rounded-full bg-[#FFF9E9] hover:bg-[#1E265C] text-[#1E265C] hover:text-[#FDB913] border border-[#E0D3BF] hover:border-[#1E265C] text-[11px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>افزودن به سبد</span>
          </button>
        </div>
      </div>
    </article>
  );
};

interface SideBannerShelfProps {
  id?: string;
  title: string;
  subtitleEn: string;
  bannerImage: string;
  bannerAlt: string;
  icon: React.ReactNode;
  items: Product[];
  wishlistIds: string[];
  bannerSide?: 'right' | 'left';
  onViewAll: () => void;
  onNavigate: HomeViewProps['onNavigate'];
  onQuickAdd: HomeViewProps['onQuickAdd'];
  onToggleWishlist: HomeViewProps['onToggleWishlist'];
}

const SideBannerShelf: React.FC<SideBannerShelfProps> = ({
  id,
  title,
  subtitleEn,
  bannerImage,
  bannerAlt,
  icon,
  items,
  wishlistIds,
  bannerSide = 'right',
  onViewAll,
  onNavigate,
  onQuickAdd,
  onToggleWishlist,
}) => {
  const stripRef = useRef<HTMLDivElement>(null);

  const scrollStrip = (direction: 'next' | 'prev') => {
    const el = stripRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.72;
    el.scrollBy({
      left: direction === 'next' ? -step : step,
      behavior: 'smooth',
    });
  };

  if (items.length === 0) return null;

  const bannerCard = (
    <div className="lg:col-span-3 flex">
      <div className="w-full rounded-[32px] bg-[#FFF9E9] border border-[#E8DEC9] p-5 flex flex-col items-center justify-between text-center">
        <div className="w-full aspect-[4/5] max-h-[240px] rounded-t-full rounded-b-2xl bg-white border border-[#D7BA98] p-2 overflow-hidden shadow-[0_12px_28px_-20px_rgba(30,38,92,0.28)]">
          <div className="w-full h-full rounded-t-full rounded-b-xl overflow-hidden bg-[#FFF9E9]">
            <img
              src={resolveAssetPath(bannerImage)}
              alt={bannerAlt}
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        <div className="mt-4 space-y-1.5">
          <h3 className="text-lg font-black text-[#1E265C]">{title}</h3>
          <p dir="ltr" className="text-[11px] font-medium tracking-wider text-slate-400">
            {subtitleEn}
          </p>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="mt-4 h-9 px-5 rounded-full bg-[#FDB913] hover:bg-[#E5A408] text-[#1E265C] text-xs font-bold inline-flex items-center justify-center transition-colors cursor-pointer whitespace-nowrap"
        >
          مشاهده محصولات
        </button>
      </div>
    </div>
  );

  const carouselCol = (
    <div className="lg:col-span-9 flex flex-col justify-between min-w-0">
      <div className="flex items-center justify-between gap-4 mb-4 pb-2 border-b border-[#E8DEC9]">
        <div className="inline-flex items-center gap-2.5 text-[#1E265C]">
          <span className="w-8 h-8 rounded-full bg-[#FFF9E9] border border-[#D7BA98] text-[#9A6A00] flex items-center justify-center shrink-0">
            {icon}
          </span>
          <h2 className="text-base sm:text-lg font-extrabold">{title}</h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollStrip('prev')}
            aria-label={`${title} - قبلی`}
            className="w-9 h-9 rounded-full border border-[#E0D3BF] bg-white hover:border-[#FDB913] text-[#1E265C] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollStrip('next')}
            aria-label={`${title} - بعدی`}
            className="w-9 h-9 rounded-full border border-[#E0D3BF] bg-white hover:border-[#FDB913] text-[#1E265C] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={stripRef}
        className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-1"
      >
        {items.map((product) => (
          <div
            key={product.id}
            className="w-[215px] sm:w-[225px] lg:w-[calc((100%-36px)/3.3)] xl:w-[calc((100%-48px)/4)] shrink-0"
          >
            <CleanProductCard
              product={product}
              isWish={wishlistIds.includes(product.id)}
              compact
              onSelect={() => onNavigate('product', { productId: product.id })}
              onQuickAdd={() => onQuickAdd(product)}
              onToggleWishlist={() => onToggleWishlist(product.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section id={id} className="relative overflow-hidden py-2">
      <OrnamentalMandala
        className={`hidden xl:block absolute top-1/2 -translate-y-1/2 w-[300px] h-[300px] text-[#FDB913]/25 ${
          bannerSide === 'right' ? '-left-36' : '-right-36'
        }`}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {bannerSide === 'right' ? (
            <>
              {bannerCard}
              {carouselCol}
            </>
          ) : (
            <>
              {carouselCol}
              {bannerCard}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export const HomeView: React.FC<HomeViewProps> = ({
  products,
  articles,
  wishlistIds,
  onNavigate,
  onQuickAdd,
  onToggleWishlist,
}) => {
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroDirection, setHeroDirection] = useState<'next' | 'prev'>('next');
  // Target countdown 12 days + 5 hours ahead of page load for a clean live deal clock
  const targetTimestampRef = useRef<number>(Date.now() + (12 * 86400 + 5 * 3600 + 42 * 60 + 18) * 1000);
  const [remainingMs, setRemainingMs] = useState<number>(() => targetTimestampRef.current - Date.now());

  useEffect(() => {
    const tick = window.setInterval(() => {
      setRemainingMs(Math.max(0, targetTimestampRef.current - Date.now()));
    }, 1000);
    return () => window.clearInterval(tick);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroDirection('next');
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, []);

  const goToSlide = (nextIdx: number, direction: 'next' | 'prev') => {
    setHeroDirection(direction);
    setHeroIndex((nextIdx + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[heroIndex];
  const countdown = useMemo(() => getCountdownParts(remainingMs), [remainingMs]);

  const specialOfferProducts = useMemo(() => {
    const discounted = products.filter((p) => Boolean(p.oldPrice && p.oldPrice > p.price));
    const preferredOrder = [
      'sh-br-01', // chrysocolla
      'sh-rg-01', // gold flower pearl ring
      'sh-br-04', // lapis pearl bracelet
      'sh-br-08', // mens hematite bracelet
      'sh-er-01', // pearl earrings
      'sh-br-06', // sunstone bracelet
      'sh-st-03', // bronze gift card
      'sh-br-10', // chalcedony bracelet
    ];
    const picked = preferredOrder
      .map((id) => discounted.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
    const rest = discounted.filter((p) => !preferredOrder.includes(p.id));
    return [...picked, ...rest].slice(0, 8);
  }, [products]);

  const stoneAndMensProducts = useMemo(() => {
    const bracelets = products.filter((p) => p.category === 'bracelets');
    const preferred = ['sh-br-08', 'sh-br-10', 'sh-br-05', 'sh-br-11', 'sh-br-04', 'sh-br-01', 'sh-br-06'];
    const picked = preferred
      .map((id) => bracelets.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
    const rest = bracelets.filter((p) => !preferred.includes(p.id));
    return [...picked, ...rest];
  }, [products]);

  const giftAndJewelryProducts = useMemo(() => {
    const preferred = ['sh-st-01', 'sh-rg-01', 'sh-er-01', 'sh-st-03', 'sh-st-02', 'sh-nk-01', 'sh-rg-04', 'sh-st-04'];
    const picked = preferred
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
    return picked.length >= 6 ? picked : products.filter((p) => p.category === 'sets' || p.category === 'rings').slice(0, 8);
  }, [products]);

  const featuredArticle = useMemo(
    () => articles.find((a) => a.id === 'art-unakite') ?? articles[0],
    [articles]
  );

  const secondaryArticles = useMemo(() => {
    const preferred = ['art-variscite', 'art-pearl'];
    const picked = preferred
      .map((id) => articles.find((a) => a.id === id))
      .filter((a): a is Article => Boolean(a));
    if (picked.length === 2) return picked;
    return articles.filter((a) => a.id !== featuredArticle?.id).slice(0, 2);
  }, [articles, featuredArticle]);

  const dealsRef = useRef<HTMLDivElement>(null);
  const scrollDeals = (dir: 'next' | 'prev') => {
    const el = dealsRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'next' ? -el.clientWidth * 0.72 : el.clientWidth * 0.72, behavior: 'smooth' });
  };

  const archCategories: {
    id: ProductCategory;
    title: string;
    subtitleEn: string;
    image: string;
  }[] = [
    { id: 'bracelets', title: 'دستبند سنگی', subtitleEn: 'Bracelets', image: IMG.chrysocolla },
    { id: 'rings', title: 'انگشترها', subtitleEn: 'Rings', image: IMG.ringFlower },
    { id: 'earrings', title: 'گوشواره‌ها', subtitleEn: 'Earrings', image: IMG.earringsPearl },
    { id: 'brooches', title: 'گل سینه', subtitleEn: 'Brooches', image: IMG.broochFloral },
  ];

  const extraCategories: { id: ProductCategory | 'all'; label: string }[] = [
    { id: 'necklaces', label: 'گردنبند و مدال' },
    { id: 'sets', label: 'ست و کارت هدیه' },
    { id: 'hair', label: 'اکسسوری مو' },
    { id: 'all', label: 'مشاهده همه محصولات' },
  ];

  const trustMarkers = [
    {
      icon: <Truck className="w-10 h-10 text-[#1E265C]" strokeWidth={1.35} />,
      title: 'ارسال به سراسر ایران',
      desc: 'ارسال بیمه‌شده با بسته‌بندی کادویی فاخر و پیک اختصاصی رایگان برای سفارش‌های بالای ۳ میلیون تومان.',
    },
    {
      icon: <Gem className="w-10 h-10 text-[#1E265C]" strokeWidth={1.35} />,
      title: 'تضمین اصالت سنگ طبیعی',
      desc: 'تمامی محصولات با سنگ‌های قیمتی و نیمه‌قیمتی اصل و مروارید آب شیرین همراه با کارت اصالت ارائه می‌شوند.',
    },
    {
      icon: <Award className="w-10 h-10 text-[#1E265C]" strokeWidth={1.35} />,
      title: 'تضمین خاص‌ترین طرح',
      desc: 'طراحی اختصاصی و دست‌ساز شوکا با ۷ روز ضمانت تعویض سایز و بازگشت وجه در کمال اطمینان.',
    },
  ];

  return (
    <div className="space-y-14 md:space-y-20 pb-12">
      {/* 1. Asymmetric Editorial Hero Band (White / Navy / Gold) */}
      <section className="relative bg-[#FFF9E9] overflow-hidden pt-6 pb-14 md:pt-8 md:pb-20 border-b border-[#E8DEC9]">
        <OrnamentalMandala className="hidden lg:block absolute -top-20 -right-28 w-[340px] h-[340px] text-[#FDB913]/20" />
        <OrnamentalMandala className="hidden lg:block absolute -bottom-28 -left-24 w-[320px] h-[320px] text-[#1E265C]/10" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Right Copy Column (RTL Start) */}
            <div
              key={`hero-copy-${currentSlide.id}`}
              className={`lg:col-span-6 space-y-5 text-right ${
                heroDirection === 'next' ? 'animate-hero-text-next' : 'animate-hero-text-prev'
              }`}
            >
              <p className="text-xs sm:text-sm font-bold text-[#9A6A00] tracking-wide">
                {currentSlide.kicker}
              </p>

              <h1 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-black text-[#1E265C] leading-[1.28] whitespace-pre-line text-balance">
                {currentSlide.title}
              </h1>

              <p className="text-xs sm:text-sm md:text-[15px] text-slate-600 leading-8 max-w-lg">
                {currentSlide.subtitle}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (currentSlide.targetPage === 'product' && currentSlide.targetProductId) {
                      onNavigate('product', { productId: currentSlide.targetProductId });
                    } else {
                      onNavigate('shop', { category: currentSlide.targetCategory ?? 'all' });
                    }
                  }}
                  className="min-h-[44px] sm:min-h-[46px] px-5 sm:px-7 py-2.5 rounded-full bg-[#FDB913] hover:bg-[#E5A408] text-[#1E265C] text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer shadow-[0_12px_26px_-14px_rgba(253,185,19,0.65)] whitespace-nowrap"
                >
                  <span>{currentSlide.cta}</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="min-h-[44px] sm:min-h-[46px] px-5 sm:px-6 py-2.5 rounded-full bg-white hover:bg-[#1E265C] hover:text-[#FDB913] border border-[#1E265C]/20 text-[#1E265C] text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  آرشیو فروشگاه
                </button>
              </div>

              {/* Minimal Slide Switcher Dots (Right) & Arrows (Left) */}
              <div className="pt-3 flex items-center justify-between gap-4 max-w-lg" role="tablist" aria-label="انتخاب اسلاید">
                <div className="flex items-center gap-2">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === heroIndex}
                      aria-label={`اسلاید ${toPersianDigits(idx + 1)}`}
                      onClick={() => goToSlide(idx, idx >= heroIndex ? 'next' : 'prev')}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === heroIndex ? 'w-7 bg-[#1E265C]' : 'w-2 bg-[#FDB913]/45 hover:bg-[#FDB913]'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => goToSlide(heroIndex - 1, 'prev')}
                    aria-label="اسلاید قبلی"
                    className="w-8 h-8 rounded-full border border-[#E0D3BF] bg-white hover:border-[#FDB913] text-[#1E265C] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goToSlide(heroIndex + 1, 'next')}
                    aria-label="اسلاید بعدی"
                    className="w-8 h-8 rounded-full border border-[#E0D3BF] bg-white hover:border-[#FDB913] text-[#1E265C] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Left Signature Arch Frame + Floating Circular Inset Photo */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[405px] pt-2 pl-2">
                {/* Offset Navy & Gold Arch Frame */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -top-1 right-4 -left-2 bottom-4 rounded-t-[210px] rounded-b-[28px] border border-[#1E265C]/20 pointer-events-none"
                />

                <div className="relative aspect-[4/4.15] rounded-t-[210px] rounded-b-[26px] bg-[#1E265C] p-2.5 shadow-[0_28px_60px_-24px_rgba(30,38,92,0.45)] overflow-hidden">
                  <div className="w-full h-full rounded-t-[200px] rounded-b-[18px] overflow-hidden border border-[#FDB913]/55 bg-[#141A42]">
                    <img
                      key={`hero-main-${currentSlide.id}`}
                      src={resolveAssetPath(currentSlide.image)}
                      alt={currentSlide.alt}
                      className="w-full h-full object-cover animate-hero-visual"
                    />
                  </div>
                </div>

                {/* Floating Circular Secondary Jewelry Medallion */}
                <div className="absolute -bottom-4 right-0 sm:-right-6 w-22 h-22 sm:w-26 sm:h-26 rounded-full bg-white p-1.5 shadow-[0_18px_38px_-14px_rgba(30,38,92,0.35)] border border-[#D7BA98]">
                  <img
                    key={`hero-inset-${currentSlide.id}`}
                    src={resolveAssetPath(currentSlide.insetImage)}
                    alt={currentSlide.insetAlt}
                    className="w-full h-full rounded-full object-cover animate-hero-visual"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Four Arch Category Showcase Cards with Subtle Mandala Flanks */}
      <section aria-label="دسته‌بندی‌های اصلی" className="relative overflow-hidden py-2">
        <OrnamentalMandala className="hidden lg:block absolute top-1/2 -translate-y-1/2 -right-32 w-[310px] h-[310px] text-[#FDB913]/30" />
        <OrnamentalMandala className="hidden lg:block absolute top-1/2 -translate-y-1/2 -left-32 w-[310px] h-[310px] text-[#1E265C]/15" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {archCategories.map((cat) => (
              <div
                key={cat.id}
                className="group rounded-[28px] bg-[#FFF9E9] border border-[#E8DEC9] hover:border-[#FDB913] p-4 sm:p-5 flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_-22px_rgba(30,38,92,0.24)]"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: cat.id })}
                  className="w-full aspect-square max-w-[180px] rounded-t-full rounded-b-2xl bg-white border border-[#E8DEC9] group-hover:border-[#D7BA98] p-2 overflow-hidden cursor-pointer transition-colors"
                >
                  <div className="w-full h-full rounded-t-full rounded-b-xl overflow-hidden bg-[#FFF9E9]">
                    <img
                      src={resolveAssetPath(cat.image)}
                      alt={cat.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </button>

                <h2 className="mt-4 text-sm sm:text-base font-extrabold text-[#1E265C]">
                  {cat.title}
                </h2>
                <p dir="ltr" className="text-[11px] font-medium text-slate-400 tracking-wide mt-0.5">
                  {cat.subtitleEn}
                </p>

                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: cat.id })}
                  className="mt-3.5 h-8 px-4 rounded-full bg-white group-hover:bg-[#1E265C] border border-[#E0D3BF] group-hover:border-[#1E265C] text-[#1E265C] group-hover:text-[#FDB913] text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  مشاهده محصولات
                </button>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-1 text-xs font-semibold text-[#1E265C]/80">
            {extraCategories.map((c, idx) => (
              <React.Fragment key={c.id}>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: c.id })}
                  className="hover:text-[#9A6A00] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {c.label}
                </button>
                {idx < extraCategories.length - 1 && (
                  <span className="text-[#FDB913]" aria-hidden="true">·</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Flash Sale Showcase with Title Right, Countdown Center, Arrows Left */}
      <section id="home-special-offers" className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="rounded-[32px] bg-[#FFF9E9] border border-[#E8DEC9] px-4 py-7 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-5 mb-7 pb-5 border-b border-[#E8DEC9]">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Title on Right (RTL Start) */}
              <div className="text-center md:text-right w-full md:w-auto">
                <h2 className="text-xl sm:text-2xl font-black text-[#1E265C]">
                  حراجی‌های فروشگاه شوکا
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  پیشنهادهای منتخب با تخفیف محدود و موجودی اختصاصی
                </p>
              </div>

              {/* Live Navy Countdown Clock (Center) */}
              <div className="flex items-center gap-2 sm:gap-2.5" aria-label="زمان باقی‌مانده پیشنهاد ویژه">
                {[
                  { val: countdown.seconds, label: 'ثانیه' },
                  { val: countdown.minutes, label: 'دقیقه' },
                  { val: countdown.hours, label: 'ساعت' },
                  { val: countdown.days, label: 'روز' },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="w-13 h-13 sm:w-14 sm:h-14 rounded-xl bg-[#1E265C] border border-[#303C82] flex flex-col items-center justify-center shadow-[0_8px_20px_-10px_rgba(30,38,92,0.45)]"
                  >
                    <span className="text-sm sm:text-base font-extrabold text-[#FDB913] leading-none tabular-nums">
                      {unit.val}
                    </span>
                    <span className="text-[9px] sm:text-[10px] text-white/80 mt-1">{unit.label}</span>
                  </div>
                ))}
              </div>

              {/* Arrows on Left (RTL End) */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollDeals('prev')}
                  aria-label="پیشنهاد قبلی"
                  className="w-9 h-9 rounded-full border border-[#E0D3BF] bg-white hover:border-[#FDB913] text-[#1E265C] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollDeals('next')}
                  aria-label="پیشنهاد بعدی"
                  className="w-9 h-9 rounded-full border border-[#E0D3BF] bg-white hover:border-[#FDB913] text-[#1E265C] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>

            <GoldFlourishDivider className="mx-auto" />
          </div>

          <div
            ref={dealsRef}
            className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-1"
          >
            {specialOfferProducts.map((product) => (
              <div
                key={product.id}
                className="w-[235px] sm:w-[250px] lg:w-[calc((100%-48px)/4)] shrink-0"
              >
                <CleanProductCard
                  product={product}
                  isWish={wishlistIds.includes(product.id)}
                  showStockBar
                  onSelect={() => onNavigate('product', { productId: product.id })}
                  onQuickAdd={() => onQuickAdd(product)}
                  onToggleWishlist={() => onToggleWishlist(product.id)}
                />
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="h-9 px-6 rounded-full bg-white hover:bg-[#1E265C] border border-[#E0D3BF] hover:border-[#1E265C] text-[#1E265C] hover:text-[#FDB913] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>مشاهده همه تخفیف‌ها</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Editorial Double Banner (2-up Split between Flash Sales & Bracelets) */}
      <section aria-label="بنرهای کالکشن ویژه" className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Right Banner - Deep Navy */}
          <button
            type="button"
            onClick={() => onNavigate('shop', { category: 'bracelets' })}
            className="group relative rounded-[28px] overflow-hidden bg-[#1E265C] border border-[#303C82] min-h-[210px] sm:min-h-[230px] p-6 sm:p-8 flex items-center justify-between gap-4 text-right cursor-pointer shadow-[0_18px_40px_-24px_rgba(30,38,92,0.5)]"
          >
            <div className="relative z-10 space-y-2.5 max-w-[60%]">
              <p className="text-[11px] font-bold text-[#FDB913] tracking-wide">کالکشن منتخب شوکا</p>
              <h3 className="text-lg sm:text-xl font-black text-white leading-snug">
                زیبایی لاجورد و کریزوکولا
              </h3>
              <p className="text-xs text-white/75 leading-6">
                ترکیب اصیل سنگ‌های طبیعی آبی و فیروزه‌ای با یراق طلایی ثابت
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FDB913] pt-1 group-hover:gap-2.5 transition-all">
                <span>خرید دستبندها</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-t-full rounded-b-2xl border border-[#FDB913]/50 p-1.5 bg-[#263070] shrink-0 overflow-hidden">
              <img
                src={resolveAssetPath(IMG.lapisPearl)}
                alt="کالکشن دستبند لاجورد و صدف شوکا"
                loading="lazy"
                className="w-full h-full rounded-t-full rounded-b-xl object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </button>

          {/* Left Banner - Crisp Pearl & Gold */}
          <button
            type="button"
            onClick={() => onNavigate('shop', { category: 'rings' })}
            className="group relative rounded-[28px] overflow-hidden bg-[#FFF9E9] border border-[#E8DEC9] hover:border-[#FDB913] min-h-[210px] sm:min-h-[230px] p-6 sm:p-8 flex items-center justify-between gap-4 text-right cursor-pointer transition-colors"
          >
            <div className="relative z-10 space-y-2.5 max-w-[60%]">
              <p className="text-[11px] font-bold text-[#9A6A00] tracking-wide">ظرافت دست‌ساز</p>
              <h3 className="text-lg sm:text-xl font-black text-[#1E265C] leading-snug">
                انگشترهای طلایی و مروارید
              </h3>
              <p className="text-xs text-slate-600 leading-6">
                طراحی‌های ماندگار برای درخشش روزمره و مهمانی‌های خاص
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E265C] group-hover:text-[#9A6A00] pt-1 group-hover:gap-2.5 transition-all">
                <span>مشاهده انگشترها</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-[#D7BA98] p-1.5 bg-white shrink-0 overflow-hidden shadow-sm">
              <img
                src={resolveAssetPath(IMG.ringFlower)}
                alt="انگشتر گل مارپیچ و مروارید شوکا"
                loading="lazy"
                className="w-full h-full rounded-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </button>
        </div>
      </section>

      {/* 4A. Side-Banner Shelf: Stone & Men's Bracelets (Banner Right) */}
      <SideBannerShelf
        id="home-bracelets-showcase"
        title="دستبندهای سنگی و مردانه"
        subtitleEn="Stone & Men's Jewelry"
        bannerImage={IMG.mensStone}
        bannerAlt="دستبندهای سنگی و مردانه شوکا"
        icon={<Gem className="w-4 h-4" strokeWidth={1.9} />}
        items={stoneAndMensProducts}
        wishlistIds={wishlistIds}
        bannerSide="right"
        onViewAll={() => onNavigate('shop', { category: 'bracelets' })}
        onNavigate={onNavigate}
        onQuickAdd={onQuickAdd}
        onToggleWishlist={onToggleWishlist}
      />

      {/* Editorial Triple Banner (3-up Category Strip between Bracelets & Gifts) */}
      <section aria-label="بنر سه‌تایی دسته‌بندی‌ها" className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              category: 'necklaces' as ProductCategory,
              kicker: 'ظریف و درخشان',
              title: 'گردنبند و مدال سنگی',
              cta: 'مشاهده گردنبندها',
              image: IMG.necklaceStone,
            },
            {
              category: 'brooches' as ProductCategory,
              kicker: 'طرح‌های فاخر',
              title: 'سنجاق سینه مجلسی',
              cta: 'مشاهده گل‌سینه‌ها',
              image: IMG.broochFloral,
            },
            {
              category: 'hair' as ProductCategory,
              kicker: 'اکسسوری خاص',
              title: 'کش و گیره مو مرواریدی',
              cta: 'مشاهده اکسسوری مو',
              image: IMG.hairAccessory,
            },
          ].map((banner) => (
            <button
              key={banner.category}
              type="button"
              onClick={() => onNavigate('shop', { category: banner.category })}
              className="group relative aspect-[16/10] rounded-[24px] overflow-hidden bg-[#1E265C] border border-[#E8DEC9] hover:border-[#FDB913] text-right cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-22px_rgba(30,38,92,0.45)]"
            >
              <img
                src={resolveAssetPath(banner.image)}
                alt={banner.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#141A42]/90 via-[#1E265C]/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 space-y-1">
                <p className="text-[11px] font-bold text-[#FDB913]">{banner.kicker}</p>
                <h3 className="text-base sm:text-lg font-black text-white">{banner.title}</h3>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/90 group-hover:text-[#FDB913] pt-0.5 transition-colors">
                  <span>{banner.cta}</span>
                  <ArrowLeft className="w-3 h-3" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4B. Side-Banner Shelf: Gift Sets & Pearls (Banner Left) */}
      <SideBannerShelf
        id="home-gifts-showcase"
        title="جواهرات کادویی و ست‌ها"
        subtitleEn="Gift Jewelry & Sets"
        bannerImage={IMG.giftBox}
        bannerAlt="ست‌ها و جواهرات کادویی شوکا"
        icon={<Gift className="w-4 h-4" strokeWidth={1.9} />}
        items={giftAndJewelryProducts}
        wishlistIds={wishlistIds}
        bannerSide="left"
        onViewAll={() => onNavigate('shop', { category: 'sets' })}
        onNavigate={onNavigate}
        onQuickAdd={onQuickAdd}
        onToggleWishlist={onToggleWishlist}
      />

      {/* Editorial Single Wide Banner (1-up Luxury Gift Service Banner) */}
      <section aria-label="بنر هدیه و بسته‌بندی فاخر" className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="relative overflow-hidden rounded-[28px] bg-[#1E265C] border border-[#303C82] px-6 py-7 sm:px-10 sm:py-8 shadow-[0_22px_48px_-26px_rgba(30,38,92,0.6)]">
          <OrnamentalMandala className="hidden lg:block absolute -top-20 -left-20 w-[260px] h-[260px] text-[#FDB913]/18" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2.5 text-center md:text-right max-w-xl">
              <p className="text-[11px] font-bold text-[#FDB913] tracking-wide">
                تجربه هدیه‌ای به‌یادماندنی
              </p>
              <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
                بسته‌بندی کادویی فاخر به همراه کارت اصالت سنگ طبیعی
              </h3>
              <p className="text-xs sm:text-sm text-white/75 leading-7">
                تمام سفارش‌های شوکا با جعبه اختصاصی، روبان طلایی و کارت هدیه قابل شخصی‌سازی برای عزیزانتان ارسال می‌شوند.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('shop', { category: 'sets' })}
                  className="h-10 px-6 rounded-full bg-[#FDB913] hover:bg-[#E5A408] text-[#1E265C] text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>انتخاب ست و کارت هدیه</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full border-2 border-[#FDB913]/60 p-1.5 bg-[#263070] shrink-0 overflow-hidden shadow-lg">
              <img
                src={resolveAssetPath(IMG.ringTigerEye)}
                alt="انگشتر سنگ چشم ببر با بسته‌بندی هدیه شوکا"
                loading="lazy"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Minimalist 3-Column Trust Guarantee Row */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 pt-2">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {trustMarkers.map((item, idx) => (
            <div
              key={item.title}
              className={`flex flex-col items-center text-center px-4 py-2 ${
                idx === 1 ? 'md:border-x md:border-[#E8DEC9]' : ''
              }`}
            >
              <span className="mb-4 relative flex items-center justify-center">
                {item.icon}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 -left-1 w-3.5 h-3.5 rounded-full bg-[#FDB913]/35"
                />
              </span>
              <h3 className="text-sm sm:text-base font-extrabold text-[#1E265C]">{item.title}</h3>
              <p className="text-xs text-slate-500 leading-7 mt-2 max-w-[270px]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Deep Navy About Shoucka Section + Overlapping White 2-Stat Bar */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pt-4">
        <div className="relative">
          <div className="rounded-[32px] bg-[#1E265C] border border-[#303C82] overflow-hidden shadow-[0_26px_54px_-28px_rgba(30,38,92,0.65)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 p-7 sm:p-10 lg:p-12 pb-14 lg:pb-20">
              {/* Right Editorial Copy */}
              <div className="lg:col-span-8 space-y-3.5 text-right">
                <h2 className="text-xl sm:text-2xl font-black text-white">
                  درباره گالری و فروشگاه شوکا
                </h2>
                <p dir="ltr" className="text-xs font-bold tracking-[0.24em] uppercase text-[#FDB913]">
                  Shoucka Jewelry
                </p>
                <p className="text-xs sm:text-sm text-white/80 leading-8 max-w-2xl">
                  {STORE_INFO.aboutSummary}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="h-10 px-6 rounded-full border border-[#FDB913]/65 text-[#FDB913] hover:bg-[#FDB913] hover:border-[#FDB913] hover:text-[#1E265C] text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>تماس با ما</span>
                  </button>
                </div>
              </div>

              {/* Left Protruding Pill-Shaped Showcase Image */}
              <div className="lg:col-span-4 flex justify-center lg:justify-end">
                <div className="w-[240px] h-[240px] sm:w-[270px] sm:h-[270px] rounded-full bg-[#263070] p-2.5 border border-[#FDB913]/50 shadow-xl">
                  <img
                    src={resolveAssetPath(IMG.setMoonlight)}
                    alt="ست فاخر جواهرات شوکا"
                    loading="lazy"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Floating White 2-Column Proof Stat Bar */}
          <div className="relative z-10 max-w-3xl mx-auto -mt-8 lg:-mt-10 px-3 sm:px-0">
            <div className="rounded-2xl bg-white border border-[#E8DEC9] shadow-[0_18px_40px_-20px_rgba(30,38,92,0.22)] grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-[#E8DEC9] p-5 sm:p-6 gap-5 sm:gap-0">
              <div className="flex items-center gap-4 sm:pl-6">
                <span className="w-16 h-16 rounded-full bg-[#FFF9E9] border border-[#D7BA98] flex flex-col items-center justify-center shrink-0">
                  <span className="text-lg font-black text-[#1E265C] tabular-nums leading-none">
                    {toPersianDigits(10)}+
                  </span>
                  <span className="text-[9px] font-bold text-[#9A6A00] mt-1">سال سابقه</span>
                </span>
                <div>
                  <p className="text-sm font-extrabold text-[#1E265C]">تجربه تخصصی سنگ‌های طبیعی</p>
                  <p className="text-xs text-slate-500 mt-1 leading-6">
                    تولید و عرضه مستقیم با نظارت کارگاه تخصصی {STORE_INFO.companyName}.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-5 sm:pt-0 sm:pr-6">
                <span className="w-16 h-16 rounded-full bg-[#FFF9E9] border border-[#D7BA98] flex flex-col items-center justify-center shrink-0">
                  <span className="text-lg font-black text-[#1E265C] tabular-nums leading-none">
                    {toPersianDigits(98)}٪+
                  </span>
                  <span className="text-[9px] font-bold text-[#9A6A00] mt-1">رضایت خرید</span>
                </span>
                <div>
                  <p className="text-sm font-extrabold text-[#1E265C]">اعتماد مشتریان سراسر کشور</p>
                  <p className="text-xs text-slate-500 mt-1 leading-6">
                    بسته‌بندی هدیه ایمن، ضمانت اصالت و پاسخگویی شفاف پیش و پس از خرید.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Asymmetric Editorial Magazine Section (مطالب وبلاگ) */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pt-2">
        <div className="flex items-center justify-between gap-4 mb-6 pb-3 border-b border-[#E8DEC9]">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-[#FFF9E9] border border-[#D7BA98] text-[#9A6A00] flex items-center justify-center shrink-0">
              <BookOpen className="w-4 h-4" strokeWidth={1.9} />
            </span>
            <h2 className="text-lg sm:text-xl font-black text-[#1E265C]">مجله و مطالب وبلاگ</h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('articles')}
            className="text-xs font-bold text-[#9A6A00] hover:text-[#1E265C] inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>مشاهده همه</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Featured Lead Article Card (Right Column - 7 cols) */}
          {featuredArticle && (() => {
            const { day, month } = splitArticleDate(featuredArticle.date);
            return (
              <article className="lg:col-span-7 group bg-white rounded-[28px] border border-[#E8DEC9] hover:border-[#FDB913] overflow-hidden flex flex-col transition-all duration-200 hover:shadow-[0_18px_40px_-24px_rgba(30,38,92,0.28)]">
                <button
                  type="button"
                  onClick={() => onNavigate('article', { articleId: featuredArticle.id })}
                  className="w-full h-full flex flex-col text-right cursor-pointer"
                >
                  <div className="relative aspect-[16/8.6] w-full overflow-hidden bg-[#FFF9E9]">
                    <ArticleVisual
                      article={featuredArticle}
                      className="group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 px-3 py-1.5 rounded-xl bg-[#1E265C]/92 text-center leading-none border border-[#FDB913]/45">
                      <span className="text-xs font-black text-[#FDB913] tabular-nums">{day}</span>
                      <span className="text-[10px] font-medium text-white/90 mr-1">{month}</span>
                    </div>
                  </div>

                  <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-[11px] font-semibold">
                        <span className="text-[#9A6A00]">{featuredArticle.category}</span>
                        <span className="text-[#FDB913]" aria-hidden="true">·</span>
                        <span className="text-slate-500">{featuredArticle.readTime}</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-black text-[#1E265C] group-hover:text-[#9A6A00] transition-colors leading-snug">
                        {featuredArticle.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-7 line-clamp-2">
                        {featuredArticle.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#E8DEC9]">
                      <span className="text-[11px] text-slate-500">{featuredArticle.author}</span>
                      <span className="text-xs font-bold text-[#1E265C] group-hover:text-[#9A6A00] inline-flex items-center gap-1 transition-colors">
                        <span>مطالعه مقاله</span>
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })()}

          {/* Stacked Horizontal Secondary Articles + Navy Guide Card (Left Column - 5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {secondaryArticles.map((article) => {
              const { day, month } = splitArticleDate(article.date);
              return (
                <article
                  key={article.id}
                  className="group flex-1 bg-white rounded-2xl border border-[#E8DEC9] hover:border-[#FDB913] p-3.5 transition-all duration-200 hover:shadow-[0_14px_28px_-20px_rgba(30,38,92,0.25)] flex"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate('article', { articleId: article.id })}
                    className="w-full h-full flex items-stretch gap-4 text-right cursor-pointer"
                  >
                    <div className="relative w-28 sm:w-36 min-h-[120px] rounded-xl overflow-hidden bg-[#FFF9E9] shrink-0">
                      <ArticleVisual
                        article={article}
                        className="group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5 gap-2">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-[10px] font-semibold">
                          <span className="text-[#9A6A00]">{article.category}</span>
                          <span className="text-slate-300" aria-hidden="true">|</span>
                          <span className="text-slate-500 tabular-nums">
                            {day} {month}
                          </span>
                        </div>

                        <h3 className="text-xs sm:text-sm font-extrabold text-[#1E265C] group-hover:text-[#9A6A00] transition-colors leading-snug line-clamp-2">
                          {article.title}
                        </h3>

                        <p className="text-[11px] text-slate-600 leading-5 line-clamp-2">
                          {article.excerpt}
                        </p>
                      </div>

                      <p className="text-[10px] font-medium text-slate-400">
                        {article.author} · {article.readTime}
                      </p>
                    </div>
                  </button>
                </article>
              );
            })}

            {/* Deep Navy Editorial Archive Card */}
            <button
              type="button"
              onClick={() => onNavigate('articles')}
              className="group rounded-2xl bg-[#1E265C] border border-[#303C82] hover:border-[#FDB913] px-5 py-5 flex items-center justify-between gap-4 text-right cursor-pointer transition-colors shrink-0"
            >
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-black text-white">
                  دانشنامه تخصصی سنگ‌های طبیعی
                </p>
                <p className="text-[11px] text-white/75">
                  آشنایی با خاستگاه، تشخیص اصالت و مراقبت از گوهرها
                </p>
              </div>
              <span className="w-10 h-10 rounded-full bg-[#FDB913] group-hover:bg-[#FDB913] text-[#1E265C] flex items-center justify-center shrink-0 transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 8. Deep Navy Instagram Banner */}
      <section className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="rounded-3xl bg-[#1E265C] border border-[#303C82] px-6 py-7 sm:px-10 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-[0_20px_44px_-24px_rgba(30,38,92,0.55)]">
          <div className="flex flex-col sm:flex-row items-center text-center sm:text-right gap-4">
            <span className="w-14 h-14 rounded-2xl bg-white text-[#1E265C] flex items-center justify-center shrink-0 shadow-sm">
              <Instagram className="w-7 h-7" strokeWidth={1.8} />
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white">
                اینستاگرام گالری شوکا
              </h2>
              <p className="text-xs sm:text-sm text-white/75 mt-1">
                ما هر روز از جدیدترین سنگ‌های طبیعی و ایده‌های ست‌کردن رونمایی می‌کنیم ·{' '}
                <span dir="ltr" className="text-[#FDB913] font-semibold">
                  {STORE_INFO.instagramHandle}
                </span>
              </p>
            </div>
          </div>

          <a
            href={STORE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-7 rounded-full bg-[#FDB913] hover:bg-[#E5A408] text-[#1E265C] text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <span>ما را دنبال کنید</span>
            <Instagram className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
};

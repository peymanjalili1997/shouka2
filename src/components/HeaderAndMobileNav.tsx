import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  CircleDot,
  Crown,
  Filter,
  Flower2,
  Gem,
  Gift,
  Grid2X2,
  Heart,
  HelpCircle,
  Home,
  Info,
  Instagram,
  LayoutGrid,
  Loader2,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import type { Product, ProductCategory, UserProfile } from '../utils/storeLogic';
import { formatToman, toPersianDigits } from '../utils/storeLogic';
import { PRODUCTS } from '../data/catalog';
import { STORE_INFO } from '../data/storeInfo';
import { storeApi } from '../utils/browserApi';
import { ProductVisual } from './ProductVisual';
import { ShouckaLogo } from './ShouckaLogo';

export type AppPage =
  | 'home'
  | 'shop'
  | 'product'
  | 'articles'
  | 'article'
  | 'about'
  | 'contact'
  | 'faq'
  | 'cart'
  | 'checkout'
  | 'thank-you'
  | 'dashboard';

interface HeaderAndMobileNavProps {
  currentPage: AppPage;
  cartCount: number;
  cartSubtotal?: number;
  wishlistCount?: number;
  user: UserProfile | null;
  searchQuery: string;
  mobileMenuOpen: boolean;
  shopFiltersOpen?: boolean;
  onToggleShopFilters?: () => void;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  onToggleMobileMenu: (open: boolean) => void;
  onNavigate: (
    page: AppPage,
    opts?: { category?: ProductCategory | 'all'; productId?: string }
  ) => void;
  onOpenCart: () => void;
}

interface MegaCategoryConfig {
  id: ProductCategory | 'all';
  label: string;
  subtitle: string;
  icon: React.ReactNode;
  groups: {
    heading: string;
    links: { label: string; category: ProductCategory | 'all'; productId?: string }[];
  }[];
  featuredProductId: string;
}

const MEGA_CATEGORIES: MegaCategoryConfig[] = [
  {
    id: 'all',
    label: 'همه محصولات فروشگاه',
    subtitle: 'مشاهده کامل ویترین شوکا',
    icon: <LayoutGrid className="w-4 h-4" />,
    featuredProductId: 'sh-br-01',
    groups: [
      {
        heading: 'دستبند و زیورآلات سنگی',
        links: [
          { label: 'دستبند کریزوکولا و آویز گل', category: 'bracelets', productId: 'sh-br-01' },
          { label: 'دستبند لاجورد و صدف طبیعی', category: 'bracelets', productId: 'sh-br-04' },
          { label: 'دستبند مردانه حدید نبض جسارت', category: 'bracelets', productId: 'sh-br-08' },
          { label: 'همه دستبندهای سنگ طبیعی', category: 'bracelets' },
        ],
      },
      {
        heading: 'مروارید، ست و هدیه',
        links: [
          { label: 'انگشتر گل مارپیچ و مروارید', category: 'rings', productId: 'sh-rg-01' },
          { label: 'گوشواره آویز مروارید طبیعی', category: 'earrings', productId: 'sh-er-01' },
          { label: 'ست سه‌تکه مهتاب بنفش', category: 'sets', productId: 'sh-st-01' },
          { label: 'کارت هدیه فاخر شوکا', category: 'sets', productId: 'sh-st-03' },
        ],
      },
    ],
  },
  {
    id: 'bracelets',
    label: 'دستبند سنگ طبیعی',
    subtitle: 'زنانه، مردانه و نوجوان',
    icon: <Gem className="w-4 h-4" />,
    featuredProductId: 'sh-br-01',
    groups: [
      {
        heading: 'کالکشن‌های زنانه و نوجوان',
        links: [
          { label: 'کریزوکولا و آویز طرح گل', category: 'bracelets', productId: 'sh-br-01' },
          { label: 'لاجورد و صدف طبیعی', category: 'bracelets', productId: 'sh-br-04' },
          { label: 'چشم ببر و سنگ خورشید', category: 'bracelets', productId: 'sh-br-05' },
          { label: 'نوجوان مدل مهتاب یاسی', category: 'bracelets', productId: 'sh-br-11' },
        ],
      },
      {
        heading: 'کالکشن فاخر مردانه',
        links: [
          { label: 'سنگ حدید مدل نبض جسارت', category: 'bracelets', productId: 'sh-br-08' },
          { label: 'ابسیدین دونه برفی قوت استواری', category: 'bracelets', productId: 'sh-br-09' },
          { label: 'عقیق کلسدونی نگهبان سخاوت', category: 'bracelets', productId: 'sh-br-10' },
        ],
      },
    ],
  },
  {
    id: 'rings',
    label: 'انگشتر',
    subtitle: 'طراحی مجسمه‌ای و سنگ طبیعی',
    icon: <CircleDot className="w-4 h-4" />,
    featuredProductId: 'sh-rg-01',
    groups: [
      {
        heading: 'مدل‌های برگزیده انگشتر',
        links: [
          { label: 'انگشتر گل مارپیچ و مروارید', category: 'rings', productId: 'sh-rg-01' },
          { label: 'انگشتر مینیمال مروارید و برگ', category: 'rings', productId: 'sh-rg-02' },
          { label: 'انگشتر سنگ چشم ببر کلاسیک', category: 'rings', productId: 'sh-rg-03' },
        ],
      },
      {
        heading: 'نگین‌های خاص',
        links: [
          { label: 'آمتیست و سنگ ماه', category: 'rings', productId: 'sh-rg-04' },
          { label: 'مدل‌های فری‌سایز قابل تنظیم', category: 'rings' },
        ],
      },
    ],
  },
  {
    id: 'earrings',
    label: 'گوشواره',
    subtitle: 'مروارید طبیعی و سبک',
    icon: <Sparkles className="w-4 h-4" />,
    featuredProductId: 'sh-er-01',
    groups: [
      {
        heading: 'سبک‌های گوشواره شوکا',
        links: [
          { label: 'گوشواره آویز مروارید و گره طلایی', category: 'earrings', productId: 'sh-er-01' },
          { label: 'گوشواره مینی مروارید روزمره', category: 'earrings', productId: 'sh-er-02' },
        ],
      },
      {
        heading: 'ویژه مهمانی و هدیه',
        links: [
          { label: 'گوشواره لاکچری آمتیست و ماه', category: 'earrings', productId: 'sh-er-03' },
          { label: 'گوشواره صدف و کریستال طلایی', category: 'earrings', productId: 'sh-er-04' },
        ],
      },
    ],
  },
  {
    id: 'necklaces',
    label: 'گردنبند و مدال',
    subtitle: 'میناکاری دستی و سنگ‌های قیمتی',
    icon: <Crown className="w-4 h-4" />,
    featuredProductId: 'sh-nk-01',
    groups: [
      {
        heading: 'مدال‌های محبوب شوکا',
        links: [
          { label: 'مدال گل میناکاری و مروارید', category: 'necklaces', productId: 'sh-nk-01' },
          { label: 'گردنبند ظریف لاجورد و طلایی', category: 'necklaces', productId: 'sh-nk-02' },
        ],
      },
      {
        heading: 'انتخاب بر اساس سنگ',
        links: [
          { label: 'مدال سنگ ماه و آمتیست', category: 'necklaces', productId: 'sh-nk-03' },
          { label: 'گردنبند چشم ببر طبیعی', category: 'necklaces', productId: 'sh-nk-04' },
        ],
      },
    ],
  },
  {
    id: 'brooches',
    label: 'سنجاق سینه',
    subtitle: 'گل‌های مرواریدی و شاخه‌برگ',
    icon: <Flower2 className="w-4 h-4" />,
    featuredProductId: 'sh-brch-01',
    groups: [
      {
        heading: 'سنجاق سینه‌های فاخر',
        links: [
          { label: 'طرح شاخه گل و مروارید', category: 'brooches', productId: 'sh-brch-01' },
          { label: 'مینیمال برگ و کریزوکولا', category: 'brooches', productId: 'sh-brch-02' },
          { label: 'کلکسیونی مروارید باروک', category: 'brooches', productId: 'sh-brch-03' },
        ],
      },
    ],
  },
  {
    id: 'sets',
    label: 'ست و کارت هدیه',
    subtitle: 'ست‌های سه‌تکه و هدایای فاخر',
    icon: <Gift className="w-4 h-4" />,
    featuredProductId: 'sh-st-01',
    groups: [
      {
        heading: 'ست‌های سه‌تکه لوکس',
        links: [
          { label: 'ست سه‌تکه مهتاب بنفش', category: 'sets', productId: 'sh-st-01' },
          { label: 'ست سه‌تکه مهتاب دریایی', category: 'sets', productId: 'sh-st-02' },
        ],
      },
      {
        heading: 'کارت هدیه شوکا',
        links: [
          { label: 'کارت هدیه برنز (۵ میلیون)', category: 'sets', productId: 'sh-st-03' },
          { label: 'کارت هدیه نقره‌ای (۱۰ میلیون)', category: 'sets', productId: 'sh-st-04' },
          { label: 'کارت هدیه طلایی (۲۰ میلیون)', category: 'sets', productId: 'sh-st-05' },
        ],
      },
    ],
  },
  {
    id: 'hair',
    label: 'کش و گیره مو',
    subtitle: 'اکسسوری مو مرواریدی و طلایی',
    icon: <Sparkles className="w-4 h-4" />,
    featuredProductId: 'sh-hr-01',
    groups: [
      {
        heading: 'اکسسوری‌های مو',
        links: [
          { label: 'ست گیره و کش مو مرواریدی', category: 'hair', productId: 'sh-hr-01' },
          { label: 'کش مو دکمه‌ای با نگین صدف', category: 'hair', productId: 'sh-hr-02' },
          { label: 'گیره مو برگ و مروارید طبیعی', category: 'hair', productId: 'sh-hr-03' },
        ],
      },
    ],
  },
];

export const HeaderAndMobileNav: React.FC<HeaderAndMobileNavProps> = ({
  currentPage,
  cartCount,
  cartSubtotal = 0,
  wishlistCount = 0,
  user,
  searchQuery,
  mobileMenuOpen,
  shopFiltersOpen = false,
  onToggleShopFilters,
  onSearchChange,
  onSearchSubmit,
  onToggleMobileMenu,
  onNavigate,
  onOpenCart,
}) => {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);
  const [megaHovered, setMegaHovered] = useState(false);
  const [megaPinned, setMegaPinned] = useState(false);
  const megaMenuOpen = megaPinned || megaHovered;
  const [activeMegaId, setActiveMegaId] = useState<ProductCategory | 'all'>('all');

  const [ajaxOpen, setAjaxOpen] = useState(false);
  const [ajaxLoading, setAjaxLoading] = useState(false);
  const [ajaxResults, setAjaxResults] = useState<Product[]>([]);
  const [ajaxTotal, setAjaxTotal] = useState(0);

  const closeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const desktopSearchInputRef = useRef<HTMLInputElement>(null);

  const closeMegaMenu = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMegaPinned(false);
    setMegaHovered(false);
  };

  useEffect(() => {
    if (desktopSearchOpen) {
      const t = window.setTimeout(() => desktopSearchInputRef.current?.focus(), 60);
      return () => window.clearTimeout(t);
    }
  }, [desktopSearchOpen]);

  useEffect(() => {
    if (!mobileMenuOpen && !megaMenuOpen && !ajaxOpen && !desktopSearchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onToggleMobileMenu(false);
        setMegaPinned(false);
        setMegaHovered(false);
        setAjaxOpen(false);
        setDesktopSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen, megaMenuOpen, ajaxOpen, desktopSearchOpen, onToggleMobileMenu]);

  useEffect(() => {
    if (!megaMenuOpen && !ajaxOpen && !desktopSearchOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaPinned(false);
        setMegaHovered(false);
        setAjaxOpen(false);
        setDesktopSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [megaMenuOpen, ajaxOpen, desktopSearchOpen]);

  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setAjaxResults([]);
      setAjaxTotal(0);
      setAjaxLoading(false);
      return;
    }

    const controller = new AbortController();
    setAjaxLoading(true);
    const timer = window.setTimeout(async () => {
      try {
        const data = await storeApi.searchProducts(trimmed, controller.signal);
        setAjaxResults(data.results);
        setAjaxTotal(data.total);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setAjaxResults([]);
        }
      } finally {
        setAjaxLoading(false);
      }
    }, 140);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [searchQuery]);

  const openMegaMenu = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setAjaxOpen(false);
    setDesktopSearchOpen(false);
    setMegaHovered(true);
  };

  const scheduleCloseMegaMenu = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setMegaHovered(false);
    }, 160);
  };

  const togglePinMegaMenu = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (megaPinned) {
      closeMegaMenu();
    } else {
      setAjaxOpen(false);
      setDesktopSearchOpen(false);
      setMegaPinned(true);
    }
  };

  const activeMegaConfig = useMemo(
    () => MEGA_CATEGORIES.find((c) => c.id === activeMegaId) ?? MEGA_CATEGORIES[0],
    [activeMegaId]
  );

  const featuredMegaProduct: Product = useMemo(
    () => PRODUCTS.find((p) => p.id === activeMegaConfig.featuredProductId) ?? PRODUCTS[0],
    [activeMegaConfig]
  );

  const handleSearchSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    setAjaxOpen(false);
    setDesktopSearchOpen(false);
    setMobileSearchOpen(false);
    closeMegaMenu();
    onSearchSubmit(searchQuery);
  };

  const handleSelectAjaxProduct = (productId: string) => {
    setAjaxOpen(false);
    setDesktopSearchOpen(false);
    setMobileSearchOpen(false);
    closeMegaMenu();
    onNavigate('product', { productId });
  };

  const handleMegaNavigate = (
    page: AppPage,
    opts?: { category?: ProductCategory | 'all'; productId?: string }
  ) => {
    closeMegaMenu();
    setAjaxOpen(false);
    setDesktopSearchOpen(false);
    onNavigate(page, opts);
  };

  const drawerCategories: {
    id: ProductCategory | 'all';
    label: string;
    icon: React.ReactNode;
  }[] = [
    { id: 'all', label: 'همه محصولات فروشگاه', icon: <Grid2X2 className="w-4 h-4" /> },
    { id: 'bracelets', label: 'دستبند سنگ طبیعی', icon: <Gem className="w-4 h-4" /> },
    { id: 'rings', label: 'انگشتر', icon: <CircleDot className="w-4 h-4" /> },
    { id: 'earrings', label: 'گوشواره', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'necklaces', label: 'گردنبند و مدال', icon: <Crown className="w-4 h-4" /> },
    { id: 'brooches', label: 'سنجاق سینه', icon: <Flower2 className="w-4 h-4" /> },
    { id: 'sets', label: 'ست و کارت هدیه', icon: <Gift className="w-4 h-4" /> },
    { id: 'hair', label: 'کش و گیره مو', icon: <Sparkles className="w-4 h-4" /> },
  ];

  const renderAjaxResultsPanel = () => {
    if (!searchQuery.trim()) return null;
    return (
      <div
        role="region"
        aria-label="نتایج زنده جستجو"
        className="absolute inset-x-0 top-full mt-2 z-50 bg-white border border-[#E0D3BF] rounded-2xl shadow-[0_24px_56px_-18px_rgba(30,38,92,0.22)] overflow-hidden animate-sheet-up"
      >
        {ajaxLoading ? (
          <div className="p-5 flex items-center justify-center gap-2 text-xs text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin text-[#E5A408]" />
            <span>در حال جستجوی زنده محصولات...</span>
          </div>
        ) : ajaxResults.length === 0 ? (
          <div className="p-5 text-center space-y-1">
            <p className="text-xs font-semibold text-[#1E265C]">
              محصولی با عبارت «{searchQuery}» یافت نشد.
            </p>
            <p className="text-[11px] text-slate-500">
              نام سنگ (مثلاً کریزوکولا، چشم ببر، لاجورد، مروارید) یا دسته را امتحان کنید.
            </p>
          </div>
        ) : (
          <div>
            <div className="px-4 py-2.5 bg-[#FFF9E9] border-b border-[#E0D3BF] flex items-center justify-between text-[11px] text-slate-600">
              <span>نتایج زنده جستجو</span>
              <span className="tabular-nums font-bold text-[#9A6A00]">
                {toPersianDigits(ajaxTotal)} محصول پیدا شد
              </span>
            </div>
            <ul className="divide-y divide-[#F6EEDB] max-h-[340px] overflow-y-auto">
              {ajaxResults.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectAjaxProduct(p.id)}
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-[#FFF9E9] transition-colors text-right cursor-pointer"
                  >
                    <span className="w-12 h-12 rounded-xl overflow-hidden bg-[#FFF9E9] border border-[#E0D3BF] shrink-0">
                      <ProductVisual
                        visualType={p.visualType}
                        image={p.image}
                        alt={p.name}
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs sm:text-sm font-semibold text-[#1E265C] truncate">
                        {p.name}
                      </span>
                      <span className="block text-[11px] text-slate-500 mt-0.5">
                        {p.categoryLabel} · {p.brand}
                      </span>
                    </span>
                    <span className="text-xs font-bold text-[#9A6A00] tabular-nums shrink-0">
                      {formatToman(p.price)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                setAjaxOpen(false);
                setDesktopSearchOpen(false);
                setMobileSearchOpen(false);
                onSearchSubmit(searchQuery);
              }}
              className="w-full py-3 px-4 bg-[#FFF9E9] hover:bg-[#F2E6CD] border-t border-[#E0D3BF] text-xs font-bold text-[#1E265C] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>مشاهده همه نتایج در آرشیو فروشگاه</span>
              <ArrowLeft className="w-3.5 h-3.5 text-[#E5A408]" />
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <header ref={headerRef} className="relative z-40 bg-[#FFF9E9] md:bg-[#FFF9E9]">
        {/* Desktop Woodmart Jewelry Inspired Multi-Tier Header with Floating Center Medallion */}
        <div className="hidden md:block">
          {/* Top Quiet Utility Strip */}
          <div className="max-w-7xl mx-auto px-6 h-10 flex items-center justify-between text-[11px] font-medium text-slate-600">
            <nav aria-label="لینک‌های کمکی" className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => handleMegaNavigate('shop')}
                className="hover:text-[#1E265C] transition-colors cursor-pointer whitespace-nowrap"
              >
                فروشگاه
              </button>
              <button
                type="button"
                onClick={() => handleMegaNavigate('contact')}
                className="hover:text-[#1E265C] transition-colors cursor-pointer whitespace-nowrap"
              >
                تماس با ما
              </button>
              <button
                type="button"
                onClick={() => handleMegaNavigate('articles')}
                className="hover:text-[#1E265C] transition-colors cursor-pointer whitespace-nowrap"
              >
                مجله شوکا
              </button>
              <button
                type="button"
                onClick={() => handleMegaNavigate('faq')}
                className="hover:text-[#1E265C] transition-colors cursor-pointer whitespace-nowrap"
              >
                سوالات متداول
              </button>
            </nav>

            <div className="flex items-center gap-4 text-[#1E265C]/80">
              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="صفحه اینستاگرام شوکا"
                className="inline-flex items-center gap-1.5 hover:text-[#9A6A00] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span dir="ltr" className="hidden lg:inline">{STORE_INFO.instagramHandle}</span>
              </a>
              <span className="h-3 w-px bg-slate-300" aria-hidden="true" />
              <span className="text-[11px] text-slate-500">ارسال رایگان سفارش‌های بالای ۳ میلیون تومان</span>
            </div>
          </div>

          {/* Main Floating Header Assembly: White Action Capsule + Center Overlapping Circular Medallion + Deep Navy Nav Capsule */}
          <div className="max-w-7xl mx-auto px-6 pb-3 relative">
            <div className="relative">
              {/* Row 1: Crisp White Rounded Pill Strip */}
              <div className="bg-white border border-[#E8DEC9] rounded-full h-[64px] px-5 lg:px-7 flex items-center justify-between shadow-[0_10px_30px_-20px_rgba(30,38,92,0.18)]">
                {/* Right Side (RTL start): Account & Phone */}
                <div className="flex items-center gap-4 lg:gap-5 w-[42%] justify-start">
                  <button
                    type="button"
                    onClick={() => handleMegaNavigate('dashboard')}
                    className={`inline-flex items-center gap-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      currentPage === 'dashboard'
                        ? 'text-[#9A6A00]'
                        : 'text-[#1E265C] hover:text-[#9A6A00]'
                    }`}
                  >
                    <User className="w-4 h-4 text-[#E5A408]" strokeWidth={2} />
                    <span className="truncate max-w-[140px]">
                      {user ? user.name : 'ورود / ثبت‌نام'}
                    </span>
                  </button>

                  <span className="h-4 w-px bg-[#E8DEC9]" aria-hidden="true" />

                  <a
                    href={`tel:${STORE_INFO.phoneLandlineRaw}`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#1E265C] hover:text-[#9A6A00] whitespace-nowrap transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#E5A408]" strokeWidth={2} />
                    <span dir="ltr" className="tabular-nums">
                      {STORE_INFO.phoneLandlineDisplay}
                    </span>
                  </a>
                </div>

                {/* Spacer for Floating Center Circular Medallion */}
                <div className="w-[164px] shrink-0" aria-hidden="true" />

                {/* Left Side (RTL end): Search, Wishlist, Navy Cart Pill */}
                <div className="flex items-center gap-2.5 lg:gap-3.5 w-[42%] justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setDesktopSearchOpen((v) => !v);
                      setAjaxOpen(true);
                      closeMegaMenu();
                    }}
                    aria-label="جستجو در فروشگاه"
                    aria-expanded={desktopSearchOpen}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                      desktopSearchOpen
                        ? 'bg-[#1E265C] text-[#FDB913]'
                        : 'text-[#1E265C] hover:bg-[#FFF9E9] hover:text-[#9A6A00]'
                    }`}
                  >
                    {desktopSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" strokeWidth={2} />}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMegaNavigate('dashboard')}
                    aria-label={`علاقه‌مندی‌ها (${toPersianDigits(wishlistCount)} کالا)`}
                    className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#1E265C] hover:bg-[#FFF9E9] hover:text-[#9A6A00] transition-colors cursor-pointer"
                  >
                    <Heart className="w-4 h-4" strokeWidth={2} />
                    {wishlistCount > 0 && (
                      <span className="absolute top-1 right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#FDB913] text-[#1E265C] text-[9px] font-bold flex items-center justify-center tabular-nums">
                        {toPersianDigits(wishlistCount)}
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onOpenCart}
                    aria-label={`سبد خرید (${toPersianDigits(cartCount)} کالا)`}
                    className="h-11 px-4 rounded-full bg-[#1E265C] hover:bg-[#263070] text-white inline-flex items-center gap-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_8px_20px_-10px_rgba(30,38,92,0.55)]"
                  >
                    <span className="relative flex items-center justify-center">
                      <ShoppingBag className="w-4 h-4 text-[#FDB913]" strokeWidth={2} />
                      {cartCount > 0 && (
                        <span className="absolute -top-2 -left-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#FDB913] text-[#1E265C] text-[9px] font-extrabold flex items-center justify-center tabular-nums">
                          {toPersianDigits(cartCount)}
                        </span>
                      )}
                    </span>
                    <span className="tabular-nums text-[11px] font-bold">
                      {cartCount > 0
                        ? formatToman(cartSubtotal)
                        : '۰ تومان'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Row 2: Deep Navy Rounded Navigation Capsule */}
              <div className="mt-2 bg-[#1E265C] border border-[#303C82] rounded-full h-[50px] px-6 lg:px-8 flex items-center justify-between shadow-[0_12px_28px_-16px_rgba(30,38,92,0.45)]">
                {/* Right Nav Links (RTL Start) */}
                <nav aria-label="منوی اصلی" className="flex items-center gap-5 lg:gap-7 w-[42%] justify-start text-xs lg:text-[13px] font-medium text-white/90">
                  <div
                    onMouseEnter={openMegaMenu}
                    onMouseLeave={scheduleCloseMegaMenu}
                    className="relative h-[50px] flex items-center"
                  >
                    <button
                      type="button"
                      aria-expanded={megaMenuOpen}
                      aria-controls="desktop-mega-menu"
                      onClick={togglePinMegaMenu}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        megaMenuOpen ? 'text-[#FDB913] font-semibold' : 'text-white hover:text-[#FDB913]'
                      }`}
                    >
                      <LayoutGrid className="w-4 h-4 text-[#FDB913]" strokeWidth={1.9} />
                      <span>دسته‌بندی‌ها</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          megaMenuOpen ? 'rotate-180 text-[#FDB913]' : 'text-white/70'
                        }`}
                      />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleMegaNavigate('home')}
                    className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      currentPage === 'home' ? 'text-[#FDB913] font-bold' : 'hover:text-[#FDB913]'
                    }`}
                  >
                    خانه
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMegaNavigate('shop')}
                    className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      currentPage === 'shop' || currentPage === 'product'
                        ? 'text-[#FDB913] font-bold'
                        : 'hover:text-[#FDB913]'
                    }`}
                  >
                    فروشگاه
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMegaNavigate('about')}
                    className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer hidden lg:inline-block ${
                      currentPage === 'about' ? 'text-[#FDB913] font-bold' : 'hover:text-[#FDB913]'
                    }`}
                  >
                    درباره ما
                  </button>
                </nav>

                {/* Spacer below center medallion */}
                <div className="w-[164px] shrink-0" aria-hidden="true" />

                {/* Left Quick Category Links (RTL End) */}
                <nav aria-label="دسته‌بندی‌های برگزیده" className="flex items-center gap-5 lg:gap-7 w-[42%] justify-end text-xs lg:text-[13px] font-medium text-white/90">
                  <button
                    type="button"
                    onClick={() => handleMegaNavigate('shop', { category: 'rings' })}
                    className="whitespace-nowrap shrink-0 hover:text-[#FDB913] transition-colors cursor-pointer"
                  >
                    انگشتر
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMegaNavigate('shop', { category: 'necklaces' })}
                    className="whitespace-nowrap shrink-0 hover:text-[#FDB913] transition-colors cursor-pointer"
                  >
                    گردنبند
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMegaNavigate('shop', { category: 'bracelets' })}
                    className="whitespace-nowrap shrink-0 hover:text-[#FDB913] transition-colors cursor-pointer"
                  >
                    دستبند
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMegaNavigate('shop', { category: 'earrings' })}
                    className="whitespace-nowrap shrink-0 hover:text-[#FDB913] transition-colors cursor-pointer"
                  >
                    گوشواره
                  </button>
                </nav>
              </div>

              {/* Iconic Floating Center Circular White Medallion Logo */}
              <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-[52%] flex justify-center z-20">
                <button
                  type="button"
                  onClick={() => handleMegaNavigate('home')}
                  aria-label="صفحه اصلی شوکا"
                  className="pointer-events-auto w-[158px] h-[158px] rounded-full bg-white border border-[#D7BA98] ring-4 ring-white shadow-[0_14px_38px_-14px_rgba(30,38,92,0.28)] flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-[#E5A408]"
                >
                  <span className="w-[144px] h-[144px] rounded-full border border-dashed border-[#FFCA42]/75 flex items-center justify-center pb-0.5">
                    <ShouckaLogo centered />
                  </span>
                </button>
              </div>
            </div>

            {/* Expandable Desktop AJAX Live Search Overlay */}
            {desktopSearchOpen && (
              <div className="max-w-2xl mx-auto mt-3 relative z-50 animate-sheet-up">
                <form onSubmit={handleSearchSubmitForm} className="relative">
                  <label htmlFor="desktop-header-search" className="sr-only">
                    جستجوی زنده در محصولات
                  </label>
                  <Search className="w-4 h-4 text-[#E5A408] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={desktopSearchInputRef}
                    id="desktop-header-search"
                    type="search"
                    autoComplete="off"
                    value={searchQuery}
                    onFocus={() => setAjaxOpen(true)}
                    onChange={(e) => {
                      onSearchChange(e.target.value);
                      setAjaxOpen(true);
                    }}
                    placeholder="جستجوی آنی در دستبند، انگشتر، سنگ طبیعی، مروارید..."
                    className="w-full h-12 pr-11 pl-28 rounded-full bg-white border border-[#FDB913] shadow-[0_16px_40px_-18px_rgba(30,38,92,0.26)] text-sm text-[#1E265C] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FDB913]/30"
                  />
                  <button
                    type="submit"
                    className="absolute left-1.5 top-1/2 -translate-y-1/2 h-9 px-5 rounded-full bg-[#1E265C] hover:bg-[#263070] text-[#FDB913] text-xs font-bold cursor-pointer transition-colors"
                  >
                    جستجو
                  </button>
                </form>
                {ajaxOpen && renderAjaxResultsPanel()}
              </div>
            )}

            {/* Full-Width Minimal Mega Menu Panel */}
            {megaMenuOpen && (
              <div
                id="desktop-mega-menu"
                onMouseEnter={openMegaMenu}
                onMouseLeave={scheduleCloseMegaMenu}
                className="absolute inset-x-6 top-[calc(100%-8px)] z-50 animate-sheet-up"
              >
                <div className="bg-white border border-[#E0D3BF] rounded-3xl shadow-[0_28px_64px_-22px_rgba(30,38,92,0.26)] overflow-hidden">
                  <div className="grid grid-cols-12 min-h-[340px]">
                    <div className="col-span-3 bg-[#FFF9E9] border-l border-[#E0D3BF] p-4 space-y-1">
                      <p className="px-3 pb-2 text-[11px] font-semibold text-slate-500">
                        دسته‌بندی‌های فروشگاه
                      </p>
                      {MEGA_CATEGORIES.map((cat) => {
                        const isActive = cat.id === activeMegaId;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onMouseEnter={() => setActiveMegaId(cat.id)}
                            onFocus={() => setActiveMegaId(cat.id)}
                            onClick={() => handleMegaNavigate('shop', { category: cat.id })}
                            className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-right transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-white border border-[#D7BA98] text-[#1E265C] shadow-2xs'
                                : 'border border-transparent text-slate-700 hover:bg-white/75 hover:text-[#1E265C]'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                                  isActive
                                    ? 'bg-[#1E265C] text-[#FDB913]'
                                    : 'bg-white border border-[#E0D3BF] text-[#9A6A00]'
                                }`}
                              >
                                {cat.icon}
                              </span>
                              <span className="min-w-0">
                                <span className="block text-xs font-bold truncate">{cat.label}</span>
                                <span className="block text-[10px] text-slate-500 truncate mt-0.5">
                                  {cat.subtitle}
                                </span>
                              </span>
                            </span>
                            <ChevronLeft
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isActive ? 'text-[#E5A408]' : 'text-slate-400'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>

                    <div className="col-span-5 p-6 flex flex-col justify-between bg-white">
                      <div className="space-y-6">
                        <div className="flex items-center justify-between border-b border-[#F6EEDB] pb-3">
                          <div>
                            <h3 className="text-base font-extrabold text-[#1E265C]">
                              {activeMegaConfig.label}
                            </h3>
                            <p className="text-xs text-slate-500 mt-0.5">{activeMegaConfig.subtitle}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              handleMegaNavigate('shop', { category: activeMegaConfig.id })
                            }
                            className="text-xs font-semibold text-[#9A6A00] hover:text-[#1E265C] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                          >
                            <span>مشاهده همه</span>
                            <ArrowLeft className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                          {activeMegaConfig.groups.map((group) => (
                            <div key={group.heading} className="space-y-2.5">
                              <p className="text-xs font-bold text-[#1E265C]">{group.heading}</p>
                              <ul className="space-y-2">
                                {group.links.map((item) => (
                                  <li key={item.label}>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (item.productId) {
                                          handleMegaNavigate('product', { productId: item.productId });
                                        } else {
                                          handleMegaNavigate('shop', { category: item.category });
                                        }
                                      }}
                                      className="text-xs text-slate-600 hover:text-[#9A6A00] transition-colors text-right flex items-center gap-1.5 cursor-pointer"
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#FDB913] shrink-0" />
                                      <span className="leading-relaxed">{item.label}</span>
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#F6EEDB] flex items-center justify-between text-[11px] text-slate-500">
                        <span>تضمین اصالت سنگ‌های طبیعی شوکا + ۷ روز ضمانت بازگشت وجه</span>
                        <button
                          type="button"
                          onClick={() => handleMegaNavigate('shop', { category: 'all' })}
                          className="font-bold text-[#1E265C] hover:text-[#9A6A00] cursor-pointer"
                        >
                          آرشیو کامل
                        </button>
                      </div>
                    </div>

                    <div className="col-span-4 p-6 bg-[#FFF9E9] border-r border-[#F6EEDB] flex flex-col justify-between">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] font-bold text-[#9A6A00]">
                          پیشنهاد برگزیده این دسته
                        </span>
                        <span className="text-[11px] text-slate-500">{featuredMegaProduct.brand}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleMegaNavigate('product', { productId: featuredMegaProduct.id })
                        }
                        className="group flex-1 rounded-2xl bg-white border border-[#E0D3BF] hover:border-[#FDB913] p-4 flex flex-col justify-between text-right transition-colors cursor-pointer"
                      >
                        <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#FFF9E9]">
                          <ProductVisual
                            visualType={featuredMegaProduct.visualType}
                            image={featuredMegaProduct.image}
                            alt={featuredMegaProduct.name}
                            className="group-hover:scale-[1.03] transition-transform duration-300"
                          />
                        </div>

                        <div className="pt-3 space-y-1.5">
                          <p className="text-xs sm:text-sm font-bold text-[#1E265C] group-hover:text-[#9A6A00] line-clamp-1">
                            {featuredMegaProduct.name}
                          </p>
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-xs font-bold text-[#1E265C] tabular-nums">
                              {formatToman(featuredMegaProduct.price)}
                            </span>
                            <span className="text-[11px] font-semibold text-[#9A6A00] inline-flex items-center gap-1">
                              <span>مشاهده</span>
                              <ChevronLeft className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Sticky App Top Bar (54px) */}
        <div className="flex md:hidden sticky top-0 z-40 items-center justify-between px-3 h-[54px] bg-white border-b border-[#E8DEC9]">
          <button
            type="button"
            onClick={() => onToggleMobileMenu(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'بستن منوی موبایل' : 'باز کردن منوی موبایل'}
            aria-expanded={mobileMenuOpen}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-[#1E265C] hover:bg-[#FFF9E9] active:scale-95 transition-transform cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => handleMegaNavigate('home')}
            className="flex items-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FDB913] rounded-lg"
          >
            <ShouckaLogo compact />
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen((v) => !v);
              setAjaxOpen(true);
            }}
            aria-label="جستجو در فروشگاه"
            aria-expanded={mobileSearchOpen}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-[#1E265C] hover:bg-[#FFF9E9] active:scale-95 transition-transform cursor-pointer"
          >
            {mobileSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Inline AJAX Search Strip */}
        {mobileSearchOpen && (
          <form
            onSubmit={handleSearchSubmitForm}
            className="md:hidden px-3 pb-3 pt-2 bg-white border-b border-[#E8DEC9] animate-sheet-up relative"
          >
            <div className="relative">
              <Search className="w-4 h-4 text-[#E5A408] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                autoComplete="off"
                value={searchQuery}
                onFocus={() => setAjaxOpen(true)}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setAjaxOpen(true);
                }}
                placeholder="جستجوی آنی سنگ طبیعی یا زیورآلات..."
                className="w-full h-11 pr-9 pl-20 rounded-full bg-[#FFF9E9] border border-[#E0D3BF] text-sm text-[#1E265C] focus:outline-none focus:border-[#FDB913]"
              />
              <button
                type="submit"
                className="absolute left-1.5 top-1/2 -translate-y-1/2 h-8 px-4 rounded-full bg-[#1E265C] text-[#FDB913] text-xs font-bold"
              >
                جستجو
              </button>
            </div>
            {ajaxOpen && renderAjaxResultsPanel()}
          </form>
        )}
      </header>

      {/* Animated Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="منوی ناوبری موبایل"
        >
          <div
            className="fixed inset-0 bg-[#141A42]/50 backdrop-blur-xs transition-opacity"
            onClick={() => onToggleMobileMenu(false)}
          />

          <div className="relative w-[84%] max-w-[330px] h-full bg-white border-l border-[#E0D3BF] shadow-2xl flex flex-col justify-between overflow-y-auto animate-drawer-rtl">
            <div>
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#303C82] bg-[#1E265C]">
                <ShouckaLogo compact inverted />
                <button
                  type="button"
                  onClick={() => onToggleMobileMenu(false)}
                  aria-label="بستن منو"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-white/80 hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('dashboard');
                    onToggleMobileMenu(false);
                  }}
                  className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-[#FFF9E9] border border-[#E0D3BF] hover:border-[#FDB913] transition-colors text-right"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#1E265C] text-[#FDB913] flex items-center justify-center">
                      <User className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#1E265C]">
                        {user ? user.name : 'ورود / ثبت‌نام'}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {user
                          ? `سطح ${user.tier} · ${toPersianDigits(user.clubPoints)} امتیاز`
                          : 'دسترسی به سفارش‌ها و پنل کاربری'}
                      </p>
                    </div>
                  </div>
                  <ChevronLeft className="w-4 h-4 text-slate-400" />
                </button>
              </div>

              <div className="px-4 pb-4">
                <p className="px-2 pb-2 text-xs font-semibold text-slate-500">دسته‌بندی محصولات</p>
                <div className="space-y-1">
                  {drawerCategories.map((cat, idx) => (
                    <button
                      key={cat.id}
                      type="button"
                      style={{ animationDelay: `${idx * 35}ms` }}
                      onClick={() => {
                        onNavigate('shop', { category: cat.id });
                        onToggleMobileMenu(false);
                      }}
                      className="animate-menu-item w-full min-h-[44px] flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-[#1E265C] hover:bg-[#FFF9E9] hover:text-[#9A6A00] transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-[#FFF9E9] border border-[#E0D3BF] text-[#9A6A00] flex items-center justify-center">
                          {cat.icon}
                        </span>
                        {cat.label}
                      </span>
                      <ChevronLeft className="w-4 h-4 text-slate-400" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="px-4 py-3 border-t border-[#E0D3BF] space-y-1">
                <button
                  type="button"
                  style={{ animationDelay: '240ms' }}
                  onClick={() => {
                    onNavigate('articles');
                    onToggleMobileMenu(false);
                  }}
                  className="animate-menu-item w-full min-h-[44px] flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-[#1E265C] hover:bg-[#FFF9E9]"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#FFF9E9] border border-[#E0D3BF] text-[#9A6A00] flex items-center justify-center">
                      <BookOpen className="w-4 h-4" />
                    </span>
                    مجله شوکا و راهنمای خرید
                  </span>
                  <ChevronLeft className="w-4 h-4 text-slate-400" />
                </button>

                <button
                  type="button"
                  style={{ animationDelay: '275ms' }}
                  onClick={() => {
                    onNavigate('about');
                    onToggleMobileMenu(false);
                  }}
                  className="animate-menu-item w-full min-h-[44px] flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-[#1E265C] hover:bg-[#FFF9E9]"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#FFF9E9] border border-[#E0D3BF] text-[#9A6A00] flex items-center justify-center">
                      <Info className="w-4 h-4" />
                    </span>
                    درباره شوکا
                  </span>
                  <ChevronLeft className="w-4 h-4 text-slate-400" />
                </button>

                <button
                  type="button"
                  style={{ animationDelay: '310ms' }}
                  onClick={() => {
                    onNavigate('faq');
                    onToggleMobileMenu(false);
                  }}
                  className="animate-menu-item w-full min-h-[44px] flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-[#1E265C] hover:bg-[#FFF9E9]"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#FFF9E9] border border-[#E0D3BF] text-[#9A6A00] flex items-center justify-center">
                      <HelpCircle className="w-4 h-4" />
                    </span>
                    سوالات متداول
                  </span>
                  <ChevronLeft className="w-4 h-4 text-slate-400" />
                </button>

                <button
                  type="button"
                  style={{ animationDelay: '345ms' }}
                  onClick={() => {
                    onNavigate('contact');
                    onToggleMobileMenu(false);
                  }}
                  className="animate-menu-item w-full min-h-[44px] flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-[#1E265C] hover:bg-[#FFF9E9]"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#FFF9E9] border border-[#E0D3BF] text-[#9A6A00] flex items-center justify-center">
                      <Phone className="w-4 h-4" />
                    </span>
                    تماس با ما
                  </span>
                  <ChevronLeft className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>

            <div className="p-4 border-t border-[#E0D3BF] bg-[#FFF9E9] space-y-2">
              <a
                href={`tel:${STORE_INFO.phoneLandlineRaw}`}
                className="w-full min-h-[44px] flex items-center justify-center gap-2 rounded-xl bg-[#1E265C] text-white text-sm font-semibold"
              >
                <Phone className="w-4 h-4 text-[#FDB913]" />
                <span>مشاوره خرید: <span dir="ltr">{STORE_INFO.phoneLandlineDisplay}</span></span>
              </a>
              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[40px] flex items-center justify-center gap-2 rounded-xl bg-white border border-[#E0D3BF] text-[#1E265C] text-xs font-semibold"
              >
                <Instagram className="w-4 h-4 text-[#E5A408]" />
                <span>اینستاگرام: <span dir="ltr">{STORE_INFO.instagramHandle}</span></span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Fixed Bottom App Navigation Bar (Mobile Thumb Zone — 60px high) */}
      <nav
        aria-label="نوار پایین اپلیکیشن"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E8DEC9] pb-safe"
      >
        <div
          className={`grid ${
            currentPage === 'shop' ? 'grid-cols-5' : 'grid-cols-4'
          } h-[60px] items-center`}
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
              currentPage === 'home' ? 'text-[#1E265C]' : 'text-slate-500'
            }`}
          >
            <Home className="w-5 h-5" strokeWidth={currentPage === 'home' ? 2.25 : 1.75} />
            <span className="text-[11px] font-semibold whitespace-nowrap">خانه</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
              currentPage === 'shop' || currentPage === 'product'
                ? 'text-[#1E265C]'
                : 'text-slate-500'
            }`}
          >
            <Grid2X2
              className="w-5 h-5"
              strokeWidth={currentPage === 'shop' || currentPage === 'product' ? 2.25 : 1.75}
            />
            <span className="text-[11px] font-semibold whitespace-nowrap">فروشگاه</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`سبد خرید (${toPersianDigits(cartCount)} کالا)`}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-1 cursor-pointer relative transition-colors ${
              currentPage === 'cart' || currentPage === 'checkout' || currentPage === 'thank-you'
                ? 'text-[#1E265C]'
                : 'text-slate-700'
            }`}
          >
            <span className="relative flex items-center justify-center">
              <ShoppingBag
                className="w-5 h-5 text-[#E5A408]"
                strokeWidth={
                  currentPage === 'cart' || currentPage === 'checkout' || currentPage === 'thank-you'
                    ? 2.25
                    : 1.9
                }
              />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -left-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#1E265C] text-[#FDB913] text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {toPersianDigits(cartCount)}
                </span>
              )}
            </span>
            <span className="text-[11px] font-semibold text-[#1E265C] whitespace-nowrap">سبد خرید</span>
          </button>

          {currentPage === 'shop' && (
            <button
              type="button"
              onClick={onToggleShopFilters}
              aria-expanded={shopFiltersOpen}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                shopFiltersOpen ? 'text-[#1E265C]' : 'text-slate-500'
              }`}
            >
              <Filter className="w-5 h-5" strokeWidth={shopFiltersOpen ? 2.25 : 1.75} />
              <span className="text-[11px] font-semibold whitespace-nowrap">فیلتر</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
              currentPage === 'dashboard' ? 'text-[#1E265C]' : 'text-slate-500'
            }`}
          >
            <User className="w-5 h-5" strokeWidth={currentPage === 'dashboard' ? 2.25 : 1.75} />
            <span className="text-[11px] font-semibold whitespace-nowrap">
              {user ? 'پنل من' : 'ورود'}
            </span>
          </button>
        </div>
      </nav>
    </>
  );
};

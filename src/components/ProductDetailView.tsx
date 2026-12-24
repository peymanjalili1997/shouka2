import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BadgeCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Heart,
  Home,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  formatToman,
  toPersianDigits,
  type Product,
  type ProductCategory,
  type ProductReview,
} from '../utils/storeLogic';
import { buildProductGallery } from '../utils/gallery';
import { ProductVisual } from './ProductVisual';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
  reviews: ProductReview[];
  isWishlisted: boolean;
  onNavigateHome: () => void;
  onNavigateShop: (category?: ProductCategory) => void;
  onSelectProduct: (productId: string) => void;
  onAddToCart: (product: Product, colorName: string, storage?: string) => void;
  onToggleWishlist: (productId: string) => void;
  onSubmitReview: (
    productId: string,
    author: string,
    rating: number,
    comment: string
  ) => Promise<string | null>;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  relatedProducts,
  reviews,
  isWishlisted,
  onNavigateHome,
  onNavigateShop,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  onSubmitReview,
}) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? 'اصلی');
  const [selectedStorage, setSelectedStorage] = useState<string | undefined>(
    product.storages?.[0]
  );
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [reviewSaved, setReviewSaved] = useState(false);

  const gallerySlides = useMemo(() => buildProductGallery(product), [product]);
  const activeSlide = gallerySlides[activeSlideIndex] ?? gallerySlides[0];

  useEffect(() => {
    setSelectedColor(product.colors[0]?.name ?? 'اصلی');
    setSelectedStorage(product.storages?.[0]);
    setActiveSlideIndex(0);
    setLightboxOpen(false);
    setZoomLevel(1);
    setReviewError(null);
    setReviewSaved(false);
  }, [product]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setZoomLevel(1);
        setActiveSlideIndex((prev) => (prev - 1 + gallerySlides.length) % gallerySlides.length);
      } else if (e.key === 'ArrowLeft') {
        setZoomLevel(1);
        setActiveSlideIndex((prev) => (prev + 1) % gallerySlides.length);
      } else if (e.key === '+' || e.key === '=') {
        setZoomLevel((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))));
      } else if (e.key === '-') {
        setZoomLevel((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, gallerySlides.length]);

  const stepSlide = (delta: number) => {
    setZoomLevel(1);
    setActiveSlideIndex((prev) => (prev + delta + gallerySlides.length) % gallerySlides.length);
  };

  const openLightboxAt = (idx: number) => {
    setActiveSlideIndex(idx);
    setZoomLevel(1);
    setLightboxOpen(true);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReviewError(null);
    setReviewSaved(false);
    const err = await onSubmitReview(product.id, authorName, rating, comment);
    if (err) {
      setReviewError(err);
    } else {
      setAuthorName('');
      setComment('');
      setRating(5);
      setReviewSaved(true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10 space-y-8">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="مسیر صفحه"
        className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-zinc-500"
      >
        <button
          type="button"
          onClick={onNavigateHome}
          className="inline-flex items-center gap-1.5 hover:text-[#9A6A00] transition-colors cursor-pointer"
        >
          <Home className="w-3.5 h-3.5 text-[#9A6A00]" />
          <span>خانه</span>
        </button>
        <ChevronLeft className="w-3.5 h-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
        <button
          type="button"
          onClick={() => onNavigateShop()}
          className="hover:text-[#9A6A00] transition-colors cursor-pointer"
        >
          فروشگاه محصولات
        </button>
        <ChevronLeft className="w-3.5 h-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
        <button
          type="button"
          onClick={() => onNavigateShop(product.category)}
          className="hover:text-[#9A6A00] transition-colors cursor-pointer"
        >
          {product.categoryLabel}
        </button>
        <ChevronLeft className="w-3.5 h-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
        <span
          className="font-semibold text-[#1E265C] truncate max-w-[200px] sm:max-w-md"
          aria-current="page"
        >
          {product.name}
        </span>
      </nav>

      {/* Main Purchase Header Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-white border border-[#E8DEC9] rounded-3xl p-5 sm:p-8">
        {/* Interactive Multi-Angle Product Gallery + Lightbox Trigger */}
        <div className="lg:col-span-5 space-y-3.5">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#FFF9E9] border border-[#E8DEC9] group">
            <button
              type="button"
              onClick={() => openLightboxAt(activeSlideIndex)}
              aria-label={`بزرگ‌نمایی ${activeSlide.caption}`}
              className="w-full h-full block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#FDB913]"
            >
              <ProductVisual
                visualType={activeSlide.visualType}
                image={activeSlide.image}
                alt={activeSlide.caption}
                className="group-hover:scale-[1.03] transition-transform duration-300"
              />
            </button>

            {gallerySlides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  aria-label="تصویر قبلی محصول"
                  className="w-9 h-9 rounded-xl bg-white/90 hover:bg-white border border-[#DDD0BE] text-zinc-800 flex items-center justify-center shadow-xs absolute right-3 top-1/2 -translate-y-1/2 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  aria-label="تصویر بعدی محصول"
                  className="w-9 h-9 rounded-xl bg-white/90 hover:bg-white border border-[#DDD0BE] text-zinc-800 flex items-center justify-center shadow-xs absolute left-3 top-1/2 -translate-y-1/2 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </>
            )}

            <div className="absolute bottom-3 inset-x-3 flex items-center justify-between pointer-events-none">
              <span className="px-2.5 py-1 rounded-lg bg-[#1E265C]/75 text-white text-[11px] font-medium tabular-nums backdrop-blur-xs">
                {toPersianDigits(activeSlideIndex + 1)} / {toPersianDigits(gallerySlides.length)}
              </span>

              <button
                type="button"
                onClick={() => openLightboxAt(activeSlideIndex)}
                className="pointer-events-auto inline-flex items-center gap-1.5 h-8 px-3 rounded-xl bg-white/95 hover:bg-white border border-[#DDD0BE] text-zinc-800 hover:text-[#9A6A00] text-[11px] font-semibold shadow-xs transition-colors cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5 text-[#9A6A00]" />
                <span>بزرگ‌نمایی</span>
              </button>
            </div>
          </div>

          {/* Thumbnail Selector Strip */}
          {gallerySlides.length > 1 && (
            <div className="grid grid-cols-4 gap-2.5" role="list" aria-label="تصاویر گالری محصول">
              {gallerySlides.map((slide, idx) => {
                const isActive = idx === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlideIndex(idx)}
                    aria-label={`نمایش ${slide.caption}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`aspect-square rounded-xl overflow-hidden bg-[#FFF9E9] border-2 transition-all cursor-pointer p-0.5 ${
                      isActive
                        ? 'border-[#FDB913] ring-2 ring-[#FDB913]/20'
                        : 'border-[#E8DEC9] hover:border-[#D7BA98] opacity-80 hover:opacity-100'
                    }`}
                  >
                    <span className="w-full h-full rounded-lg overflow-hidden block">
                      <ProductVisual
                        visualType={slide.visualType}
                        image={slide.image}
                        alt={slide.caption}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="grid grid-cols-3 gap-2.5 text-[11px] sm:text-xs text-zinc-600 pt-1">
            <div className="p-2.5 rounded-xl bg-[#FFF9E9] border border-[#E8DEC9] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#9A6A00] shrink-0" />
              <span className="truncate">تضمین اصالت سنگ</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#FFF9E9] border border-[#E8DEC9] flex items-center gap-1.5">
              <BadgeCheck className="w-4 h-4 text-[#9A6A00] shrink-0" />
              <span className="truncate">اصالت تضمینی</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#FFF9E9] border border-[#E8DEC9] flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#9A6A00] shrink-0" />
              <span className="truncate">ارسال بیمه‌شده</span>
            </div>
          </div>
        </div>

        {/* Purchase Details */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
              <span className="font-semibold text-[#9A6A00]">{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                امتیاز {toPersianDigits(product.rating)} ({toPersianDigits(product.reviewCount + reviews.length)} نظر)
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E265C] mt-2">
              {product.name}
            </h1>

            <p className="text-sm text-zinc-600 mt-3 leading-relaxed">
              {product.shortDesc}
            </p>
          </div>

          {/* Color Selector */}
          <div className="space-y-2.5 pt-2 border-t border-[#F2E6CD]">
            <p className="text-xs font-semibold text-zinc-700">
              رنگ انتخاب‌شده: <span className="text-[#9A6A00]">{selectedColor}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((color) => {
                const active = selectedColor === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color.name)}
                    className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
                      active
                        ? 'border-[#FDB913] bg-[#FFF9E9] text-[#1E265C] font-semibold'
                        : 'border-[#E8DEC9] bg-white text-zinc-600 hover:border-zinc-400'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Storage / Variant Selector */}
          {product.storages && product.storages.length > 0 && (
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-zinc-700">سایز / انتخاب:</p>
              <div className="flex flex-wrap gap-2.5">
                {product.storages.map((st) => {
                  const active = selectedStorage === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setSelectedStorage(st)}
                      className={`min-h-[40px] px-4 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1E265C] text-white border-[#1E265C]'
                          : 'bg-white text-zinc-700 border-[#E8DEC9] hover:border-[#FDB913]'
                      }`}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Price & Actions Box */}
          <div className="p-5 rounded-2xl bg-[#FFF9E9] border border-[#E8DEC9] space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-zinc-500">{product.warranty}</p>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-xl sm:text-2xl font-extrabold text-[#1E265C] tabular-nums">
                    {formatToman(product.price)}
                  </span>
                  {product.oldPrice && (
                    <span className="text-xs text-zinc-400 line-through tabular-nums">
                      {formatToman(product.oldPrice)}
                    </span>
                  )}
                </div>
              </div>
              <span className="text-xs font-semibold text-[#9A6A00] tabular-nums">
                {product.stock > 0
                  ? `موجود در انبار (${toPersianDigits(product.stock)})`
                  : 'ناموجود'}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={() => onAddToCart(product, selectedColor, selectedStorage)}
                className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-[#1E265C] hover:bg-[#263070] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
              >
                <ShoppingBag className="w-4 h-4 text-[#FDB913]" />
                <span>افزودن به سبد خرید</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
                className={`min-w-[48px] min-h-[48px] rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                  isWishlisted
                    ? 'bg-[#FDB913] border-[#FDB913] text-[#1E265C]'
                    : 'bg-white border-[#E8DEC9] text-zinc-700 hover:border-[#FDB913]'
                }`}
              >
                <Heart className="w-5 h-5" fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-2.5">
            <h2 className="text-sm font-bold text-[#1E265C]">ویژگی‌های کلیدی محصول</h2>
            <ul className="space-y-2">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-700">
                  <CheckCircle2 className="w-4 h-4 text-[#FDB913] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Rich Details & Sticky Product Sidebar (Specs + Related Products) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Column: Editorial Description & Customer Reviews */}
        <div className="lg:col-span-8 space-y-8">
          <section className="rounded-3xl bg-white border border-[#E8DEC9] p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-bold text-[#1E265C]">معرفی تخصصی و بررسی محصول</h2>
            <p className="text-sm sm:text-[15px] text-zinc-700 leading-[1.9]">
              {product.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#F2E6CD] text-xs text-zinc-600">
              <div className="p-3.5 rounded-xl bg-[#FFF9E9]">
                <p className="font-bold text-[#1E265C]">تضمین اصالت سنگ طبیعی</p>
                <p className="mt-1 leading-relaxed">
                  انتخاب دقیق سنگ‌های طبیعی و مروارید پرورشی همراه با کارت اصالت و راهنمای نگهداری شوکا.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FFF9E9]">
                <p className="font-bold text-[#1E265C]">۷ روز ضمانت بازگشت و تعویض</p>
                <p className="mt-1 leading-relaxed">
                  در صورت مغایرت با مشخصات یا آسیب در ارسال، تعویض و مرجوعی سریع با هماهنگی پشتیبانی انجام می‌شود.
                </p>
              </div>
            </div>
          </section>

          {/* Reviews & Submission */}
          <section className="bg-white border border-[#E8DEC9] rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#1E265C]">دیدگاه خریداران</h2>
              <span className="text-xs text-zinc-500 tabular-nums">
                {toPersianDigits(reviews.length)} دیدگاه ثبت‌شده
              </span>
            </div>

            <div className="space-y-4">
              {reviews.length === 0 ? (
                <p className="text-sm text-zinc-500 py-4">
                  هنوز دیدگاهی برای این محصول ثبت نشده است. اولین نظر را ثبت کنید.
                </p>
              ) : (
                reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 rounded-2xl bg-[#FFF9E9] border border-[#E8DEC9] space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#1E265C]">{rev.author}</span>
                        {rev.verified && (
                          <span className="text-[#9A6A00]">· خریدار تاییدشده</span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-[#FDB913] tabular-nums">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span>{toPersianDigits(rev.rating)}</span>
                        <span className="text-zinc-400 mr-1">· {rev.date}</span>
                      </div>
                    </div>
                    <p className="text-sm text-zinc-700 leading-relaxed">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleReviewSubmit} className="pt-4 border-t border-[#E8DEC9] space-y-3">
              <h3 className="text-sm font-semibold text-[#1E265C]">ثبت دیدگاه جدید</h3>
              {reviewError && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                  {reviewError}
                </p>
              )}
              {reviewSaved && (
                <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                  دیدگاه شما با موفقیت ثبت شد.
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="rev-author" className="block text-xs text-zinc-600 mb-1">
                    نام شما
                  </label>
                  <input
                    id="rev-author"
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="مثلاً مهرداد علوی"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FFF9E9] border border-[#E8DEC9] text-sm focus:outline-none focus:border-[#FDB913] focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="rev-rating" className="block text-xs text-zinc-600 mb-1">
                    امتیاز شما
                  </label>
                  <select
                    id="rev-rating"
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FFF9E9] border border-[#E8DEC9] text-sm focus:outline-none focus:border-[#FDB913] focus:bg-white"
                  >
                    <option value={5}>۵ از ۵ — عالی</option>
                    <option value={4}>۴ از ۵ — بسیار خوب</option>
                    <option value={3}>۳ از ۵ — متوسط</option>
                    <option value={2}>۲ از ۵ — ضعیف</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="rev-comment" className="block text-xs text-zinc-600 mb-1">
                  متن دیدگاه
                </label>
                <textarea
                  id="rev-comment"
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="تجربه خود از کیفیت ساخت، باتری یا ارسال را بنویسید..."
                  className="w-full p-3.5 rounded-xl bg-[#FFF9E9] border border-[#E8DEC9] text-sm focus:outline-none focus:border-[#FDB913] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1E265C] hover:bg-[#263070] text-white text-xs sm:text-sm font-semibold cursor-pointer"
              >
                ارسال دیدگاه
              </button>
            </form>
          </section>
        </div>

        {/* Sticky Sidebar: Technical Specs & Related Products */}
        <aside
          aria-label="مشخصات فنی و محصولات مرتبط"
          className="lg:col-span-4 space-y-6 lg:sticky lg:top-[132px]"
        >
          {/* Technical Specs Box */}
          <section className="rounded-3xl bg-[#FFF9E9] border border-[#E8DEC9] p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#9A6A00]" />
              <h2 className="text-base font-bold text-[#1E265C]">مشخصات فنی محصول</h2>
            </div>
            <dl className="divide-y divide-[#E7D9C6]">
              {product.specs.map((spec) => (
                <div key={spec.label} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                  <dt className="text-zinc-500 shrink-0">{spec.label}</dt>
                  <dd className="font-semibold text-[#1E265C] text-left tabular-nums leading-relaxed">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Related Products Box */}
          {relatedProducts.length > 0 && (
            <section className="rounded-3xl bg-white border border-[#E8DEC9] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#1E265C]">محصولات مرتبط</h2>
                <span className="text-[11px] text-zinc-500">پیشنهاد مکمل</span>
              </div>

              <div className="space-y-3">
                {relatedProducts.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectProduct(rel.id)}
                    className="group w-full p-3 rounded-2xl bg-[#FFF9E9] hover:bg-white border border-[#E8DEC9] hover:border-[#FDB913] flex items-center gap-3 text-right transition-colors cursor-pointer"
                  >
                    <span className="w-14 h-14 rounded-xl overflow-hidden bg-white border border-[#E8DEC9] shrink-0">
                      <ProductVisual
                        visualType={rel.visualType}
                        image={rel.image}
                        alt={rel.name}
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-bold text-[#1E265C] group-hover:text-[#9A6A00] truncate">
                        {rel.name}
                      </span>
                      <span className="block text-[11px] text-zinc-500 mt-0.5">
                        {rel.categoryLabel} · {rel.brand}
                      </span>
                      <span className="block text-xs font-bold text-[#9A6A00] mt-1 tabular-nums">
                        {formatToman(rel.price)}
                      </span>
                    </span>
                    <ChevronLeft className="w-4 h-4 text-zinc-400 group-hover:text-[#9A6A00] shrink-0" />
                  </button>
                ))}
              </div>
            </section>
          )}
        </aside>
      </div>

      {/* Professional Lightbox Gallery Modal */}
      {lightboxOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`گالری تصاویر ${product.name}`}
            className="fixed inset-0 z-[100] h-[100dvh] w-screen bg-[#141A42]/92 backdrop-blur-md flex flex-col justify-between p-3 sm:p-6 overflow-hidden"
            onClick={() => setLightboxOpen(false)}
          >
            {/* Top Toolbar */}
            <div
              className="flex items-center justify-between gap-3 text-white max-w-6xl w-full mx-auto shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-white truncate">{activeSlide.caption}</p>
                <p className="text-[11px] text-zinc-300 tabular-nums mt-0.5">
                  تصویر {toPersianDigits(activeSlideIndex + 1)} از {toPersianDigits(gallerySlides.length)}
                </p>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                  disabled={zoomLevel <= 1}
                  aria-label="کوچک‌نمایی"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>

                <span className="hidden sm:inline-flex items-center justify-center min-w-[54px] h-10 px-2.5 rounded-xl bg-white/10 border border-white/15 text-xs font-semibold text-[#FFE399] tabular-nums">
                  {toPersianDigits(Math.round(zoomLevel * 100))}٪
                </span>

                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))))}
                  disabled={zoomLevel >= 2.25}
                  aria-label="بزرگ‌نمایی بیشتر"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>

                {zoomLevel > 1 && (
                  <button
                    type="button"
                    onClick={() => setZoomLevel(1)}
                    aria-label="بازنشانی بزرگ‌نمایی"
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="بستن گالری"
                  className="w-11 h-11 rounded-xl bg-white text-[#1E265C] hover:bg-[#FFF9E9] flex items-center justify-center transition-colors cursor-pointer mr-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Center Image Stage */}
            <div
              className="relative flex-1 min-h-0 flex items-center justify-center gap-2 sm:gap-4 my-2 sm:my-3 max-w-6xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {gallerySlides.length > 1 && (
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  aria-label="تصویر قبلی"
                  className="z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}

              <div
                onClick={() => setZoomLevel((z) => (z === 1 ? 1.75 : 1))}
                className="relative w-[min(68vw,380px)] h-[min(56dvh,380px)] sm:w-[min(68vw,540px)] sm:h-[min(62dvh,540px)] rounded-3xl overflow-hidden bg-white border border-white/15 shadow-2xl flex items-center justify-center cursor-zoom-in"
              >
                <div
                  style={{ transform: `scale(${zoomLevel})` }}
                  className="w-full h-full transition-transform duration-300 ease-out"
                >
                  <ProductVisual
                    visualType={activeSlide.visualType}
                    image={activeSlide.image}
                    alt={activeSlide.caption}
                  />
                </div>
              </div>

              {gallerySlides.length > 1 && (
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  aria-label="تصویر بعدی"
                  className="z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Bottom Thumbnail Strip */}
            <div
              className="flex items-center justify-center gap-2.5 overflow-x-auto no-scrollbar max-w-3xl w-full mx-auto pb-1 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              {gallerySlides.map((slide, idx) => {
                const active = idx === activeSlideIndex;
                return (
                  <button
                    key={`lb-${slide.id}`}
                    type="button"
                    onClick={() => {
                      setActiveSlideIndex(idx);
                      setZoomLevel(1);
                    }}
                    aria-label={`انتخاب ${slide.caption}`}
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer bg-white p-0.5 ${
                      active
                        ? 'border-[#FDB913] scale-105 shadow-lg'
                        : 'border-white/20 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <span className="w-full h-full rounded-lg overflow-hidden block">
                      <ProductVisual
                        visualType={slide.visualType}
                        image={slide.image}
                        alt={slide.caption}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

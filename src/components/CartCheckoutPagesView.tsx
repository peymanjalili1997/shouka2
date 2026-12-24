import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Store,
  Tag,
  Trash2,
  Truck,
  User,
} from 'lucide-react';
import {
  calculateCartSummary,
  calculateShippingCost,
  DELIVERY_DAYS,
  DELIVERY_TIME_WINDOWS,
  formatToman,
  SHIPPING_METHODS,
  toPersianDigits,
  validateIranMobile,
  type Address,
  type CartItem,
  type Order,
  type ShippingMethodId,
  type UserProfile,
} from '../utils/storeLogic';
import { ProductVisual } from './ProductVisual';

const CheckoutStepper: React.FC<{
  activeStep: 1 | 2 | 3;
  onGoCart?: () => void;
}> = ({ activeStep, onGoCart }) => {
  const steps = [
    { num: 1 as const, label: 'سبد خرید' },
    { num: 2 as const, label: 'نشانی و تسویه حساب' },
    { num: 3 as const, label: 'تکمیل و ثبت نهایی' },
  ];

  return (
    <nav aria-label="مراحل خرید" className="mb-8">
      <ol className="flex items-center justify-center gap-2 sm:gap-5 flex-wrap">
        {steps.map((s, idx) => {
          const isCompleted = activeStep > s.num || activeStep === 3;
          const isCurrent = activeStep === s.num && activeStep !== 3;
          const clickable = s.num === 1 && activeStep === 2 && Boolean(onGoCart);

          const badge = (
            <span
              className={`w-8 h-8 rounded-xl text-xs font-bold flex items-center justify-center transition-colors ${
                isCompleted
                  ? 'bg-emerald-600 text-white'
                  : isCurrent
                    ? 'bg-[#FDB913] text-[#1E265C]'
                    : 'bg-[#FFF9E9] border border-[#DDD0BE] text-zinc-500'
              }`}
            >
              {isCompleted ? <Check className="w-4 h-4" /> : toPersianDigits(s.num)}
            </span>
          );

          const labelEl = (
            <span
              className={`text-xs sm:text-sm font-semibold ${
                isCurrent || isCompleted ? 'text-[#1E265C]' : 'text-zinc-500'
              }`}
            >
              {s.label}
            </span>
          );

          return (
            <React.Fragment key={s.num}>
              <li className="flex items-center gap-2.5">
                {clickable ? (
                  <button
                    type="button"
                    onClick={onGoCart}
                    className="flex items-center gap-2.5 hover:opacity-80 transition-opacity cursor-pointer"
                  >
                    {badge}
                    {labelEl}
                  </button>
                ) : (
                  <div className="flex items-center gap-2.5">
                    {badge}
                    {labelEl}
                  </div>
                )}
              </li>
              {idx < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`hidden sm:block w-10 h-px ${
                    activeStep > s.num ? 'bg-emerald-400' : 'bg-[#DDD0BE]'
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};

interface CartPageViewProps {
  items: CartItem[];
  promoCode: string;
  onPromoCodeChange: (code: string) => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onGoToShop: () => void;
  onGoCheckout: () => void;
  onSelectProduct: (id: string) => void;
}

export const CartPageView: React.FC<CartPageViewProps> = ({
  items,
  promoCode,
  onPromoCodeChange,
  onUpdateQty,
  onRemoveItem,
  onGoToShop,
  onGoCheckout,
  onSelectProduct,
}) => {
  const summary = calculateCartSummary(items, promoCode);
  const progressPercent = Math.min(
    100,
    Math.round((summary.subtotal / summary.freeShippingThreshold) * 100)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
      <CheckoutStepper activeStep={1} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8DEC9] pb-5 mb-7">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E265C]">
          سبد خرید شما
          {summary.itemCount > 0 && (
            <span className="text-base font-medium text-zinc-500 mr-2 tabular-nums">
              ({toPersianDigits(summary.itemCount)} کالا)
            </span>
          )}
        </h1>

        <button
          type="button"
          onClick={onGoToShop}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-[#9A6A00] cursor-pointer self-start sm:self-auto"
        >
          <span>افزودن کالاهای بیشتر از فروشگاه</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl bg-[#FFF9E9] border border-[#E8DEC9] py-16 px-6 text-center max-w-2xl mx-auto space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-white border border-[#DDD0BE] text-[#9A6A00] flex items-center justify-center mx-auto">
            <ShoppingBag className="w-8 h-8" strokeWidth={1.7} />
          </div>
          <h2 className="text-xl font-bold text-[#1E265C]">سبد خرید شما هنوز خالی است</h2>
          <p className="text-sm text-zinc-600 leading-relaxed max-w-md mx-auto">
            برای خرید دستبندهای سنگ طبیعی، انگشتر، گوشواره مروارید و ست‌های فاخر شوکا به ویترین فروشگاه سر بزنید.
          </p>
          <button
            type="button"
            onClick={onGoToShop}
            className="min-h-[46px] px-7 py-2.5 rounded-xl bg-[#1E265C] hover:bg-[#263070] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <span>مشاهده محصولات فروشگاه</span>
            <ArrowLeft className="w-4 h-4 text-[#FDB913]" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Right Column: Items + Free Shipping Progress */}
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-2xl bg-[#FFF9E9] border border-[#E8DEC9] p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                <span className="flex items-center gap-2 font-semibold text-zinc-800">
                  <Truck className="w-4 h-4 text-[#9A6A00] shrink-0" />
                  {summary.shippingCost === 0
                    ? 'ارسال بیمه‌شده این سفارش برای شما کاملاً رایگان محاسبه شد.'
                    : `با افزودن ${formatToman(summary.freeShippingThreshold - summary.subtotal)} دیگر، ارسال رایگان فعال می‌شود.`}
                </span>
                <span className="text-xs font-bold text-[#9A6A00] tabular-nums shrink-0">
                  {toPersianDigits(progressPercent)}٪
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#E8DEC9] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-[#CFA649] to-[#9A6A00] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="space-y-3.5">
              {items.map((item, idx) => (
                <article
                  key={`${item.productId}-${item.colorName}-${item.storage ?? ''}`}
                  className="rounded-2xl bg-white border border-[#E8DEC9] p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:items-center justify-between"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item.productId)}
                      className="w-24 h-24 rounded-2xl overflow-hidden bg-[#FFF9E9] border border-[#E8DEC9] shrink-0 cursor-pointer"
                    >
                      <ProductVisual
                        visualType={item.visualType}
                        image={item.image}
                        alt={item.name}
                      />
                    </button>

                    <div className="min-w-0 space-y-1.5">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item.productId)}
                        className="text-right cursor-pointer"
                      >
                        <h2 className="text-sm sm:text-base font-bold text-[#1E265C] hover:text-[#9A6A00] transition-colors">
                          {item.name}
                        </h2>
                      </button>
                      <p className="text-xs text-zinc-500">
                        رنگ: {item.colorName}
                        {item.storage ? ` · سایز: ${item.storage}` : ''}
                      </p>
                      <p className="text-xs text-zinc-500 tabular-nums">
                        قیمت واحد: {formatToman(item.price)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#F2E6CD]">
                    <div className="inline-flex items-center border border-[#DDD0BE] rounded-xl bg-[#FFF9E9]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, 1)}
                        aria-label={`افزایش تعداد ${item.name}`}
                        className="w-9 h-9 flex items-center justify-center text-zinc-700 hover:text-[#9A6A00] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs sm:text-sm font-bold tabular-nums">
                        {toPersianDigits(item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, -1)}
                        aria-label={`کاهش تعداد ${item.name}`}
                        className="w-9 h-9 flex items-center justify-center text-zinc-700 hover:text-[#9A6A00] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-left min-w-[120px]">
                      <p className="text-sm sm:text-base font-extrabold text-[#1E265C] tabular-nums">
                        {formatToman(item.price * item.quantity)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(idx)}
                      aria-label={`حذف ${item.name}`}
                      className="w-9 h-9 rounded-xl border border-transparent hover:border-red-200 hover:bg-red-50 flex items-center justify-center text-zinc-400 hover:text-red-600 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Left Sticky Summary Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <div className="rounded-3xl bg-[#FFF9E9] border border-[#E8DEC9] p-5 sm:p-6 space-y-5">
              <h2 className="text-base font-bold text-[#1E265C] pb-3 border-b border-[#E7D9C6]">
                خلاصه صورت‌حساب
              </h2>

              <div className="space-y-2">
                <label
                  htmlFor="cart-promo-input"
                  className="text-xs font-medium text-zinc-700 flex items-center gap-1.5"
                >
                  <Tag className="w-3.5 h-3.5 text-[#9A6A00]" />
                  <span>کد تخفیف (کد نمونه: SHOUCKA10)</span>
                </label>
                <input
                  id="cart-promo-input"
                  type="text"
                  value={promoCode}
                  onChange={(e) => onPromoCodeChange(e.target.value)}
                  placeholder="SHOUCKA10"
                  dir="ltr"
                  className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#DDD0BE] text-xs text-left focus:outline-none focus:border-[#FDB913]"
                />
                {summary.promoApplied && (
                  <p className="text-xs text-emerald-700 font-medium">
                    تخفیف ۱۰٪ ویژه همراهان شوکا اعمال شد.
                  </p>
                )}
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm pt-2 border-t border-[#E7D9C6]">
                <div className="flex justify-between text-zinc-600">
                  <span>جمع کل کالاها:</span>
                  <span className="tabular-nums font-medium">{formatToman(summary.subtotal)}</span>
                </div>
                {summary.discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>تخفیف جشنواره:</span>
                    <span className="tabular-nums font-semibold">
                      - {formatToman(summary.discount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-600">
                  <span>هزینه ارسال بیمه‌شده:</span>
                  <span className="tabular-nums font-medium">
                    {summary.shippingCost === 0 ? 'رایگان' : formatToman(summary.shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-[#1E265C] pt-3 border-t border-[#E7D9C6]">
                  <span>مبلغ قابل پرداخت:</span>
                  <span className="tabular-nums text-[#9A6A00]">
                    {formatToman(summary.total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onGoCheckout}
                className="w-full min-h-[48px] rounded-xl bg-[#1E265C] hover:bg-[#263070] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>ادامه و تسویه حساب</span>
                <ArrowLeft className="w-4 h-4 text-[#FDB913]" />
              </button>

              <div className="space-y-2 pt-2 text-[11px] text-zinc-500">
                <p className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#9A6A00] shrink-0" />
                  <span>تضمین اصالت سنگ‌های طبیعی شوکا</span>
                </p>
                <p className="flex items-center gap-2">
                  <BadgeCheck className="w-4 h-4 text-[#9A6A00] shrink-0" />
                  <span>۷ روز ضمانت بازگشت وجه مطابق قوانین عودت</span>
                </p>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

interface CheckoutPageViewProps {
  items: CartItem[];
  promoCode: string;
  user: UserProfile | null;
  onPlaceOrder: (payload: {
    promoCode: string;
    paymentMethod: 'online' | 'cod';
    shippingMethod: ShippingMethodId;
    deliveryDateLabel: string;
    deliveryTimeSlot: string;
    address: Partial<Address>;
  }) => Promise<{ order?: Order; error?: string }>;
  onOrderSuccess: (order: Order) => void;
  onBackToCart: () => void;
  onGoToShop: () => void;
  onGoToDashboard: () => void;
}

export const CheckoutPageView: React.FC<CheckoutPageViewProps> = ({
  items,
  promoCode,
  user,
  onPlaceOrder,
  onOrderSuccess,
  onBackToCart,
  onGoToShop,
  onGoToDashboard,
}) => {
  const [shippingMethod, setShippingMethod] = useState<ShippingMethodId>('express-tehran');
  const [selectedDayId, setSelectedDayId] = useState<string>(DELIVERY_DAYS[0].id);
  const [selectedWindowId, setSelectedWindowId] = useState<string>(DELIVERY_TIME_WINDOWS[1].id);
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'cod'>('online');
  const [selectedAddressId, setSelectedAddressId] = useState<string>('custom');
  const [recipient, setRecipient] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('تهران');
  const [postalCode, setPostalCode] = useState('');
  const [street, setStreet] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const summary = calculateCartSummary(items, promoCode, shippingMethod);
  const activeShippingConfig =
    SHIPPING_METHODS.find((m) => m.id === shippingMethod) ?? SHIPPING_METHODS[0];
  const activeDay = DELIVERY_DAYS.find((d) => d.id === selectedDayId) ?? DELIVERY_DAYS[0];
  const activeWindow =
    DELIVERY_TIME_WINDOWS.find((w) => w.id === selectedWindowId) ?? DELIVERY_TIME_WINDOWS[0];

  useEffect(() => {
    if (user?.addresses.length) {
      const def = user.addresses.find((a) => a.isDefault) ?? user.addresses[0];
      setSelectedAddressId(def.id);
    } else {
      setSelectedAddressId('custom');
      if (user) {
        setRecipient(user.name);
        setPhone(user.phone);
      }
    }
  }, [user]);

  useEffect(() => {
    if (!activeShippingConfig.allowsCod && paymentMethod === 'cod') {
      setPaymentMethod('online');
    }
  }, [activeShippingConfig.allowsCod, paymentMethod]);

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    let addressPayload: Partial<Address>;
    if (selectedAddressId !== 'custom' && user) {
      const found = user.addresses.find((a) => a.id === selectedAddressId);
      if (!found) {
        setFormError('آدرس انتخاب‌شده معتبر نیست.');
        return;
      }
      addressPayload = found;
    } else {
      if (recipient.trim().length < 3) {
        setFormError('نام و نام خانوادگی گیرنده را وارد کنید.');
        return;
      }
      if (!validateIranMobile(phone)) {
        setFormError('شماره موبایل معتبر وارد کنید (مثال: 09123456789).');
        return;
      }
      if (!city.trim() || street.trim().length < 6) {
        setFormError('شهر و نشانی دقیق پستی را وارد کنید.');
        return;
      }
      addressPayload = {
        title: 'آدرس تحویل',
        recipient: recipient.trim(),
        phone: phone.trim(),
        city: city.trim(),
        postalCode: postalCode.trim() || '6100000000',
        street: street.trim(),
      };
    }

    setSubmitting(true);
    const res = await onPlaceOrder({
      promoCode,
      paymentMethod: activeShippingConfig.allowsCod ? paymentMethod : 'online',
      shippingMethod,
      deliveryDateLabel: activeDay.label,
      deliveryTimeSlot: `${activeWindow.label} · ${activeWindow.range}`,
      address: addressPayload,
    });
    setSubmitting(false);

    if (res.error) {
      setFormError(res.error);
    } else if (res.order) {
      onOrderSuccess(res.order);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
      <CheckoutStepper activeStep={2} onGoCart={onBackToCart} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8DEC9] pb-5 mb-7">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E265C]">
          تسویه حساب و اطلاعات ارسال
        </h1>
        <button
          type="button"
          onClick={onBackToCart}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-[#9A6A00] cursor-pointer self-start sm:self-auto"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به سبد خرید</span>
        </button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl bg-[#FFF9E9] border border-[#E8DEC9] py-14 px-6 text-center max-w-xl mx-auto space-y-4">
          <p className="text-base font-bold text-[#1E265C]">
            برای ورود به تسویه حساب، ابتدا کالایی به سبد خرید اضافه کنید.
          </p>
          <button
            type="button"
            onClick={onGoToShop}
            className="min-h-[44px] px-6 rounded-xl bg-[#1E265C] text-white text-xs sm:text-sm font-semibold cursor-pointer"
          >
            رفتن به فروشگاه
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Right Form Column */}
          <form
            id="checkout-page-form"
            onSubmit={handleCheckoutSubmit}
            className="lg:col-span-8 space-y-6"
          >
            {formError && (
              <p className="text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-2xl px-4 py-3">
                {formError}
              </p>
            )}

            {!user && (
              <div className="rounded-2xl bg-[#FFF9E9] border border-[#E8DEC9] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3 text-xs text-zinc-700">
                  <span className="w-9 h-9 rounded-xl bg-white border border-[#DDD0BE] text-[#9A6A00] flex items-center justify-center shrink-0">
                    <User className="w-4 h-4" />
                  </span>
                  <span>
                    حساب کاربری دارید؟ برای انتخاب آدرس‌های ذخیره‌شده و دریافت امتیاز باشگاه وارد شوید، یا مستقیم به‌عنوان مهمان سفارش دهید.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onGoToDashboard}
                  className="min-h-[38px] px-4 rounded-xl bg-white border border-[#DDD0BE] hover:border-[#FDB913] text-xs font-semibold text-[#9A6A00] whitespace-nowrap cursor-pointer"
                >
                  ورود / ثبت‌نام
                </button>
              </div>
            )}

            {/* Delivery Address Section */}
            <section className="rounded-3xl bg-white border border-[#E8DEC9] p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-[#F2E6CD] pb-3">
                <MapPin className="w-4 h-4 text-[#FDB913]" />
                <h2 className="text-base font-bold text-[#1E265C]">نشانی تحویل سفارش</h2>
              </div>

              {user && user.addresses.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {user.addresses.map((addr) => (
                    <label
                      key={addr.id}
                      className={`block p-4 rounded-2xl border cursor-pointer transition-colors ${
                        selectedAddressId === addr.id
                          ? 'bg-[#FFF9E9] border-[#FDB913]'
                          : 'bg-[#FFF9E9]/50 border-[#E8DEC9] hover:border-[#FDB913]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="addressChoice"
                          checked={selectedAddressId === addr.id}
                          onChange={() => setSelectedAddressId(addr.id)}
                          className="accent-[#FDB913]"
                        />
                        <span className="text-xs sm:text-sm font-bold text-[#1E265C]">
                          {addr.title} · {addr.city}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-600 mt-1.5 pr-5 leading-relaxed">
                        {addr.street}
                      </p>
                      <p className="text-[11px] text-zinc-500 mt-1 pr-5 tabular-nums">
                        {addr.recipient} · {addr.phone}
                      </p>
                    </label>
                  ))}

                  <label
                    className={`flex items-center gap-2.5 p-4 rounded-2xl border cursor-pointer transition-colors ${
                      selectedAddressId === 'custom'
                        ? 'bg-[#FFF9E9] border-[#FDB913]'
                        : 'bg-white border-[#E8DEC9] hover:border-[#FDB913]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="addressChoice"
                      checked={selectedAddressId === 'custom'}
                      onChange={() => setSelectedAddressId('custom')}
                      className="accent-[#FDB913]"
                    />
                    <span className="text-xs sm:text-sm font-semibold text-zinc-800">
                      ارسال به نشانی جدید
                    </span>
                  </label>
                </div>
              )}

              {selectedAddressId === 'custom' && (
                <div className="space-y-4 pt-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="chk-page-name" className="block text-xs text-zinc-600 mb-1.5">
                        نام و نام خانوادگی گیرنده
                      </label>
                      <input
                        id="chk-page-name"
                        type="text"
                        value={recipient}
                        onChange={(e) => setRecipient(e.target.value)}
                        placeholder="مثال: سارا محمدی"
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FFF9E9] border border-[#E8DEC9] text-xs sm:text-sm focus:outline-none focus:border-[#FDB913]"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-page-phone" className="block text-xs text-zinc-600 mb-1.5">
                        شماره موبایل جهت هماهنگی پیک
                      </label>
                      <input
                        id="chk-page-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="09123456789"
                        dir="ltr"
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FFF9E9] border border-[#E8DEC9] text-xs sm:text-sm text-left focus:outline-none focus:border-[#FDB913]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="chk-page-city" className="block text-xs text-zinc-600 mb-1.5">
                        شهر محل تحویل
                      </label>
                      <input
                        id="chk-page-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FFF9E9] border border-[#E8DEC9] text-xs sm:text-sm focus:outline-none focus:border-[#FDB913]"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-page-postal" className="block text-xs text-zinc-600 mb-1.5">
                        کد پستی (اختیاری)
                      </label>
                      <input
                        id="chk-page-postal"
                        type="text"
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="6100000000"
                        dir="ltr"
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FFF9E9] border border-[#E8DEC9] text-xs sm:text-sm text-left focus:outline-none focus:border-[#FDB913]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="chk-page-street" className="block text-xs text-zinc-600 mb-1.5">
                      نشانی دقیق پستی (خیابان، کوچه، پلاک، طبقه)
                    </label>
                    <textarea
                      id="chk-page-street"
                      rows={3}
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="نشانی کامل جهت تحویل بی‌نقص سفارش..."
                      className="w-full p-3.5 rounded-xl bg-[#FFF9E9] border border-[#E8DEC9] text-xs sm:text-sm focus:outline-none focus:border-[#FDB913]"
                    />
                  </div>
                </div>
              )}
            </section>

            {/* Shipping Methods Section */}
            <section className="rounded-3xl bg-white border border-[#E8DEC9] p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-[#F2E6CD] pb-3">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#FDB913]" />
                  <h2 className="text-base font-bold text-[#1E265C]">روش ارسال سفارش</h2>
                </div>
                <span className="text-[11px] text-zinc-500">با پوشش کامل بیمه مرسوله</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {SHIPPING_METHODS.map((method) => {
                  const selected = shippingMethod === method.id;
                  const afterDiscount = Math.max(0, summary.subtotal - summary.discount);
                  const quote = calculateShippingCost(
                    afterDiscount,
                    method.id,
                    summary.freeShippingThreshold
                  );

                  return (
                    <label
                      key={method.id}
                      className={`p-4 rounded-2xl border cursor-pointer transition-colors flex flex-col justify-between gap-2.5 ${
                        selected
                          ? 'bg-[#FFF9E9] border-[#FDB913]'
                          : 'bg-white border-[#E8DEC9] hover:border-[#FDB913]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5">
                          <input
                            type="radio"
                            name="shippingMethod"
                            checked={selected}
                            onChange={() => setShippingMethod(method.id)}
                            className="accent-[#FDB913] mt-1 shrink-0"
                          />
                          <div>
                            <p className="text-xs sm:text-sm font-bold text-[#1E265C] inline-flex items-center gap-1.5">
                              {method.id === 'pickup-tehran' && (
                                <Store className="w-3.5 h-3.5 text-[#9A6A00]" />
                              )}
                              <span>{method.label}</span>
                            </p>
                            <p className="text-[11px] font-medium text-[#9A6A00] mt-0.5">
                              {method.etaText}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-extrabold text-[#1E265C] tabular-nums whitespace-nowrap">
                          {quote === 0 ? 'رایگان' : formatToman(quote)}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-500 pr-5 leading-relaxed">
                        {method.description}
                      </p>
                    </label>
                  );
                })}
              </div>
            </section>

            {/* Delivery Date & Time Window Section */}
            <section className="rounded-3xl bg-white border border-[#E8DEC9] p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-2 border-b border-[#F2E6CD] pb-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#FDB913]" />
                  <h2 className="text-base font-bold text-[#1E265C]">انتخاب زمان ارسال / تحویل</h2>
                </div>
                <span className="text-[11px] text-[#9A6A00] font-medium">
                  {shippingMethod === 'express-tehran' || shippingMethod === 'pickup-tehran'
                    ? 'هماهنگی دقیق با پیک یا دفتر یوسف‌آباد'
                    : 'تعیین بازه تحویل و اعزام بسته'}
                </span>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-zinc-700">۱. انتخاب روز</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {DELIVERY_DAYS.map((day) => {
                    const active = selectedDayId === day.id;
                    return (
                      <button
                        key={day.id}
                        type="button"
                        onClick={() => setSelectedDayId(day.id)}
                        aria-pressed={active}
                        className={`p-3 rounded-2xl border text-right transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FFF9E9] border-[#FDB913] text-[#1E265C]'
                            : 'bg-[#FFF9E9]/60 border-[#E8DEC9] text-zinc-700 hover:border-[#FDB913]'
                        }`}
                      >
                        <p className="text-xs font-bold tabular-nums">{day.label}</p>
                        <p className="text-[11px] text-zinc-500 mt-0.5">{day.sub}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-zinc-700 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#9A6A00]" />
                  <span>۲. انتخاب بازه ساعتی تحویل</span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {DELIVERY_TIME_WINDOWS.map((slot) => {
                    const active = selectedWindowId === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setSelectedWindowId(slot.id)}
                        aria-pressed={active}
                        className={`p-3.5 rounded-2xl border flex items-center justify-between transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FFF9E9] border-[#FDB913] text-[#1E265C]'
                            : 'bg-white border-[#E8DEC9] text-zinc-700 hover:border-[#FDB913]'
                        }`}
                      >
                        <span className="text-xs font-bold">{slot.label}</span>
                        <span className="text-xs font-semibold text-[#9A6A00] tabular-nums">
                          {slot.range}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Payment Method Section */}
            <section className="rounded-3xl bg-white border border-[#E8DEC9] p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-[#F2E6CD] pb-3">
                <CreditCard className="w-4 h-4 text-[#FDB913]" />
                <h2 className="text-base font-bold text-[#1E265C]">روش پرداخت</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`p-4 rounded-2xl border cursor-pointer transition-colors flex items-start gap-3 ${
                    paymentMethod === 'online'
                      ? 'bg-[#FFF9E9] border-[#FDB913]'
                      : 'bg-white border-[#E8DEC9] hover:border-[#FDB913]'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'online'}
                    onChange={() => setPaymentMethod('online')}
                    className="accent-[#FDB913] mt-1"
                  />
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-[#1E265C]">
                      پرداخت اینترنتی امن (شاپرک)
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-1">
                      پرداخت آنلاین با کلیه کارت‌های عضو شبکه شتاب و ارسال اولویت‌دار
                    </p>
                  </div>
                </label>

                <label
                  className={`p-4 rounded-2xl border transition-colors flex items-start gap-3 ${
                    !activeShippingConfig.allowsCod
                      ? 'bg-zinc-50 border-[#E8DEC9] opacity-60 cursor-not-allowed'
                      : paymentMethod === 'cod'
                        ? 'bg-[#FFF9E9] border-[#FDB913] cursor-pointer'
                        : 'bg-white border-[#E8DEC9] hover:border-[#FDB913] cursor-pointer'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    disabled={!activeShippingConfig.allowsCod}
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="accent-[#FDB913] mt-1"
                  />
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-[#1E265C]">
                      پرداخت در محل (ویژه تهران)
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-1">
                      {activeShippingConfig.allowsCod
                        ? 'تسویه با کارت‌خوان سیار هنگام تحویل مرسوله یا مراجعه حضوری'
                        : 'پرداخت در محل فقط در پیک تهران یا تحویل حضوری فعال است.'}
                    </p>
                  </div>
                </label>
              </div>
            </section>
          </form>

          {/* Left Sticky Order Summary Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="rounded-3xl bg-[#FFF9E9] border border-[#E8DEC9] p-5 sm:p-6 space-y-5">
              <h2 className="text-base font-bold text-[#1E265C] pb-3 border-b border-[#E7D9C6]">
                مرور اقلام سفارش ({toPersianDigits(summary.itemCount)})
              </h2>

              <ul className="space-y-3 max-h-[240px] overflow-y-auto pl-1">
                {items.map((item) => (
                  <li
                    key={`${item.productId}-${item.colorName}-${item.storage ?? ''}`}
                    className="flex items-center gap-3 bg-white rounded-xl border border-[#E8DEC9] p-2.5"
                  >
                    <span className="w-12 h-12 rounded-lg overflow-hidden bg-[#FFF9E9] shrink-0">
                      <ProductVisual
                        visualType={item.visualType}
                        image={item.image}
                        alt={item.name}
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#1E265C] truncate">{item.name}</p>
                      <p className="text-[11px] text-zinc-500 mt-0.5 tabular-nums">
                        {toPersianDigits(item.quantity)} عدد · {item.colorName}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#1E265C] tabular-nums shrink-0">
                      {formatToman(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="rounded-2xl bg-white border border-[#E8DEC9] p-3.5 space-y-1.5 text-xs">
                <div className="flex justify-between text-zinc-600">
                  <span>روش ارسال:</span>
                  <span className="font-semibold text-[#1E265C]">{activeShippingConfig.label}</span>
                </div>
                <div className="flex justify-between text-zinc-600">
                  <span>زمان ارسال:</span>
                  <span className="font-semibold text-[#9A6A00] tabular-nums">
                    {activeDay.label} · {activeWindow.range}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm pt-3 border-t border-[#E7D9C6]">
                <div className="flex justify-between text-zinc-600">
                  <span>جمع کل کالاها:</span>
                  <span className="tabular-nums">{formatToman(summary.subtotal)}</span>
                </div>
                {summary.discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>کد تخفیف ({promoCode.trim().toUpperCase()}):</span>
                    <span className="tabular-nums">- {formatToman(summary.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-600">
                  <span>هزینه ارسال ({activeShippingConfig.label}):</span>
                  <span className="tabular-nums">
                    {summary.shippingCost === 0 ? 'رایگان' : formatToman(summary.shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-[#1E265C] pt-3 border-t border-[#E7D9C6]">
                  <span>مبلغ نهایی قابل پرداخت:</span>
                  <span className="tabular-nums text-[#9A6A00]">{formatToman(summary.total)}</span>
                </div>
              </div>

              <button
                type="submit"
                form="checkout-page-form"
                disabled={submitting}
                className="w-full min-h-[48px] rounded-xl bg-[#FDB913] hover:bg-[#9A6A00] text-[#1E265C] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                <span>
                  {submitting
                    ? 'در حال ثبت سفارش...'
                    : paymentMethod === 'online'
                      ? 'پرداخت و ثبت نهایی سفارش'
                      : 'تأیید و ثبت نهایی سفارش'}
                </span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

interface ThankYouPageViewProps {
  order: Order | null;
  user: UserProfile | null;
  onGoToDashboard: () => void;
  onGoToShop: () => void;
  onGoHome: () => void;
}

export const ThankYouPageView: React.FC<ThankYouPageViewProps> = ({
  order,
  user,
  onGoToDashboard,
  onGoToShop,
  onGoHome,
}) => {
  if (!order) {
    return (
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-14 text-center space-y-4">
        <h1 className="text-xl font-bold text-[#1E265C]">اطلاعات سفارشی برای نمایش یافت نشد</h1>
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onGoToShop}
            className="min-h-[44px] px-6 rounded-xl bg-[#1E265C] text-white text-xs sm:text-sm font-semibold cursor-pointer"
          >
            رفتن به فروشگاه
          </button>
          <button
            type="button"
            onClick={onGoHome}
            className="min-h-[44px] px-5 rounded-xl border border-[#DDD0BE] bg-white text-xs sm:text-sm font-medium text-zinc-700 cursor-pointer"
          >
            صفحه اصلی
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-12">
      <CheckoutStepper activeStep={3} />

      <div className="rounded-3xl bg-white border border-[#E8DEC9] shadow-[0_18px_50px_-24px_rgba(24,24,27,0.12)] overflow-hidden">
        {/* Celebration Banner */}
        <div className="bg-gradient-to-l from-[#FBFFFF] via-[#FFF9E9] to-[#F5E9CE] border-b border-[#E8DEC9] px-6 py-9 sm:px-10 text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" strokeWidth={1.8} />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E265C]">
            سفارش شما با موفقیت ثبت و تأیید شد
          </h1>

          <div className="pt-2 inline-flex flex-wrap items-center justify-center gap-3">
            <span className="px-4 py-2 rounded-xl bg-white border border-[#DDD0BE] text-xs sm:text-sm text-zinc-700">
              کد پیگیری سفارش:{' '}
              <strong dir="ltr" className="text-[#9A6A00] font-extrabold tabular-nums">
                {order.code}
              </strong>
            </span>
            <span className="px-4 py-2 rounded-xl bg-white border border-[#E8DEC9] text-xs sm:text-sm text-zinc-700 tabular-nums">
              تاریخ ثبت: {order.createdAt}
            </span>
          </div>
        </div>

        {/* Order Details Body */}
        <div className="p-6 sm:p-9 space-y-7">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div className="rounded-2xl bg-[#FFF9E9] border border-[#E8DEC9] p-4 space-y-1.5">
              <p className="text-[11px] font-semibold text-zinc-500 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#9A6A00]" />
                <span>تحویل‌گیرنده و نشانی</span>
              </p>
              <p className="font-bold text-[#1E265C]">
                {order.address.recipient} · {order.address.city}
              </p>
              <p className="text-xs text-zinc-600 leading-relaxed">{order.address.street}</p>
            </div>

            <div className="rounded-2xl bg-[#FFF9E9] border border-[#E8DEC9] p-4 space-y-1.5">
              <p className="text-[11px] font-semibold text-zinc-500 flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-[#9A6A00]" />
                <span>روش پرداخت و وضعیت</span>
              </p>
              <p className="font-bold text-[#1E265C]">
                {order.paymentMethod === 'online'
                  ? 'پرداخت آنلاین موفق (شاپرک)'
                  : 'پرداخت در محل هنگام تحویل'}
              </p>
              <p className="text-xs text-[#9A6A00] font-semibold">
                وضعیت فعلی: در حال آماده‌سازی و ارسال
              </p>
            </div>

            <div className="rounded-2xl bg-[#FFF9E9] border border-[#E8DEC9] p-4 space-y-1.5">
              <p className="text-[11px] font-semibold text-zinc-500 flex items-center gap-1.5">
                <PackageCheck className="w-3.5 h-3.5 text-[#9A6A00]" />
                <span>روش و زمان ارسال</span>
              </p>
              <p className="font-bold text-[#1E265C]">
                {order.shippingMethodLabel ||
                  (order.address.city.includes('تهران')
                    ? 'پیک اختصاصی تهران'
                    : 'پست پیشتاز یا تیپاکس')}
              </p>
              <p className="text-xs text-[#9A6A00] font-medium tabular-nums">
                {order.deliveryDateLabel
                  ? `${order.deliveryDateLabel} · ${order.deliveryTimeSlot ?? ''}`
                  : order.address.city.includes('تهران')
                    ? 'پیک اختصاصی در بازه انتخابی'
                    : 'تحویل طی ۱ تا ۴ روز کاری'}
              </p>
            </div>
          </div>

          {user && (
            <div className="rounded-2xl bg-[#FFF9E9] border border-[#D7BA98] p-4 flex items-center gap-3 text-xs sm:text-sm text-[#9A6A00]">
              <Award className="w-5 h-5 text-[#FDB913] shrink-0" />
              <span>
                امتیاز باشگاه مشتریان شوکا این خرید به حساب کاربری شما ({user.name}) افزوده شد و در پنل کاربری قابل مشاهده است.
              </span>
            </div>
          )}

          {/* Ordered Items Table */}
          <div className="space-y-3">
            <h2 className="text-sm sm:text-base font-bold text-[#1E265C]">اقلام این سفارش</h2>
            <div className="divide-y divide-[#F2E6CD] rounded-2xl border border-[#E8DEC9] overflow-hidden">
              {order.items.map((item) => (
                <div
                  key={`${item.productId}-${item.colorName}-${item.storage ?? ''}`}
                  className="p-4 bg-white flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-14 h-14 rounded-xl overflow-hidden bg-[#FFF9E9] border border-[#E8DEC9] shrink-0">
                      <ProductVisual
                        visualType={item.visualType}
                        image={item.image}
                        alt={item.name}
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-[#1E265C] truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-zinc-500 mt-0.5 tabular-nums">
                        {item.colorName}
                        {item.storage ? ` · ${item.storage}` : ''} · {toPersianDigits(item.quantity)} عدد
                      </p>
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#1E265C] tabular-nums shrink-0">
                    {formatToman(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Totals Breakdown & Actions */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-4 border-t border-[#E8DEC9]">
            <div className="space-y-1.5 text-xs sm:text-sm min-w-[260px]">
              <div className="flex justify-between text-zinc-600">
                <span>جمع کل کالاها:</span>
                <span className="tabular-nums">{formatToman(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>تخفیف اعمال‌شده:</span>
                  <span className="tabular-nums">- {formatToman(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-600">
                <span>هزینه ارسال:</span>
                <span className="tabular-nums">
                  {order.shippingCost === 0 ? 'رایگان' : formatToman(order.shippingCost)}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#1E265C] pt-2 border-t border-[#F2E6CD]">
                <span>جمع پرداختی نهایی:</span>
                <span className="tabular-nums text-[#9A6A00]">{formatToman(order.total)}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {user && (
                <button
                  type="button"
                  onClick={onGoToDashboard}
                  className="min-h-[46px] px-6 rounded-xl bg-[#1E265C] hover:bg-[#263070] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>پیگیری سفارش در پنل کاربری</span>
                  <ArrowLeft className="w-4 h-4 text-[#FDB913]" />
                </button>
              )}
              <button
                type="button"
                onClick={onGoToShop}
                className="min-h-[46px] px-5 rounded-xl bg-[#FFF9E9] border border-[#DDD0BE] hover:border-[#FDB913] text-xs sm:text-sm font-semibold text-zinc-800 cursor-pointer"
              >
                ادامه خرید در فروشگاه
              </button>
              <button
                type="button"
                onClick={onGoHome}
                className="min-h-[46px] px-5 rounded-xl bg-white border border-[#E8DEC9] hover:border-[#FDB913] text-xs sm:text-sm font-medium text-zinc-700 cursor-pointer"
              >
                بازگشت به خانه
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

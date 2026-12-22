import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  HelpCircle,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Store,
  Truck,
} from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';
import { storeApi } from '../utils/browserApi';
import type { AppPage } from './HeaderAndMobileNav';

interface PageNavProps {
  onNavigate: (page: AppPage) => void;
}

export const AboutPageView: React.FC<PageNavProps> = ({ onNavigate }) => {
  const milestones = [
    { value: 'سنگ اصل', label: 'استخراج و انتخاب طبیعی کانی‌ها' },
    { value: '۷ روز', label: 'ضمانت بازگشت وجه مطابق قوانین' },
    { value: 'سراسر ایران', label: 'ارسال سریع و بسته‌بندی فاخر' },
    { value: '۴.۹ از ۵', label: 'امتیاز رضایت همراهان شوکا' },
  ];

  const values = [
    {
      icon: <BadgeCheck className="w-5 h-5 text-[#8F6714]" />,
      title: 'اصالت سنگ‌های قیمتی و نیمه‌قیمتی',
      desc: 'تمامی سنگ‌های راف و مهره‌های طبیعی با دقت توسط متخصصین انتخاب شده و بدون رنگ‌آمیزی مصنوعی عرضه می‌شوند.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#8F6714]" />,
      title: 'ضمانت بازگشت وجه و اعتماد کامل',
      desc: 'مطابق با قوانین عودت، تا ۷ روز پس از تحویل امکان بررسی و بازگشت وجه در صورت مغایرت یا ایراد وجود دارد.',
    },
    {
      icon: <Truck className="w-5 h-5 text-[#8F6714]" />,
      title: 'ارسال سریع به تمام کشور',
      desc: 'سفارش‌ها در بسته‌بندی کادویی محافظت‌شده و تحت پوشش کامل بیمه از طریق پیک تهران، پست پیشتاز و تیپاکس ارسال می‌شوند.',
    },
    {
      icon: <Award className="w-5 h-5 text-[#8F6714]" />,
      title: 'پشتیبانی تخصصی و دانشنامه علمی',
      desc: 'در کنار تولید اکسسوری‌های فاخر، در مجله شوکا اطلاعات جامع علمی درباره منشأ و نگهداری کانی‌ها ارائه می‌کنیم.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12 space-y-12">
      <section className="rounded-3xl border border-[#E5E8EE] bg-gradient-to-l from-[#FFFFFF] via-[#FAF8F3] to-[#F3EDE0] p-7 sm:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-semibold text-[#8F6714] tracking-wide">
            زیرمجموعه گروه «{STORE_INFO.companyName}»
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0B1F3A] leading-tight text-balance">
            استایل شما، با امضای طبیعت
          </h1>
          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-2xl">
            {STORE_INFO.aboutSummary}
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#112A4C] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <span>مشاهده محصولات شوکا</span>
              <ArrowLeft className="w-4 h-4 text-[#E2C275]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white border border-[#DCE2EC] hover:border-[#C9A14A] text-zinc-800 text-xs sm:text-sm font-medium cursor-pointer"
            >
              گفتگو با مشاوران ما
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
          {milestones.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl bg-white border border-[#E5E8EE] p-5 text-center space-y-1.5"
            >
              <p className="text-xl sm:text-2xl font-extrabold text-[#8F6714] tabular-nums">
                {m.value}
              </p>
              <p className="text-xs text-zinc-600 font-medium">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-[#0B1F3A]">ارزش‌ها و تعهدات شوکا</h2>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1">
            استانداردهایی که در طراحی، تولید و ارسال تمامی محصولات سنگی رعایت می‌کنیم
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {values.map((v) => (
            <article
              key={v.title}
              className="rounded-2xl border border-[#E5E8EE] bg-white p-6 flex items-start gap-4"
            >
              <span className="w-11 h-11 rounded-xl bg-[#F5F7FA] border border-[#EEDEB7] flex items-center justify-center shrink-0">
                {v.icon}
              </span>
              <div className="space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-[#0B1F3A]">{v.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{v.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-[#F5F7FA] border border-[#E5E8EE] p-6 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-7 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#8F6714]">
            <Store className="w-4 h-4" />
            <span>دفتر مرکزی تهران و کارخانه تولید در مراغه</span>
          </div>
          <h2 className="text-lg sm:text-2xl font-bold text-[#0B1F3A]">
            از دل طبیعت و کارگاه تخصصی تا دستان شما
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
            دفتر مرکزی شوکا در یوسف‌آباد تهران آماده هماهنگی تحویل حضوری، سفارش‌های سازمانی و مشاوره خرید است. خط فرآوری و ساخت سنگ‌های راف و اکسسوری‌های سنگی نیز در شهرک صنعتی خانقاه مراغه فعالیت می‌کند.
          </p>
          <p className="text-xs text-zinc-500 pt-1">
            <strong>نشانی کارخانه:</strong> {STORE_INFO.factoryAddress}
          </p>
        </div>
        <div className="md:col-span-5 flex flex-col gap-2.5 text-xs text-zinc-700 bg-white border border-[#E5E8EE] rounded-2xl p-5">
          <p className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-[#C9A14A] shrink-0 mt-0.5" />
            <span>
              <strong>دفتر مرکزی:</strong> {STORE_INFO.address}
            </span>
          </p>
          <p className="flex items-center gap-2 tabular-nums">
            <Phone className="w-4 h-4 text-[#C9A14A] shrink-0" />
            <a href={`tel:${STORE_INFO.phoneLandlineRaw}`} dir="ltr" className="font-semibold hover:text-[#8F6714]">
              {STORE_INFO.phoneLandlineDisplay}
            </a>
            <span className="text-zinc-300">·</span>
            <a href={`tel:${STORE_INFO.phoneMobilePrimaryRaw}`} dir="ltr" className="font-semibold hover:text-[#8F6714]">
              {STORE_INFO.phoneMobilePrimaryDisplay}
            </a>
          </p>
          <p className="flex items-center gap-2">
            <Instagram className="w-4 h-4 text-[#C9A14A] shrink-0" />
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="font-semibold text-[#8F6714] hover:underline"
            >
              {STORE_INFO.instagramHandle}
            </a>
          </p>
          <p className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#C9A14A] shrink-0" />
            <span>{STORE_INFO.hours}</span>
          </p>
        </div>
      </section>
    </div>
  );
};

export const ContactPageView: React.FC<PageNavProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('مشاوره پیش از خرید');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const data = await storeApi.submitContactMessage({ name, phone, subject, message });
      if (data.error || !data.id) {
        setErrorMsg(data.error || 'خطا در ارسال پیام.');
      } else {
        setSubmittedId(data.id);
        setName('');
        setPhone('');
        setMessage('');
      }
    } catch {
      setErrorMsg('امکان برقراری ارتباط با سرور وجود ندارد.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12 space-y-8">
      <div className="border-b border-[#E5E8EE] pb-5">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">
          تماس با شوکا
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-[#E5E8EE] bg-[#F5F7FA] p-6 space-y-5">
            <h2 className="text-base font-bold text-[#0B1F3A]">راه‌های ارتباطی سریع</h2>

            <div className="space-y-4 text-xs sm:text-sm text-zinc-700">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-white border border-[#E5E8EE] text-[#8F6714] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-semibold text-[#0B1F3A]">تلفن پشتیبانی و دفتر مرکزی</p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-0.5">
                    <a
                      href={`tel:${STORE_INFO.phoneLandlineRaw}`}
                      dir="ltr"
                      className="text-zinc-700 hover:text-[#8F6714] font-medium tabular-nums"
                    >
                      {STORE_INFO.phoneLandlineDisplay}
                    </a>
                    <span className="text-zinc-300">·</span>
                    <a
                      href={`tel:${STORE_INFO.phoneMobilePrimaryRaw}`}
                      dir="ltr"
                      className="text-zinc-700 hover:text-[#8F6714] font-medium tabular-nums"
                    >
                      {STORE_INFO.phoneMobilePrimaryDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-white border border-[#E5E8EE] text-emerald-700 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-semibold text-[#0B1F3A]">مشاوره آنلاین واتساپ</p>
                  <a
                    href={STORE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="text-zinc-600 hover:text-[#8F6714] tabular-nums inline-block mt-0.5"
                  >
                    {STORE_INFO.phoneMobilePrimaryDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-white border border-[#E5E8EE] text-[#8F6714] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-semibold text-[#0B1F3A]">پست الکترونیک</p>
                  <span dir="ltr" className="text-zinc-600 inline-block mt-0.5">
                    {STORE_INFO.email}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-white border border-[#E5E8EE] text-[#8F6714] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-semibold text-[#0B1F3A]">نشانی دفتر مرکزی</p>
                  <p className="text-zinc-600 leading-relaxed mt-0.5">
                    {STORE_INFO.address}
                  </p>
                  <p className="text-xs text-zinc-500 leading-relaxed mt-2">
                    <strong>کارخانه:</strong> {STORE_INFO.factoryAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-white border border-[#E5E8EE] text-[#8F6714] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-semibold text-[#0B1F3A]">ساعات پاسخگویی</p>
                  <p className="text-zinc-600 mt-0.5">{STORE_INFO.hours}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#EAE4D7] flex items-center justify-between text-xs">
              <span className="text-zinc-500">صفحه رسمی اینستاگرام:</span>
              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="font-semibold text-[#8F6714] hover:underline inline-flex items-center gap-1.5"
              >
                <Instagram className="w-3.5 h-3.5" />
                {STORE_INFO.instagramHandle}
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5E8EE] bg-white p-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#0B1F3A]">سوالی درباره سایز، ارسال یا عودت دارید؟</p>
              <p className="text-[11px] text-zinc-500 mt-0.5">پاسخ پرسش‌های رایج در راهنمای سوالات متداول</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="min-h-[38px] px-3.5 rounded-xl border border-[#DCE2EC] hover:border-[#C9A14A] text-xs font-semibold text-[#8F6714] whitespace-nowrap cursor-pointer"
            >
              سوالات متداول
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl border border-[#E5E8EE] bg-white p-6 sm:p-8 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-[#0B1F3A]">ارسال پیام و درخواست مشاوره انتخاب سنگ</h2>
            <p className="text-xs text-zinc-500 mt-1">
              پیام شما مستقیم برای تیم پشتیبانی شوکا ارسال می‌شود و در کوتاه‌ترین زمان با شما تماس می‌گیریم.
            </p>
          </div>

          {submittedId && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3 text-xs sm:text-sm text-emerald-900">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">پیام شما با موفقیت ثبت شد.</p>
                <p className="text-xs text-emerald-800 mt-1">
                  کد پیگیری پیام: <span dir="ltr" className="font-semibold">{submittedId}</span> · کارشناسان شوکا به‌زودی با شما تماس می‌گیرند.
                </p>
              </div>
            </div>
          )}

          {errorMsg && (
            <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700">
              {errorMsg}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-700 mb-1.5">
                  نام و نام خانوادگی
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثلاً سارا کاظمی"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#F5F7FA] border border-[#E5E8EE] text-sm focus:outline-none focus:border-[#C9A14A] focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-xs font-medium text-zinc-700 mb-1.5">
                  شماره موبایل جهت تماس
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09123456789"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#F5F7FA] border border-[#E5E8EE] text-sm text-left focus:outline-none focus:border-[#C9A14A] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-700 mb-1.5">
                موضوع درخواست
              </label>
              <select
                id="contact-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#F5F7FA] border border-[#E5E8EE] text-sm focus:outline-none focus:border-[#C9A14A] focus:bg-white"
              >
                <option value="مشاوره پیش از خرید">مشاوره پیش از خرید زیورآلات و انتخاب سنگ</option>
                <option value="پیگیری سفارش">پیگیری وضعیت ارسال سفارش</option>
                <option value="تغییر سایز و بازگشت وجه">راهنمای سایز و قوانین عودت</option>
                <option value="همکاری و هدیه سازمانی">سفارش عمده و هدایای سازمانی</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-700 mb-1.5">
                متن پیام شما
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="مدل مورد نظر یا پرسش خود را بنویسید..."
                className="w-full p-3.5 rounded-xl bg-[#F5F7FA] border border-[#E5E8EE] text-sm focus:outline-none focus:border-[#C9A14A] focus:bg-white"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#112A4C] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
            >
              <Send className="w-4 h-4 text-[#E2C275]" />
              <span>{submitting ? 'در حال ارسال...' : 'ثبت و ارسال پیام'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

interface FaqEntry {
  category: 'سفارش و پرداخت' | 'ارسال و تحویل' | 'اصالت و نگهداری' | 'پنل کاربری';
  q: string;
  a: string;
}

const FULL_FAQS: FaqEntry[] = [
  {
    category: 'ارسال و تحویل',
    q: 'زمان ارسال سفارش‌ها در تهران و سایر شهرها چقدر است؟',
    a: 'سفارش‌های شهر تهران در بازه کاری شنبه تا چهارشنبه توسط پیک اختصاصی همان روز تحویل داده می‌شوند. سفارش‌های سایر شهرها ظرف ۱ تا ۴ روز کاری از طریق پست پیشتاز ویژه یا تیپاکس بیمه‌شده ارسال می‌گردند.',
  },
  {
    category: 'ارسال و تحویل',
    q: 'هزینه ارسال چقدر است و چه زمانی رایگان می‌شود؟',
    a: 'برای تمامی سفارش‌های بالای ۳ میلیون تومان، ارسال با پیک تهران و پست پیشتاز به سراسر کشور کاملاً رایگان است. برای سفارش‌های زیر این مبلغ، هزینه ارسال از ۶۵ هزار تومان محاسبه می‌شود.',
  },
  {
    category: 'سفارش و پرداخت',
    q: 'از چه روش‌هایی می‌توانم مبلغ سفارش را پرداخت کنم؟',
    a: 'امکان پرداخت آنلاین امن با درگاه بانکی شاپرک و همچنین پرداخت در محل برای پیک اختصاصی تهران و تحویل حضوری دفتر یوسف‌آباد فراهم است.',
  },
  {
    category: 'سفارش و پرداخت',
    q: 'چگونه از کد تخفیف شوکا استفاده کنم؟',
    a: 'کدهای جشنواره مانند SHOUCKA10 را می‌توانید در صفحه سبد خرید وارد کنید تا ۱۰٪ تخفیف به‌صورت آنی از جمع کل سفارش کسر شود.',
  },
  {
    category: 'اصالت و نگهداری',
    q: 'آیا تمام سنگ‌ها طبیعی هستند؟',
    a: 'بله؛ کلیه دستبندها، گردنبندها، گوشواره‌ها و ست‌های شوکا از سنگ‌های طبیعی قیمتی و نیمه‌قیمتی و مروارید پرورشی انتخاب‌شده با کارت اصالت ارائه می‌شوند.',
  },
  {
    category: 'اصالت و نگهداری',
    q: 'چگونه از زیورآلات سنگی و مروارید مراقبت کنیم؟',
    a: 'پیشنهاد می‌شود زیورآلات را از تماس مستقیم با عطر، الکل و مواد شوینده دور نگه دارید، پس از استفاده با دستمال نرم خشک کنید و به‌صورت جداگانه در جعبه شوکا قرار دهید.',
  },
  {
    category: 'پنل کاربری',
    q: 'چگونه سفارش خود را پیگیری کنم؟',
    a: 'با ورود به «پنل کاربری» در بخش بالای سایت می‌توانید وضعیت لحظه‌ای سفارش‌ها، آدرس‌های ثبت‌شده و پاسخ تیکت‌های پشتیبانی را مشاهده کنید.',
  },
];

export const FaqPageView: React.FC<PageNavProps> = ({ onNavigate }) => {
  const [selectedCat, setSelectedCat] = useState<string>('همه');
  const [query, setQuery] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const cats = ['همه', 'سفارش و پرداخت', 'ارسال و تحویل', 'اصالت و نگهداری', 'پنل کاربری'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FULL_FAQS.filter((item) => {
      if (selectedCat !== 'همه' && item.category !== selectedCat) return false;
      if (q && !`${item.q} ${item.a}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [selectedCat, query]);

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5E8EE] pb-5">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">
          سوالات متداول شوکا
        </h1>

        <div className="relative w-full md:w-72">
          <label htmlFor="faq-search" className="sr-only">
            جستجو در سوالات متداول
          </label>
          <Search className="w-4 h-4 text-zinc-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در پرسش‌ها..."
            className="w-full h-11 pr-10 pl-4 rounded-xl bg-[#F5F7FA] border border-[#E5E8EE] text-sm focus:outline-none focus:border-[#C9A14A] focus:bg-white"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {cats.map((c) => {
          const active = selectedCat === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => {
                setSelectedCat(c);
                setOpenIdx(0);
              }}
              className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                  : 'bg-white text-zinc-700 border-[#E5E8EE] hover:border-[#C9A14A]'
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E8EE] bg-[#F5F7FA] p-10 text-center space-y-2">
            <HelpCircle className="w-7 h-7 text-[#8F6714] mx-auto" />
            <p className="text-sm font-semibold text-[#0B1F3A]">پرسشی با این عبارت پیدا نشد.</p>
            <p className="text-xs text-zinc-500">فیلتر را تغییر دهید یا مستقیم از پشتیبانی بپرسید.</p>
          </div>
        ) : (
          filtered.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-[#E5E8EE] bg-white overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between gap-4 text-right hover:bg-[#F5F7FA]/70 transition-colors cursor-pointer"
                >
                  <div className="space-y-1">
                    <span className="text-[11px] font-medium text-[#8F6714] block">
                      {item.category}
                    </span>
                    <span className="text-sm font-bold text-[#0B1F3A] block">{item.q}</span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#8F6714] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-2 text-xs sm:text-sm text-zinc-600 leading-relaxed border-t border-[#E6ECF5]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      <div className="rounded-2xl border border-[#DCE2EC] bg-[#F5F7FA] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-sm sm:text-base font-bold text-[#0B1F3A]">
            پاسخ سوال خود را پیدا نکردید؟
          </h2>
          <p className="text-xs text-zinc-600">
            تیم پشتیبانی شوکا در روزهای کاری آماده پاسخگویی به پرسش‌های شماست (<span dir="ltr">{STORE_INFO.phoneLandlineDisplay}</span>).
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="min-h-[42px] px-5 py-2 rounded-xl bg-[#0B1F3A] text-white text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <span>ارسال پیام به پشتیبانی</span>
          <ArrowLeft className="w-3.5 h-3.5 text-[#E2C275]" />
        </button>
      </div>
    </div>
  );
};

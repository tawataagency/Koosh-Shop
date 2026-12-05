import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'coffee'
  | 'bag'
  | 'flame'
  | 'cup'
  | 'book'
  | 'gift'
  | 'sparkles'
  | 'layout';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-mug',
    title: 'ماگ سرامیکی',
    icon: 'coffee',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-mug-1',
        headline: 'ماگ دست‌ساز با لعاب مات خال‌دار',
        caption: 'عرضه‌شده در رنگ‌های کرم، بژ شنی و زرشکی ملایم همراه با قاشق سرامیکی هم‌ست.',
        accentLabel: 'خانه و دکوراسیون',
        targetProductId: 'koosh-ceramic-mug',
        gradientClass: 'from-[#281317] via-[#4a1c24] to-[#281317]',
      },
      {
        id: 'st-mug-2',
        headline: 'انتخاب آسان رنگ و حجم',
        caption: 'در صفحه محصول می‌توانید رنگ دلخواه و موجودی هر مدل را پیش از افزودن به سبد بررسی کنید.',
        accentLabel: 'تنوع محصول',
        targetProductId: 'koosh-ceramic-mug',
        gradientClass: 'from-[#241417] via-[#5a2430] to-[#281317]',
      },
    ],
  },
  {
    id: 'story-tote',
    title: 'توت‌بگ کتان',
    icon: 'bag',
    badge: 'جدید',
    slides: [
      {
        id: 'st-tote-1',
        headline: 'توت‌بگ روزمره از کتان سنگین',
        caption: 'دوخت محکم، جیب جلویی کاربردی و کفی ایستاده برای حمل وسایل روزمره و خرید.',
        accentLabel: 'کیف و اکسسوری',
        targetProductId: 'koosh-canvas-tote',
        gradientClass: 'from-[#281317] via-[#3e1d23] to-[#241417]',
      },
    ],
  },
  {
    id: 'story-candle',
    title: 'شمع معطر',
    icon: 'flame',
    slides: [
      {
        id: 'st-candle-1',
        headline: 'شمع سویا با رایحه چوب سدر و صندل',
        caption: 'ظرف شیشه کهربایی مقاوم با موم گیاهی و سوخت آرام برای فضای خانه و میز کار.',
        accentLabel: 'آرامش فضا',
        targetProductId: 'koosh-amber-candle',
        gradientClass: 'from-[#281317] via-[#51231b] to-[#241417]',
      },
    ],
  },
  {
    id: 'story-tumbler',
    title: 'تراول‌ماگ',
    icon: 'cup',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-tumbler-1',
        headline: 'تراول‌ماگ دوجداره ۵۰۰ میلی‌لیتری',
        caption: 'درب قفل‌دار ضدنشت و بدنه مات خوش‌دست مناسب مسیرهای شهری و سفر.',
        accentLabel: 'سفر و همراه',
        targetProductId: 'koosh-travel-tumbler',
        gradientClass: 'from-[#241417] via-[#381b21] to-[#281317]',
      },
    ],
  },
  {
    id: 'story-planner',
    title: 'پلنر و تحریر',
    icon: 'book',
    slides: [
      {
        id: 'st-planner-1',
        headline: 'پلنر روزانه جلد کتان و خودکار برنجی',
        caption: 'کاغذ ۱۰۰ گرم بدون پس‌دادن جوهر برای برنامه‌ریزی منظم و یادداشت‌برداری روزانه.',
        accentLabel: 'میز کار منظم',
        targetProductId: 'koosh-linen-planner',
        gradientClass: 'from-[#281317] via-[#4a1c24] to-[#281317]',
      },
    ],
  },
  {
    id: 'story-gift',
    title: 'باکس هدیه',
    icon: 'gift',
    badge: 'هدیه',
    slides: [
      {
        id: 'st-gift-1',
        headline: 'باکس هدیه آماده کوش شاپ',
        caption: 'ترکیب ماگ سرامیکی، شمع معطر و کارت یادداشت در بسته‌بندی روبان‌دار شکیل.',
        accentLabel: 'پک‌های مناسبتی',
        targetProductId: 'koosh-gift-box',
        gradientClass: 'from-[#261116] via-[#631F28] to-[#281317]',
      },
    ],
  },
  {
    id: 'story-care',
    title: 'کیف آرایشی',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-care-1',
        headline: 'کیف نظم‌دهنده و آرایشی دوخت‌دار',
        caption: 'در دو سایز مسافرتی و کیف دستی برای نگهداری تمیز لوازم مراقبت شخصی.',
        accentLabel: 'زیبایی و مراقبت',
        targetProductId: 'koosh-cosmetic-pouch',
        gradientClass: 'from-[#281317] via-[#4f2029] to-[#241417]',
      },
    ],
  },
  {
    id: 'story-desk',
    title: 'نظم‌دهنده میز',
    icon: 'layout',
    slides: [
      {
        id: 'st-desk-1',
        headline: 'نظم‌دهنده رومیزی چوب و فلز',
        caption: 'چهار محفظه مجزا برای خودکار، یادداشت و گوشی همراه روی میز کار.',
        accentLabel: 'لوازم میز کار',
        targetProductId: 'koosh-desk-organizer',
        gradientClass: 'from-[#281317] via-[#381b21] to-[#241417]',
      },
    ],
  },
];

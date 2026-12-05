import type { CategoryId } from './categories';

import heroLifestyleImg from '../assets/images/hero_koosh_lifestyle_1796480478294.jpg';
import ceramicMugImg from '../assets/images/product_ceramic_mug_1796480479406.jpg';
import canvasToteImg from '../assets/images/product_canvas_tote_1796480479473.jpg';
import scentedCandleImg from '../assets/images/product_scented_candle_1796480478600.jpg';
import travelTumblerImg from '../assets/images/product_travel_tumbler_1796480478282.jpg';
import plannerSetImg from '../assets/images/product_planner_set_1796480478155.jpg';
import giftBoxSvg from '../assets/images/product_gift_box.svg';
import cosmeticPouchSvg from '../assets/images/product_cosmetic_pouch.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-koosh-curation',
    eyebrow: 'کلکسیون منتخب کوش شاپ',
    title: 'تنوع کاربردی برای خرید روزانه',
    subtitle: 'از ماگ‌های سرامیکی و شمع‌های معطر تا کیف کتان و لوازم میز کار با خرید اینترنتی آسان',
    ctaLabel: 'مشاهده پیشنهادها',
    targetCategory: 'home-living',
    image: heroLifestyleImg,
    gradientBg: 'from-[#261116] via-[#3d1921] to-[#5a2430]',
  },
  {
    id: 'slide-koosh-bags',
    eyebrow: 'سبک روزمره و کاربردی',
    title: 'توت‌بگ کتان و اکسسوری سفر',
    subtitle: 'طراحی مینیمال با پارچه مقاوم، مناسب استفاده روزانه در شهر، دانشگاه و سفرهای کوتاه',
    ctaLabel: 'بررسی کیف و اکسسوری',
    targetProductId: 'koosh-canvas-tote',
    image: canvasToteImg,
    gradientBg: 'from-[#221417] via-[#3a1d23] to-[#4f262e]',
  },
  {
    id: 'slide-koosh-gifts',
    eyebrow: 'هدیه‌های هماهنگ و آماده',
    title: 'باکس هدیه و میز کار منظم',
    subtitle: 'ست‌های پلنر جلد کتان، شمع سویا و ماگ دست‌ساز با چیدمان آماده هدیه برای مناسبت‌ها',
    ctaLabel: 'مشاهده باکس هدیه',
    targetProductId: 'koosh-gift-box',
    image: plannerSetImg,
    gradientBg: 'from-[#281317] via-[#4a1c24] to-[#2e151a]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-home',
    tag: 'خانه و آشپزخانه',
    title: 'ماگ سرامیکی و ظروف',
    subtitle: 'لعاب مات و طراحی دست‌ساز',
    categoryId: 'home-living',
    image: ceramicMugImg,
    surfaceGradient: 'from-[#36161D] via-[#4F2029] to-[#631F28]',
  },
  {
    id: 'quad-bags',
    tag: 'استفاده روزانه',
    title: 'توت‌بگ و کیف مدارک',
    subtitle: 'دوخت محکم و سبک کاربردی',
    categoryId: 'bags-accessories',
    image: canvasToteImg,
    surfaceGradient: 'from-[#2B171B] via-[#46252B] to-[#5E2E36]',
  },
  {
    id: 'quad-candles',
    tag: 'فضاسازی و آرامش',
    title: 'شمع معطر گیاهی',
    subtitle: 'رایحه‌های گرم چوبی و وانیل',
    categoryId: 'home-living',
    image: scentedCandleImg,
    surfaceGradient: 'from-[#32151B] via-[#53212A] to-[#6E2A35]',
  },
  {
    id: 'quad-care',
    tag: 'مراقبت و نظم',
    title: 'کیف آرایشی و اکسسوری',
    subtitle: 'همراه مرتب کیف و سفر',
    categoryId: 'beauty-care',
    image: cosmeticPouchSvg,
    surfaceGradient: 'from-[#281317] via-[#3E1D23] to-[#5B252E]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-home', name: 'Koosh Home', subtitle: 'لوازم خانه و پذیرایی' },
  { id: 'c-carry', name: 'Koosh Carry', subtitle: 'توت‌بگ و کیف روزمره' },
  { id: 'c-desk', name: 'Koosh Desk', subtitle: 'نظم‌دهنده و لوازم تحریر' },
  { id: 'c-care', name: 'Koosh Care', subtitle: 'کیف و ابزار مراقبت شخصی' },
  { id: 'c-travel', name: 'Koosh Travel', subtitle: 'تراول‌ماگ و تجهیزات سفر' },
  { id: 'c-gift', name: 'Koosh Gift', subtitle: 'باکس‌ها و ست‌های هدیه' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-ceramic', name: 'Artisan Ceramic', subtitle: 'ظروف لعاب مات دست‌ساز' },
  { id: 'c-cotton', name: 'Natural Cotton', subtitle: 'پارچه کتان ضخیم و بادوام' },
  { id: 'c-soywax', name: 'Pure Soy Wax', subtitle: 'شمع‌های معطر گیاهی' },
  { id: 'c-minimal', name: 'Minimal Living', subtitle: 'طراحی ساده و هماهنگ' },
  { id: 'c-daily', name: 'Daily Ritual', subtitle: 'اقلام کاربردی هر روز' },
  { id: 'c-craft', name: 'Warm Craft', subtitle: 'جزئیات چوب و برنج' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-tumbler',
    title: 'تراول‌ماگ و ملزومات سفر',
    subtitle: 'همراه سبک برای محل کار و مسیرهای روزانه',
    categoryId: 'travel-drinkware',
    image: travelTumblerImg,
  },
  {
    id: 'spot-gift',
    title: 'باکس‌های هدیه آماده کوش',
    subtitle: 'انتخاب سریع و مطمئن برای مناسبت‌های خاص',
    categoryId: 'gift-sets',
    image: giftBoxSvg,
  },
];

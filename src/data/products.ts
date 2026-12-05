import type { CategoryId } from './categories';

import ceramicMugImg from '../assets/images/product_ceramic_mug_1796480479406.jpg';
import canvasToteImg from '../assets/images/product_canvas_tote_1796480479473.jpg';
import scentedCandleImg from '../assets/images/product_scented_candle_1796480478600.jpg';
import travelTumblerImg from '../assets/images/product_travel_tumbler_1796480478282.jpg';
import plannerSetImg from '../assets/images/product_planner_set_1796480478155.jpg';

import giftBoxSvg from '../assets/images/product_gift_box.svg';
import cosmeticPouchSvg from '../assets/images/product_cosmetic_pouch.svg';
import glassCarafeSvg from '../assets/images/product_glass_carafe.svg';
import deskOrganizerSvg from '../assets/images/product_desk_organizer.svg';
import mirrorBrushSvg from '../assets/images/product_mirror_brush.svg';
import passportWalletSvg from '../assets/images/product_passport_wallet.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'koosh-ceramic-mug',
    title: 'ماگ سرامیکی دست‌ساز کوش مدل خال‌دار به همراه قاشق سرامیکی',
    englishModel: 'Koosh Speckled Mug',
    brandName: 'Koosh Home',
    categoryId: 'home-living',
    categoryLabel: 'خانه و دکوراسیون',
    image: ceramicMugImg,
    gallery: [ceramicMugImg, giftBoxSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'ماگ سرامیکی ۳۲۰ میلی‌لیتری با لعاب مات خال‌دار و دسته ارگونومیک، مناسب نوشیدنی‌های گرم روزانه.',
    fullDescription:
      'این محصول نمونه برای نمایش جزئیات کالاهای خانه و آشپزخانه در کوش شاپ طراحی شده است. بدنه سرامیکی با لعاب مات لطیف، حرارت قهوه و دمنوش را به خوبی نگه می‌دارد و همراه با قاشق سرامیکی هم‌رنگ عرضه می‌شود.',
    variants: [
      {
        id: 'mug-cream-320',
        label: 'کرم خال‌دار · ۳۲۰ میلی‌لیتر',
        colorName: 'کرم خال‌دار',
        colorHex: '#E5DDD0',
        optionGroupLabel: 'حجم و مدل',
        optionValue: '۳۲۰ میلی‌لیتر · لعاب مات',
        price: 385000,
        originalPrice: 450000,
        stock: 14,
        image: ceramicMugImg,
      },
      {
        id: 'mug-sand-320',
        label: 'بژ شنی · ۳۲۰ میلی‌لیتر',
        colorName: 'بژ شنی',
        colorHex: '#C7B8A6',
        optionGroupLabel: 'حجم و مدل',
        optionValue: '۳۲۰ میلی‌لیتر · لعاب مات',
        price: 395000,
        originalPrice: 450000,
        stock: 7,
        image: ceramicMugImg,
      },
      {
        id: 'mug-wine-400',
        label: 'زرشکی ملایم · ۴۰۰ میلی‌لیتر',
        colorName: 'زرشکی ملایم',
        colorHex: '#7B343E',
        optionGroupLabel: 'حجم و مدل',
        optionValue: '۴۰۰ میلی‌لیتر · سایز بزرگ',
        price: 440000,
        stock: 0,
        image: ceramicMugImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'سرامیک پخته‌شده با لعاب مات مقاوم' },
      { label: 'ظرفیت نمونه', value: '۳۲۰ میلی‌لیتر (و ۴۰۰ میلی‌لیتر در نسخه بزرگ)' },
      { label: 'اقلام همراه', value: 'یک عدد قاشق سرامیکی هم‌طرح' },
      { label: 'شست‌وشو', value: 'شست‌وشوی ملایم با دست توصیه می‌شود' },
    ],
    faqs: [
      {
        question: 'آیا مشخصات این ماگ در پیش‌نمایش نهایی است؟',
        answer: 'اطلاعات و قیمت‌های درج‌شده به‌عنوان نمونه طراحی فروشگاه کوش شاپ نمایش داده شده‌اند و پیش از راه‌اندازی نهایی بر اساس موجودی واقعی به‌روزرسانی می‌شوند.',
      },
      {
        question: 'آیا امکان انتخاب حجم و رنگ در همین صفحه وجود دارد؟',
        answer: 'بله، با تغییر رنگ و گزینه حجم در بالای صفحه، قیمت و وضعیت موجودی هر نسخه به‌طور خودکار به‌روز می‌شود.',
      },
    ],
  },
  {
    id: 'koosh-canvas-tote',
    title: 'توت‌بگ کتان ضخیم کوش مدل روزمره جیب‌دار',
    englishModel: 'Koosh Everyday Tote',
    brandName: 'Koosh Carry',
    categoryId: 'bags-accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: canvasToteImg,
    gallery: [canvasToteImg, passportWalletSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کیف دوشی پارچه‌ای از کتان سنگین با دوخت مستحکم، جیب جلویی و فضای مناسب لپ‌تاپ و خرید روزانه.',
    fullDescription:
      'توت‌بگ روزمره کوش شاپ با پارچه کتان ضخیم و کفی ایستاده طراحی شده تا در رفت‌وآمدهای شهری، دانشگاه و خرید روزانه فرم مرتب خود را حفظ کند.',
    variants: [
      {
        id: 'tote-natural-std',
        label: 'بژ طبیعی · سایز استاندارد',
        colorName: 'بژ طبیعی',
        colorHex: '#DDD3C2',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: '۴۰ × ۳۶ سانتی‌متر · جیب‌دار',
        price: 540000,
        originalPrice: 630000,
        stock: 18,
        image: canvasToteImg,
      },
      {
        id: 'tote-burgundy-std',
        label: 'زرشکی کوش · سایز استاندارد',
        colorName: 'زرشکی کوش',
        colorHex: '#631F28',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: '۴۰ × ۳۶ سانتی‌متر · جیب‌دار',
        price: 560000,
        stock: 6,
        image: canvasToteImg,
      },
      {
        id: 'tote-charcoal-lg',
        label: 'ذغالی · سایز بزرگ',
        colorName: 'ذغالی',
        colorHex: '#2C2829',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: '۴۴ × ۴۰ سانتی‌متر · با بند بلند',
        price: 620000,
        stock: 9,
        image: canvasToteImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'کتان سنگین طبیعی (نمونه)' },
      { label: 'بخش‌بندی داخلی', value: 'یک محفظه اصلی + جیب بیرونی + جیب کوچک کلید' },
      { label: 'تحمل وزن نمونه', value: 'مناسب حمل کتاب، تبلت و اقلام روزمره' },
      { label: 'نگهداری', value: 'شست‌وشو با آب سرد و خشک‌کردن در سایه' },
    ],
    faqs: [
      {
        question: 'آیا لپ‌تاپ ۱۴ اینچی داخل این توت‌بگ جا می‌شود؟',
        answer: 'در نسخه نمونه ۴۰ در ۳۶ سانتی‌متری، فضای کافی برای دفتر، تبلت و لپ‌تاپ‌های باریک تا ۱۴ اینچ در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'koosh-amber-candle',
    title: 'شمع معطر سویا کوش در شیشه کهربایی رایحه چوب سدر و صندل',
    englishModel: 'Koosh Cedar Candle',
    brandName: 'Koosh Home',
    categoryId: 'home-living',
    categoryLabel: 'خانه و دکوراسیون',
    image: scentedCandleImg,
    gallery: [scentedCandleImg, giftBoxSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'شمع دست‌ریز با موم گیاهی سویا، فیتیله پنبه‌ای و درب فلزی مشکی همراه با جاکبریتی سرامیکی.',
    fullDescription:
      'شمع معطر شیشه کهربایی با ترکیب رایحه‌های گرم چوبی و موم گیاهی، فضایی آرامش‌بخش برای اتاق نشیمن و میز کار ایجاد می‌کند و بدون دود آزاردهنده می‌سوزد.',
    variants: [
      {
        id: 'candle-cedar-220',
        label: 'چوب سدر و صندل · ۲۲۰ گرم',
        colorName: 'شیشه کهربایی (سدر و صندل)',
        colorHex: '#8C4A1C',
        optionGroupLabel: 'وزن و ماندگاری',
        optionValue: '۲۲۰ گرم · حدود ۴۵ ساعت سوخت',
        price: 490000,
        originalPrice: 570000,
        stock: 11,
        image: scentedCandleImg,
      },
      {
        id: 'candle-vanilla-220',
        label: 'وانیل و عنبر · ۲۲۰ گرم',
        colorName: 'شیشه دودی (وانیل و عنبر)',
        colorHex: '#4A3F3D',
        optionGroupLabel: 'وزن و ماندگاری',
        optionValue: '۲۲۰ گرم · حدود ۴۵ ساعت سوخت',
        price: 490000,
        stock: 8,
        image: scentedCandleImg,
      },
    ],
    specs: [
      { label: 'نوع موم', value: 'موم گیاهی سویا و اسانس معطر (مشخصات نمونه)' },
      { label: 'ظرف', value: 'شیشه کهربایی مقاوم با درب پیچی فلزی' },
      { label: 'وزن خالص', value: '۲۲۰ گرم' },
      { label: 'زمان تقریبی سوخت', value: '۴۰ تا ۴۵ ساعت در صورت کوتاه‌کردن فیتیله' },
    ],
    faqs: [
      {
        question: 'چطور عمر مفید شمع را افزایش دهیم؟',
        answer: 'پیش از هر بار روشن‌کردن، نوک فیتیله را حدود نیم سانتی‌متر کوتاه کنید و در نوبت اول اجازه دهید لایه رویی موم به‌طور یکنواخت ذوب شود.',
      },
    ],
  },
  {
    id: 'koosh-travel-tumbler',
    title: 'تراول‌ماگ استیل دوجداره کوش با درب قفل‌دار ظرفیت ۵۰۰ میلی‌لیتر',
    englishModel: 'Koosh Insulated Tumbler',
    brandName: 'Koosh Travel',
    categoryId: 'travel-drinkware',
    categoryLabel: 'سفر و تراول‌ماگ',
    image: travelTumblerImg,
    gallery: [travelTumblerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'قمقمه و ماگ سفری عایق‌بندی‌شده با بدنه مات ضدلغزش و درب ضدنشت برای مسیر و محل کار.',
    fullDescription:
      'تراول‌ماگ استیل کوش با طراحی باریک متناسب با جا‌لیوانی خودرو و کوله‌پشتی، نوشیدنی‌های سرد و گرم را در طول مسیر با دمای مطلوب نگه می‌دارد.',
    variants: [
      {
        id: 'tumbler-sage-500',
        label: 'سبز مریم‌گلی · ۵۰۰ میلی‌لیتر',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#7D8E7A',
        optionGroupLabel: 'ظرفیت',
        optionValue: '۵۰۰ میلی‌لیتر · دوجداره استیل',
        price: 680000,
        originalPrice: 790000,
        stock: 15,
        image: travelTumblerImg,
      },
      {
        id: 'tumbler-rose-350',
        label: 'صورتی چرک · ۳۵۰ میلی‌لیتر',
        colorName: 'صورتی چرک',
        colorHex: '#B88389',
        optionGroupLabel: 'ظرفیت',
        optionValue: '۳۵۰ میلی‌لیتر · کامپکت',
        price: 590000,
        stock: 9,
        image: travelTumblerImg,
      },
      {
        id: 'tumbler-ink-500',
        label: 'مشکی مات · ۵۰۰ میلی‌لیتر',
        colorName: 'مشکی مات',
        colorHex: '#232325',
        optionGroupLabel: 'ظرفیت',
        optionValue: '۵۰۰ میلی‌لیتر · دوجداره استیل',
        price: 680000,
        stock: 5,
        image: travelTumblerImg,
      },
    ],
    specs: [
      { label: 'جنس لایه داخلی', value: 'استیل ضدزنگ مناسب تماس با نوشیدنی' },
      { label: 'عایق حرارتی نمونه', value: 'ساختار دوجداره برای حفظ گرما و سرما' },
      { label: 'نوع درب', value: 'پیچی با دریچه قفل‌شو و حلقه حمل' },
    ],
    faqs: [
      {
        question: 'آیا برای قرارگیری در کیف نشتی دارد؟',
        answer: 'در طراحی نمونه این مدل، واشر سیلیکونی و قفل ضامن درب برای جلوگیری از نشت در حالت بسته تعبیه شده است.',
      },
    ],
  },
  {
    id: 'koosh-linen-planner',
    title: 'پلنر روزانه جلد کتان کوش به همراه خودکار فلزی برنجی',
    englishModel: 'Koosh Linen Planner',
    brandName: 'Koosh Desk',
    categoryId: 'stationery-desk',
    categoryLabel: 'میز کار و تحریر',
    image: plannerSetImg,
    gallery: [plannerSetImg, deskOrganizerSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'دفتر برنامه‌ریزی با جلد پارچه‌ای مقاوم، کاغذ ضخیم کرم‌رنگ و خودکار خوش‌دست رومیزی.',
    fullDescription:
      'ست پلنر جلد کتان و خودکار برنجی کوش شاپ برای برنامه‌ریزی اهداف روزانه، یادداشت جلسات و مرتب‌سازی کارهای هفتگی در قالب یک طراحی گرم و مینیمال آماده شده است.',
    variants: [
      {
        id: 'planner-terracotta',
        label: 'خاکی تراکوتا · با خودکار برنجی',
        colorName: 'خاکی تراکوتا',
        colorHex: '#B88672',
        optionGroupLabel: 'قطع و کاغذ',
        optionValue: 'رقعی · ۲۰۰ برگ ۱۰۰ گرم',
        price: 465000,
        originalPrice: 540000,
        stock: 16,
        image: plannerSetImg,
      },
      {
        id: 'planner-olive',
        label: 'سبز زیتونی · بدون خودکار',
        colorName: 'سبز زیتونی',
        colorHex: '#5C6B57',
        optionGroupLabel: 'قطع و کاغذ',
        optionValue: 'رقعی · ۲۰۰ برگ ۱۰۰ گرم',
        price: 345000,
        stock: 10,
        image: plannerSetImg,
      },
    ],
    specs: [
      { label: 'جنس جلد', value: 'مقوای سخت با روکش پارچه کتان بافت‌دار' },
      { label: 'گرماژ کاغذ', value: '۱۰۰ گرم کرم‌رنگ بدون پس‌دادن جوهر' },
      { label: 'صحافی', value: 'تخت‌بازشو همراه با روبان نشانک' },
    ],
    faqs: [
      {
        question: 'آیا پلنر دارای تاریخ ثابت است یا بدون تاریخ؟',
        answer: 'در این نسخه نمونه، صفحات به‌صورت بدون تاریخ طراحی شده‌اند تا در هر ماه از سال قابل شروع باشند.',
      },
    ],
  },
  {
    id: 'koosh-gift-box',
    title: 'باکس هدیه منتخب کوش شاپ (ماگ، شمع معطر و کارت یادداشت)',
    englishModel: 'Koosh Curated Gift Box',
    brandName: 'Koosh Gift',
    categoryId: 'gift-sets',
    categoryLabel: 'باکس و ست هدیه',
    image: giftBoxSvg,
    gallery: [giftBoxSvg, ceramicMugImg, scentedCandleImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 6,
    shortDescription:
      'پک هدیه آماده با بسته‌بندی روبان‌دار، شامل ماگ سرامیکی، شمع معطر کوچک و کارت تبریک.',
    fullDescription:
      'اگر به دنبال هدیه‌ای شکیل و کاربردی هستید، باکس هدیه منتخب کوش شاپ مجموعه‌ای هماهنگ از محبوب‌ترین اقلام فروشگاه را در جعبه‌ای آماده تقدیم قرار می‌دهد.',
    variants: [
      {
        id: 'gift-classic-4',
        label: 'پک کلاسیک ۴ تکه · روبان زرشکی',
        colorName: 'جعبه کرم با روبان زرشکی',
        colorHex: '#631F28',
        optionGroupLabel: 'چیدمان باکس',
        optionValue: 'ماگ + شمع + کارت + جاکبریتی',
        price: 940000,
        originalPrice: 1120000,
        stock: 9,
        image: giftBoxSvg,
      },
      {
        id: 'gift-mini-2',
        label: 'پک دوتایی · ماگ و شمع',
        colorName: 'جعبه بژ کلاسیک',
        colorHex: '#CBBBAE',
        optionGroupLabel: 'چیدمان باکس',
        optionValue: 'ماگ سرامیکی + شمع معطر',
        price: 780000,
        stock: 6,
        image: giftBoxSvg,
      },
    ],
    specs: [
      { label: 'بسته‌بندی', value: 'جعبه هاردباکس همراه با کاغذ ابریشمی و روبان' },
      { label: 'کارت هدیه', value: 'کارت دست‌نویس بدون متن آماده یادداشت' },
      { label: 'مناسب برای', value: 'هدیه تولد، سالگرد، تشکر و مناسبت‌های کاری' },
    ],
    faqs: [
      {
        question: 'آیا امکان ارسال مستقیم به‌عنوان هدیه وجود دارد؟',
        answer: 'در طراحی فروشگاه، امکان سفارش با بسته‌بندی آماده هدیه و بدون درج قیمت روی بسته در نظر گرفته می‌شود.',
      },
    ],
  },
  {
    id: 'koosh-cosmetic-pouch',
    title: 'کیف نظم‌دهنده و لوازم آرایشی کوش مدل دوخت‌دار',
    englishModel: 'Koosh Quilted Pouch',
    brandName: 'Koosh Care',
    categoryId: 'beauty-care',
    categoryLabel: 'زیبایی و مراقبت',
    image: cosmeticPouchSvg,
    gallery: [cosmeticPouchSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'کیف زیپ‌دار سبک با دوخت لوزی و آستر قابل تمیزکردن برای نظم‌دهی لوازم مراقبت شخصی.',
    fullDescription:
      'این کیف نظم‌دهنده برای نگهداری کرم‌ها، براش‌ها و وسایل ضروری داخل کیف روزمره یا چمدان سفر طراحی شده و به لطف آستر ضدلک به‌راحتی تمیز می‌شود.',
    variants: [
      {
        id: 'pouch-blush-lg',
        label: 'رز ملایم · سایز بزرگ مسافرتی',
        colorName: 'رز ملایم',
        colorHex: '#D4B2AA',
        optionGroupLabel: 'سایز کیف',
        optionValue: '۲۳ × ۱۵ × ۱۰ سانتی‌متر',
        price: 410000,
        originalPrice: 480000,
        stock: 13,
        image: cosmeticPouchSvg,
      },
      {
        id: 'pouch-wine-md',
        label: 'زرشکی تیره · سایز متوسط کیف دستی',
        colorName: 'زرشکی تیره',
        colorHex: '#631F28',
        optionGroupLabel: 'سایز کیف',
        optionValue: '۱۸ × ۱۲ × ۷ سانتی‌متر',
        price: 340000,
        stock: 8,
        image: cosmeticPouchSvg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'پارچه پنبه‌ای نرم با لایه محافظ داخلی' },
      { label: 'نوع بسته‌شدن', value: 'زیپ فلزی روان با دسته حمل کناری' },
      { label: 'کاربرد', value: 'مراقبت شخصی، لوازم آرایشی و اکسسوری کوچک' },
    ],
    faqs: [],
  },
  {
    id: 'koosh-glass-carafe',
    title: 'ست پارچ و لیوان دوجداره شیشه‌ای کوش با درپوش چوب‌پنبه‌ای',
    englishModel: 'Koosh Glass Carafe Set',
    brandName: 'Koosh Home',
    categoryId: 'home-living',
    categoryLabel: 'خانه و دکوراسیون',
    image: glassCarafeSvg,
    gallery: [glassCarafeSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'پارچ شیشه‌ای سبک یک‌لیتری همراه با لیوان هم‌ست و درپوش طبیعی، مناسب میز کار و پذیرایی.',
    fullDescription:
      'ست پارچ و لیوان شیشه‌ای کوش برای سرو آب، دمنوش سرد و نوشیدنی‌های خنک روی میز کار یا کنار تخت ایده‌آل است و ظاهر شفاف آن با هر دکوراسیونی هماهنگ می‌شود.',
    variants: [
      {
        id: 'carafe-1000-std',
        label: 'شفاف · پارچ ۱۰۰۰ میلی‌لیتر و یک لیوان',
        colorName: 'شیشه شفاف',
        colorHex: '#B9D3CF',
        optionGroupLabel: 'تعداد و ظرفیت',
        optionValue: 'پارچ ۱ لیتری + لیوان ۲۵۰ میلی‌لیتر',
        price: 720000,
        stock: 10,
        image: glassCarafeSvg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'شیشه بوروسیلیکات سبک (نمونه)' },
      { label: 'درپوش', value: 'درپوش چوب‌پنبه‌ای یا بامبو ضدگردوغبار' },
      { label: 'ظرفیت پارچ', value: '۱۰۰۰ میلی‌لیتر' },
    ],
    faqs: [],
  },
  {
    id: 'koosh-desk-organizer',
    title: 'نظم‌دهنده رومیزی چوب بلوط و فلز کوش مدل چهاربخشی',
    englishModel: 'Koosh Desk Tray',
    brandName: 'Koosh Desk',
    categoryId: 'stationery-desk',
    categoryLabel: 'میز کار و تحریر',
    image: deskOrganizerSvg,
    gallery: [deskOrganizerSvg, plannerSetImg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'پایه رومیزی ترکیبی از سینی چوبی، جاقلمی فلزی مات و جایگاه موبایل و یادداشت.',
    fullDescription:
      'نظم‌دهنده رومیزی کوش تمام وسایل پراکنده روی میز مثل خودکار، یادداشت، کارت ویزیت و گوشی همراه را در یک چیدمان منظم و زیبا جمع‌آوری می‌کند.',
    variants: [
      {
        id: 'desk-oak-black',
        label: 'چوب طبیعی و مشکی مات',
        colorName: 'چوب بلوط و مشکی',
        colorHex: '#A8825B',
        optionGroupLabel: 'ابعاد سینی',
        optionValue: '۲۶ × ۱۱ سانتی‌متر · ۴ بخش',
        price: 640000,
        originalPrice: 730000,
        stock: 7,
        image: deskOrganizerSvg,
      },
    ],
    specs: [
      { label: 'متریال', value: 'سینی چوبی فرآوری‌شده + محفظه فلزی رنگ کوره‌ای' },
      { label: 'بخش‌ها', value: 'جاقلمی، جایگاه گوشی، محفظه یادداشت و سینی کلید' },
      { label: 'زیره', value: 'پد نرم ضدخش روی میز' },
    ],
    faqs: [],
  },
  {
    id: 'koosh-vanity-mirror',
    title: 'آینه رومیزی چرخان پایه چوبی کوش همراه با برس چوبی بامبو',
    englishModel: 'Koosh Vanity Set',
    brandName: 'Koosh Care',
    categoryId: 'beauty-care',
    categoryLabel: 'زیبایی و مراقبت',
    image: mirrorBrushSvg,
    gallery: [mirrorBrushSvg],
    hasVariants: false,
    shortDescription:
      'ست کاربردی میز آرایش شامل آینه گرد با زاویه قابل تنظیم و برس ماساژ چوبی سبک.',
    fullDescription:
      'طراحی ساده و گرم آینه پایه چوبی همراه با برس بامبو با دندانه‌های نرم، این ست را به انتخابی کاربردی برای روتین مراقبت صبحگاهی و شبانه تبدیل کرده است.',
    variants: [
      {
        id: 'vanity-bamboo-std',
        label: 'چوب طبیعی بامبو',
        colorName: 'بامبو طبیعی',
        colorHex: '#C9A27A',
        optionGroupLabel: 'نوع ست',
        optionValue: 'آینه رومیزی + برس چوبی',
        price: 530000,
        stock: 12,
        image: mirrorBrushSvg,
      },
    ],
    specs: [
      { label: 'قطر آینه', value: '۱۷ سانتی‌متر با چرخش عمودی روان' },
      { label: 'برس همراه', value: 'دسته چوب بامبو با بالشتک نرم ضدالکتریسیته' },
    ],
    faqs: [],
  },
  {
    id: 'koosh-passport-wallet',
    title: 'کیف پاسپورت و مدارک سفر کوش با قفل مگنتی',
    englishModel: 'Koosh Travel Wallet',
    brandName: 'Koosh Carry',
    categoryId: 'bags-accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: passportWalletSvg,
    gallery: [passportWalletSvg, canvasToteImg],
    hasVariants: true,
    shortDescription:
      'کیف باریک نگهداری پاسپورت، کارت بانکی و بلیط سفر با روکش چرم مصنوعی بافت‌دار.',
    fullDescription:
      'در سفرهای داخلی و خارجی، کیف مدارک کوش دسترسی سریع و منظم به پاسپورت، کارت‌های بانکی و برگه‌های پرواز را با بند مگنتی ایمن فراهم می‌کند.',
    variants: [
      {
        id: 'wallet-burgundy',
        label: 'زرشکی کوش · مگنتی',
        colorName: 'زرشکی کوش',
        colorHex: '#5B1B24',
        optionGroupLabel: 'ظرفیت',
        optionValue: 'پاسپورت + ۴ کارت + بلیط',
        price: 390000,
        originalPrice: 460000,
        stock: 15,
        image: passportWalletSvg,
      },
      {
        id: 'wallet-taupe',
        label: 'کرم خاکی · مگنتی',
        colorName: 'کرم خاکی',
        colorHex: '#A79284',
        optionGroupLabel: 'ظرفیت',
        optionValue: 'پاسپورت + ۴ کارت + بلیط',
        price: 390000,
        stock: 9,
        image: passportWalletSvg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'چرم مصنوعی مقاوم در برابر خط‌وخش' },
      { label: 'ابعاد بسته', value: '۱۴.۵ × ۱۰.۵ سانتی‌متر' },
      { label: 'بخش‌ها', value: 'محفظه پاسپورت، ۴ جای کارت و جیب بلیط' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}

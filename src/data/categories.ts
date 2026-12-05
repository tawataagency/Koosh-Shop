export type CategoryId =
  | 'all'
  | 'home-living'
  | 'bags-accessories'
  | 'beauty-care'
  | 'stationery-desk'
  | 'travel-drinkware'
  | 'gift-sets';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام کالاهای متنوع در فروشگاه نمونه کوش شاپ',
  },
  {
    id: 'home-living',
    title: 'خانه و دکوراسیون',
    shortTitle: 'خانه',
    description: 'ماگ‌های سرامیکی، شمع‌های معطر و ظروف پذیرایی روزمره',
  },
  {
    id: 'bags-accessories',
    title: 'کیف و اکسسوری',
    shortTitle: 'کیف',
    description: 'توت‌بگ‌های کتان، کیف مدارک و اکسسوری‌های کاربردی روزانه',
  },
  {
    id: 'beauty-care',
    title: 'زیبایی و مراقبت',
    shortTitle: 'مراقبت',
    description: 'کیف‌های نظم‌دهنده آرایشی، آینه رومیزی و ست برس بامبو',
  },
  {
    id: 'stationery-desk',
    title: 'میز کار و تحریر',
    shortTitle: 'تحریر',
    description: 'پلنرهای روزانه، خودکارهای برنجی و نظم‌دهنده‌های رومیزی',
  },
  {
    id: 'travel-drinkware',
    title: 'سفر و تراول‌ماگ',
    shortTitle: 'سفر',
    description: 'تراول‌ماگ‌های دوجداره استیل و همراهان سبک سفرهای شهری',
  },
  {
    id: 'gift-sets',
    title: 'باکس و ست هدیه',
    shortTitle: 'هدیه',
    description: 'پک‌های آماده هدیه با چیدمان هماهنگ برای مناسبت‌ها',
  },
];

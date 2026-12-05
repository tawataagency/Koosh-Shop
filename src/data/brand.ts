export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  shortName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  logoBgHex: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'koosh-shop',
  persianName: 'کوش شاپ',
  shortName: 'کوش',
  latinName: 'Koosh Shop',
  domainTitle: 'فروش آنلاین محصولات و کالاهای متنوع',
  slogan: 'خرید آسان کالاهای باکیفیت و متنوع',
  description:
    'پیش‌نمایش فروشگاه اینترنتی کوش شاپ — فروش آنلاین محصولات و کالاهای متنوع، متناسب با دسته‌بندی محصولات فروشگاه، با تمرکز بر خرید اینترنتی آسان و تجربه خرید مطلوب.',
  previewNotice: 'پیش‌نمایش طراحی کوش شاپ؛ محصولات، قیمت‌ها و شرایط خرید نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/545514325_17846200602564671_270738543312357153_n_c6f3f4c3.jpg`,
  logoBgHex: '#E7D4CF',
  palette: {
    primary: '#631F28',
    primaryHover: '#4D161E',
    primarySoft: 'rgba(99, 31, 40, 0.1)',
    secondary: '#8A3B46',
    background: '#FAF7F6',
    surface: '#FFFFFF',
    surfaceAlt: '#F4ECEA',
    text: '#241417',
    muted: '#6E585B',
    border: '#E8DCDA',
    dark: '#281317',
    darkElevated: '#381B21',
  },
  searchKeywords: [
    'ماگ سرامیکی',
    'توت‌بگ کتان',
    'شمع معطر',
    'تراول‌ماگ',
    'پلنر روزانه',
    'باکس هدیه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}

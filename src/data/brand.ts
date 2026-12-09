export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  goldAccent: string;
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
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'toska',
  persianName: 'گالری توسکا',
  latinName: 'TOSKA',
  domainTitle: 'ظروف چینی، بلور و سرویس پذیرایی',
  slogan: 'اصالت و شکوه در چیدمان میز شما',
  description:
    'پیش‌نمایش فروشگاه اینترنتی گالری توسکا برای نمایش و انتخاب سرویس‌های لوکس غذاخوری چینی و آرکوپال، بلور و کریستال، پیرکس، سرویس قاشق و چنگال و ظروف پذیرایی ویژه خانه و جهیزیه.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و موجودی نمایش‌شده صرفاً نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/743995898_18038333870814175_8723287385767421019_n_d5955355.jpg`,
  palette: {
    primary: '#946920',
    primaryHover: '#7a5518',
    primarySoft: 'rgba(148, 105, 32, 0.12)',
    goldAccent: '#d8b46e',
    secondary: '#1e5648',
    background: '#faf8f5',
    surface: '#ffffff',
    surfaceAlt: '#f3efe9',
    text: '#1a1815',
    muted: '#665f55',
    border: '#e7e0d5',
    dark: '#12110f',
    darkElevated: '#1e1b17',
  },
  searchKeywords: [
    'سرویس چینی غذاخوری',
    'آرکوپال جهیزیه',
    'میوه‌خوری کریستال',
    'قاشق و چنگال طلایی',
    'پیرکس شعله‌مستقیم',
    'سرویس چای‌خوری',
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
  root.style.setProperty('--brand-gold-accent', palette.goldAccent);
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

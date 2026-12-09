import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'dinnerware'
  | 'crystal'
  | 'arcopal'
  | 'cutlery'
  | 'tea'
  | 'pyrex'
  | 'tiered'
  | 'platter';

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
    id: 'story-porcelain',
    title: 'چینی جهیزیه',
    icon: 'dinnerware',
    badge: 'منتخب',
    slides: [
      {
        id: 'st-1-1',
        headline: 'سرویس چینی گلزار طلایی',
        caption: 'لعاب عاجی گرم با نقوش طلایی کلاسیک در دو نسخه ۶ نفره و ۱۲ نفره کامل.',
        accentLabel: 'سرویس غذاخوری',
        targetProductId: 'toska-porcelain-golzar',
        gradientClass: 'from-[#141210] via-[#2b2114] to-[#141210]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب تعداد پارچه و رنگ حاشیه',
        caption: 'در صفحه کالا بین پکیج‌های ۲۸ پارچه و ۱۰۲ پارچه یا حاشیه پلاتین و طلایی انتخاب کنید.',
        accentLabel: 'تنوع سرویس',
        targetProductId: 'toska-porcelain-golzar',
        gradientClass: 'from-[#171411] via-[#362816] to-[#12110f]',
      },
    ],
  },
  {
    id: 'story-crystal',
    title: 'بلور و کریستال',
    icon: 'crystal',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'تراش الماسی در ظروف پذیرایی',
        caption: 'ست میوه‌خوری و شکلات‌خوری پایه‌دار با شفافیت درخشان برای جلوه میز مهمانی.',
        accentLabel: 'کریستال پذیرایی',
        targetProductId: 'toska-crystal-kashkool',
        gradientClass: 'from-[#121315] via-[#25272b] to-[#12110f]',
      },
    ],
  },
  {
    id: 'story-arcopal',
    title: 'آرکوپال روزمره',
    icon: 'arcopal',
    slides: [
      {
        id: 'st-3-1',
        headline: 'سبکی و زیبایی در سرویس آرکوپال',
        caption: 'طرح برگ زیتون با حاشیه ظریف طلایی مناسب استفاده روزانه خانواده و زوج‌های جوان.',
        accentLabel: 'آرکوپال توسکا',
        targetProductId: 'toska-arcopal-botanical',
        gradientClass: 'from-[#141614] via-[#222a23] to-[#12110f]',
      },
    ],
  },
  {
    id: 'story-cutlery',
    title: 'قاشق و چنگال',
    icon: 'cutlery',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'سرویس استیل ۱۸/۱۰ مدل رویال',
        caption: 'پرداخت آینه‌ای در دو رنگ نقره‌ای لبه‌طلایی و طلایی شامپاینی با ۶ و ۱۲ نفره.',
        accentLabel: 'سرویس کارد و قاشق',
        targetProductId: 'toska-cutlery-royal',
        gradientClass: 'from-[#141210] via-[#332714] to-[#141210]',
      },
    ],
  },
  {
    id: 'story-tea',
    title: 'چای‌خوری لوکس',
    icon: 'tea',
    slides: [
      {
        id: 'st-5-1',
        headline: 'سرویس چای‌خوری ۱۷ پارچه عاجی',
        caption: 'قوری دسته طلایی، قندان، شیرریز و ۶ دست فنجان و نعلبکی برای پذیرایی عصرانه.',
        accentLabel: 'سرویس چای و قهوه',
        targetProductId: 'toska-tea-set-royal',
        gradientClass: 'from-[#171310] via-[#2e2315] to-[#12110f]',
      },
    ],
  },
  {
    id: 'story-pyrex',
    title: 'پیرکس فر',
    icon: 'pyrex',
    slides: [
      {
        id: 'st-6-1',
        headline: 'از فر مستقیم روی میز غذاخوری',
        caption: 'ظروف پیرکس بوروسیلیکات درب‌دار در ظرفیت‌های ۲.۲ و ۳.۲ لیتر.',
        accentLabel: 'پخت و سرو',
        targetProductId: 'toska-pyrex-oval',
        gradientClass: 'from-[#121414] via-[#1f2928] to-[#12110f]',
      },
    ],
  },
  {
    id: 'story-tiered',
    title: 'شیرینی‌خوری',
    icon: 'tiered',
    slides: [
      {
        id: 'st-7-1',
        headline: 'شیرینی‌خوری دوطبقه پایه برنجی',
        caption: 'چیدمان چندطبقه شیرینی و دسر با صفحات چینی حاشیه‌دار و پایه طلایی.',
        accentLabel: 'چیدمان میز',
        targetProductId: 'toska-cake-stand-2tier',
        gradientClass: 'from-[#161310] via-[#2c2214] to-[#12110f]',
      },
    ],
  },
  {
    id: 'story-platter',
    title: 'دیس و اردو',
    icon: 'platter',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ست دیس و پیاله‌های اردوخوری',
        caption: 'سرو منظم پیش‌غذا، تنقلات و چاشنی‌ها روی استند فلزی طلایی.',
        accentLabel: 'ظروف سرو',
        targetProductId: 'toska-serving-platter-trio',
        gradientClass: 'from-[#141210] via-[#2b2216] to-[#141210]',
      },
    ],
  },
];

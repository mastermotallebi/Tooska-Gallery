import type { CategoryId } from './categories';

import heroDinnerwareImg from '../assets/images/hero_toska_dinnerware_1796817827671.jpg';
import porcelainDiningImg from '../assets/images/product_porcelain_dining_set_1796817828065.jpg';
import crystalBowlImg from '../assets/images/product_crystal_serving_bowl_1796817828118.jpg';
import arcopalFloralImg from '../assets/images/product_arcopal_floral_set_1796817827956.jpg';
import goldCutleryImg from '../assets/images/product_gold_cutlery_set_1796817828687.jpg';
import teaCoffeePorcelainImg from '../assets/images/product_tea_coffee_porcelain_1796817828908.jpg';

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
    id: 'slide-bridal-table',
    eyebrow: 'کلکسیون ویژه جهیزیه و پذیرایی گالری توسکا',
    title: 'شکوه چینی و بلور در میز شما',
    subtitle: 'سرویس‌های غذاخوری چینی استخوانی، بلور تراش‌دار و قاشق و چنگال طلایی — اصالت و زیبایی در چیدمان منزل',
    ctaLabel: 'مشاهده سرویس گلزار',
    targetProductId: 'toska-porcelain-golzar',
    image: heroDinnerwareImg,
    gradientBg: 'from-[#12110f] via-[#1f1b16] to-[#362b19]',
  },
  {
    id: 'slide-crystal',
    eyebrow: 'تراش‌های الماسی و درخشش شفاف',
    title: 'ظروف بلور و کریستال پذیرایی',
    subtitle: 'میوه‌خوری‌ها، شکلات‌خوری‌های پایه بلند و پارچ و لیوان‌های تراش‌خورده برای میزبانی به‌یادماندنی',
    ctaLabel: 'مشاهده بلور و کریستال',
    targetCategory: 'crystal',
    image: crystalBowlImg,
    gradientBg: 'from-[#141210] via-[#24201b] to-[#3a3125]',
  },
  {
    id: 'slide-tea-service',
    eyebrow: 'چیدمان صمیمی عصرانه',
    title: 'سرویس‌های چای‌خوری و قاشق و چنگال',
    subtitle: 'ترکیب عاجی و طلایی برای سرو چای و قهوه در کنار سرویس‌های استیل ۱۸/۱۰ با پرداخت آینه‌ای',
    ctaLabel: 'مشاهده سرویس چای‌خوری',
    targetProductId: 'toska-tea-set-royal',
    image: teaCoffeePorcelainImg,
    gradientBg: 'from-[#161310] via-[#282117] to-[#42321b]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-porcelain',
    tag: 'چینی و بن‌چاینا',
    title: 'سرویس‌های چینی جهیزیه',
    subtitle: '۶ و ۱۲ نفره با نقوش طلایی',
    categoryId: 'porcelain',
    image: porcelainDiningImg,
    surfaceGradient: 'from-[#141210] via-[#241f18] to-[#45341b]',
  },
  {
    id: 'quad-crystal',
    tag: 'درخشش پذیرایی',
    title: 'بلور و کریستال',
    subtitle: 'میوه‌خوری و پارچ تراش‌دار',
    categoryId: 'crystal',
    image: crystalBowlImg,
    surfaceGradient: 'from-[#121315] via-[#212326] to-[#3b3324]',
  },
  {
    id: 'quad-arcopal',
    tag: 'سبک و کاربردی',
    title: 'سرویس‌های آرکوپال',
    subtitle: 'مناسب استفاده روزمره و مهمانی',
    categoryId: 'arcopal',
    image: arcopalFloralImg,
    surfaceGradient: 'from-[#141614] via-[#202721] to-[#353d34]',
  },
  {
    id: 'quad-cutlery',
    tag: 'استیل ۱۸/۱۰',
    title: 'قاشق و چنگال و پذیرایی',
    subtitle: 'پرداخت آینه‌ای و حاشیه طلایی',
    categoryId: 'cutlery',
    image: goldCutleryImg,
    surfaceGradient: 'from-[#151210] via-[#261f16] to-[#4a3719]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-bone', name: 'Bone China', subtitle: 'چینی استخوانی ظریف و شفاف' },
  { id: 'c-opal', name: 'Opal Glass', subtitle: 'سرویس‌های سبک آرکوپال' },
  { id: 'c-crystal', name: 'Cut Crystal', subtitle: 'ظروف بلور و کریستال تراش‌دار' },
  { id: 'c-pyrex', name: 'Borosilicate', subtitle: 'پیرکس مقاوم فر و سرو' },
  { id: 'c-steel', name: '18/10 Steel', subtitle: 'سرویس قاشق و چنگال آینه‌ای' },
  { id: 'c-bridal', name: 'Bridal Table', subtitle: 'پکیج‌های منتخب جهیزیه' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-gold', name: 'Gold Rim', subtitle: 'ظروف حاشیه‌طلایی کلاسیک' },
  { id: 'c-tea', name: 'Tea Service', subtitle: 'سرویس قوری و فنجان عصرانه' },
  { id: 'c-platters', name: 'Serving Ware', subtitle: 'دیس، شیرینی‌خوری و اردوخوری' },
  { id: 'c-tureen', name: 'Dining Classic', subtitle: 'سوپ‌خوری و ظروف سفره رسمی' },
  { id: 'c-minimal', name: 'Pure Ivory', subtitle: 'طراحی مینیمال عاجی و صدفی' },
  { id: 'c-toska', name: 'TOSKA Selection', subtitle: 'گزیده‌های چیدمان گالری توسکا' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-porcelain',
    title: 'سرویس‌های چینی و آرکوپال جهیزیه',
    subtitle: 'از سرویس‌های ۶ نفره روزمره تا پکیج ۱۰۲ پارچه مهمانی',
    categoryId: 'porcelain',
    image: porcelainDiningImg,
  },
  {
    id: 'spot-serving',
    title: 'ظروف پذیرایی، چای‌خوری و کریستال',
    subtitle: 'میوه‌خوری تراش‌دار، ست قوری و فنجان و دیس‌های پایه برنجی',
    categoryId: 'serving',
    image: teaCoffeePorcelainImg,
  },
];

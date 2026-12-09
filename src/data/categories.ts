export type CategoryId =
  | 'all'
  | 'porcelain'
  | 'arcopal'
  | 'crystal'
  | 'pyrex'
  | 'cutlery'
  | 'serving';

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
    description: 'نمایش تمام ظروف چینی، بلور، آرکوپال، قاشق و چنگال و سرویس‌های پذیرایی گالری توسکا',
  },
  {
    id: 'porcelain',
    title: 'سرویس چینی',
    shortTitle: 'چینی',
    description: 'سرویس‌های غذاخوری چینی و بن‌چاینا مناسب جهیزیه و پذیرایی رسمی',
  },
  {
    id: 'arcopal',
    title: 'سرویس آرکوپال',
    shortTitle: 'آرکوپال',
    description: 'سرویس‌های سبک و مقاوم اوپال مناسب استفاده روزمره و خانوادگی',
  },
  {
    id: 'crystal',
    title: 'بلور و کریستال',
    shortTitle: 'کریستال',
    description: 'میوه‌خوری، شکلات‌خوری، پارچ و لیوان‌های تراش‌دار درخشان',
  },
  {
    id: 'pyrex',
    title: 'ظروف پیرکس و فر',
    shortTitle: 'پیرکس',
    description: 'ظروف پیرکس مقاوم در برابر حرارت برای پخت‌وپز و سرو مستقیم',
  },
  {
    id: 'cutlery',
    title: 'قاشق و چنگال',
    shortTitle: 'قاشق و چنگال',
    description: 'سرویس‌های قاشق و چنگال استیل ۱۸/۱۰ با پرداخت آینه‌ای و طلایی',
  },
  {
    id: 'serving',
    title: 'پذیرایی و چای‌خوری',
    shortTitle: 'پذیرایی',
    description: 'سرویس‌های چای‌خوری، شیرینی‌خوری دوطبقه، دیس و اردوخوری‌های شکیل',
  },
];

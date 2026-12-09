import type { CategoryId } from './categories';

import porcelainDiningImg from '../assets/images/product_porcelain_dining_set_1796817828065.jpg';
import crystalBowlImg from '../assets/images/product_crystal_serving_bowl_1796817828118.jpg';
import arcopalFloralImg from '../assets/images/product_arcopal_floral_set_1796817827956.jpg';
import goldCutleryImg from '../assets/images/product_gold_cutlery_set_1796817828687.jpg';
import teaCoffeePorcelainImg from '../assets/images/product_tea_coffee_porcelain_1796817828908.jpg';

import pyrexCasseroleSvg from '../assets/images/product_pyrex_casserole.svg';
import crystalGlassesSvg from '../assets/images/product_crystal_glasses.svg';
import tieredCakeStandSvg from '../assets/images/product_tiered_cake_stand.svg';
import soupTureenSvg from '../assets/images/product_soup_tureen.svg';
import servingPlatterSvg from '../assets/images/product_serving_platter.svg';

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
    id: 'toska-porcelain-golzar',
    title: 'سرویس غذاخوری چینی استخوانی گالری توسکا طرح گلزار طلایی',
    englishModel: 'TOSKA Golzar Fine China',
    brandName: 'TOSKA',
    categoryId: 'porcelain',
    categoryLabel: 'سرویس چینی',
    image: porcelainDiningImg,
    gallery: [porcelainDiningImg, soupTureenSvg, teaCoffeePorcelainImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'منتخب جهیزیه',
    bestSellerRank: 1,
    shortDescription:
      'سرویس چینی عاجی ظریف با حاشیه گل‌طلایی کلاسیک، شامل پلوخوری، خورشت‌خوری، سوپ‌خوری درب‌دار و ست چای‌خوری.',
    fullDescription:
      'سرویس غذاخوری طرح گلزار طلایی به‌عنوان یکی از مدل‌های شاخص گالری توسکا برای چیدمان میزهای رسمی و جهیزیه طراحی شده است. لعاب شفاف عاجی‌رنگ در کنار نقوش ظریف طلایی، جلوه‌ای گرم و ماندگار به میز غذاخوری می‌بخشد. جزئیات، قیمت و موجودی درج‌شده در این صفحه نمونه پیش‌نمایش هستند.',
    variants: [
      {
        id: 'golzar-102p-ivory',
        label: 'عاجی و طلایی · سرویس ۱۲ نفره (۱۰۲ پارچه)',
        colorName: 'عاجی و طلایی',
        colorHex: '#d8b46e',
        optionGroupLabel: 'تعداد پارچه سرویس',
        optionValue: '۱۲ نفره · ۱۰۲ پارچه کامل',
        price: 34800000,
        originalPrice: 38500000,
        stock: 6,
        image: porcelainDiningImg,
      },
      {
        id: 'golzar-28p-ivory',
        label: 'عاجی و طلایی · سرویس ۶ نفره (۲۸ پارچه)',
        colorName: 'عاجی و طلایی',
        colorHex: '#d8b46e',
        optionGroupLabel: 'تعداد پارچه سرویس',
        optionValue: '۶ نفره · ۲۸ پارچه',
        price: 14900000,
        originalPrice: 16400000,
        stock: 9,
        image: porcelainDiningImg,
      },
      {
        id: 'golzar-102p-platinum',
        label: 'سفید صدفی و نقره‌ای · سرویس ۱۲ نفره (۱۰۲ پارچه)',
        colorName: 'سفید صدفی و پلاتین',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'تعداد پارچه سرویس',
        optionValue: '۱۲ نفره · ۱۰۲ پارچه کامل',
        price: 35600000,
        stock: 0,
        image: porcelainDiningImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه (نمونه)', value: 'چینی استخوانی لعاب‌دار با حاشیه متالیک' },
      { label: 'رنگ و نقوش', value: 'کرم عاجی با طرح گل‌های کلاسیک طلایی' },
      { label: 'اقلام سرویس ۱۰۲ پارچه', value: 'پلوخوری، خورشت‌خوری، پیش‌دستی، پیاله، دیس، سوپ‌خوری، قوری و فنجان' },
      { label: 'شستشو و نگهداری', value: 'شستشوی دستی با اسکاچ نرم برای حفظ درخشش حاشیه طلایی' },
      { label: 'استفاده در مایکروویو', value: 'مناسب سرو گرم؛ به دلیل حاشیه طلایی در مایکروویو قرار نگیرد' },
    ],
    faqs: [
      {
        question: 'آیا سرویس ۶ نفره و ۱۲ نفره هر دو شامل سوپ‌خوری درب‌دار هستند؟',
        answer: 'در این مشخصات نمونه، سوپ‌خوری درب‌دار و ست چای‌خوری در پکیج کامل ۱۲ نفره (۱۰۲ پارچه) قرار دارند و نسخه ۲۸ پارچه ویژه چیدمان ۶ نفره است.',
      },
      {
        question: 'نحوه شستشوی ظروف چینی حاشیه‌طلایی چگونه است؟',
        answer: 'برای حفظ براقیت رگه‌های طلایی در طول زمان، شستشو با مایع ملایم و بدون سیم یا قرص‌های قوی ماشین ظرفشویی توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'toska-crystal-kashkool',
    title: 'ست میوه‌خوری و شکلات‌خوری پایه‌دار کریستال تراش‌دار توسکا',
    englishModel: 'TOSKA Diamond Cut Crystal',
    brandName: 'TOSKA',
    categoryId: 'crystal',
    categoryLabel: 'بلور و کریستال',
    image: crystalBowlImg,
    gallery: [crystalBowlImg, crystalGlassesSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کاسه میوه‌خوری عمیق و شکلات‌خوری درب‌دار پایه بلند با تراش‌های الماسی و شفافیت بالا.',
    fullDescription:
      'تراش‌های عمیق هندسی در ست میوه‌خوری و شکلات‌خوری کریستال توسکا، نور محیط را به‌زیبایی منعکس می‌کنند و نقطه کانونی میز پذیرایی را می‌سازند. اطلاعات این کالا نمونه نمایشی فروشگاه است.',
    variants: [
      {
        id: 'crystal-clear-set',
        label: 'بلور شفاف تراش الماسی · ست دو تکه',
        colorName: 'بلور شفاف',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'نوع بسته',
        optionValue: 'ست میوه‌خوری + شکلات‌خوری',
        price: 7850000,
        originalPrice: 8900000,
        stock: 8,
        image: crystalBowlImg,
      },
      {
        id: 'crystal-amber-set',
        label: 'شامپاینی ملایم · ست دو تکه',
        colorName: 'شامپاینی ملایم',
        colorHex: '#d4af6a',
        optionGroupLabel: 'نوع بسته',
        optionValue: 'ست میوه‌خوری + شکلات‌خوری',
        price: 8400000,
        stock: 4,
        image: crystalBowlImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه (نمونه)', value: 'کریستال شفاف با تراش کلاسیک الماسی' },
      { label: 'تعداد اقلام', value: '۲ تکه (میوه‌خوری پایه کوتاه + شکلات‌خوری درب‌دار پایه بلند)' },
      { label: 'قطر دهانه میوه‌خوری', value: 'حدود ۲۸ سانتی‌متر (مشخصات نمونه)' },
      { label: 'نحوه شستشو', value: 'شستشو با آب ولرم و خشک‌کردن با دستمال میکروفایبر برای جلوگیری از لک آب' },
    ],
    faqs: [
      {
        question: 'چگونه شفافیت کریستال را بدون جای لک حفظ کنیم؟',
        answer: 'پس از آبکشی با آب ولرم، خشک‌کردن بلافاصله با حوله نخی بدون پرز باعث درخشندگی کامل سطح تراش‌خورده می‌شود.',
      },
    ],
  },
  {
    id: 'toska-arcopal-botanical',
    title: 'سرویس غذاخوری آرکوپال توسکا طرح برگ زیتون با لبه‌طلایی',
    englishModel: 'TOSKA Olive Opal Arcopal',
    brandName: 'TOSKA',
    categoryId: 'arcopal',
    categoryLabel: 'سرویس آرکوپال',
    image: arcopalFloralImg,
    gallery: [arcopalFloralImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'ظروف اوپال سبک و مقاوم در برابر لب‌پریدگی با نقش برگ‌های مریم‌گلی و خط ظریف طلایی.',
    fullDescription:
      'سرویس آرکوپال طرح برگ زیتون ترکیبی از ظرافت ظروف مهمانی و سبکی مورد نیاز برای استفاده روزانه خانواده‌ها و زوج‌های جوان است. مقادیر قیمت و موجودی نمونه هستند.',
    variants: [
      {
        id: 'arcopal-sage-26p',
        label: 'سفید و برگ مریم‌گلی · ۶ نفره (۲۶ پارچه)',
        colorName: 'سبز مریم‌گلی و طلایی',
        colorHex: '#738c76',
        optionGroupLabel: 'تعداد پارچه سرویس',
        optionValue: '۶ نفره · ۲۶ پارچه',
        price: 6250000,
        originalPrice: 6950000,
        stock: 12,
        image: arcopalFloralImg,
      },
      {
        id: 'arcopal-ivory-48p',
        label: 'سفید صدفی حاشیه ظریف · ۱۲ نفره (۴۸ پارچه)',
        colorName: 'سفید صدفی',
        colorHex: '#e7e5e4',
        optionGroupLabel: 'تعداد پارچه سرویس',
        optionValue: '۱۲ نفره · ۴۸ پارچه',
        price: 11800000,
        stock: 5,
        image: arcopalFloralImg,
      },
    ],
    specs: [
      { label: 'جنس (نمونه)', value: 'شیشه اوپال حرارت‌دیده (آرکوپال)' },
      { label: 'وزن و ضخامت', value: 'سبک، خوش‌دست و مناسب چیدمان روی هم' },
      { label: 'مقاومت حرارتی', value: 'مقاوم در برابر تغییر دمای متعارف سرو غذا' },
      { label: 'شستشو', value: 'شستشوی آسان؛ برای نسخه لبه‌طلایی برنامه ملایم پیشنهاد می‌شود' },
    ],
    faqs: [
      {
        question: 'تفاوت آرکوپال با چینی در استفاده روزمره چیست؟',
        answer: 'ظروف آرکوپال وزن سبک‌تری دارند، فضای کمتری در کابینت اشغال می‌کنند و در برابر ضربات سبک روزانه مقاومت مناسبی نشان می‌دهند.',
      },
    ],
  },
  {
    id: 'toska-cutlery-royal',
    title: 'سرویس قاشق و چنگال استیل ۱۸/۱۰ توسکا مدل رویال',
    englishModel: 'TOSKA Royal Flatware',
    brandName: 'TOSKA',
    categoryId: 'cutlery',
    categoryLabel: 'قاشق و چنگال',
    image: goldCutleryImg,
    gallery: [goldCutleryImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'سرویس قاشق، چنگال، کارد و قاشق چای‌خوری با پرداخت آینه‌ای و حاشیه طلایی شامپاینی.',
    fullDescription:
      'ست قاشق و چنگال مدل رویال با طراحی خوش‌فرم دسته و توازن وزن مناسب، جلوه‌ای هماهنگ در کنار سرویس‌های چینی و آرکوپال ایجاد می‌کند. مشخصات درج‌شده نمونه طراحی پیش‌نمایش است.',
    variants: [
      {
        id: 'cutlery-24p-bicolor',
        label: 'نقره‌ای با حاشیه طلایی · ۶ نفره (۲۴ پارچه)',
        colorName: 'نقره‌ای و حاشیه طلایی',
        colorHex: '#c89d54',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۶ نفره · ۲۴ پارچه',
        price: 5400000,
        originalPrice: 6100000,
        stock: 15,
        image: goldCutleryImg,
      },
      {
        id: 'cutlery-54p-gold',
        label: 'طلایی شامپاینی · ۱۲ نفره (۵۴ پارچه)',
        colorName: 'طلایی شامپاینی',
        colorHex: '#b8893a',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۱۲ نفره · ۵۴ پارچه همراه سرویس سرو',
        price: 12900000,
        stock: 7,
        image: goldCutleryImg,
      },
      {
        id: 'cutlery-24p-matte',
        label: 'نقره‌ای مات کلاسیک · ۶ نفره (۲۴ پارچه)',
        colorName: 'نقره‌ای مات',
        colorHex: '#94a3b8',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۶ نفره · ۲۴ پارچه',
        price: 4950000,
        stock: 0,
        image: goldCutleryImg,
      },
    ],
    specs: [
      { label: 'آلیاژ بدنه (نمونه)', value: 'استیل ضدزنگ ۱۸/۱۰ با پرداخت آینه‌ای' },
      { label: 'اقلام ۲۴ پارچه', value: '۶ قاشق غذاخوری، ۶ چنگال، ۶ کارد، ۶ قاشق چای‌خوری' },
      { label: 'روکش تزئینی', value: 'حاشیه رنگ طلایی مقاوم در نسخه دو رنگ' },
      { label: 'نگهداری', value: 'خشک‌کردن پس از شستشو برای جلوگیری از لک شدن سطح براق' },
    ],
    faqs: [
      {
        question: 'در نسخه ۱۲ نفره چه اقلام اضافه‌ای وجود دارد؟',
        answer: 'در پکیج نمونه ۵۴ پارچه علاوه بر سرویس ۱۲ نفره کامل، ملاقه، کفگیر و قاشق‌های سالاد سرو نیز گنجانده شده است.',
      },
    ],
  },
  {
    id: 'toska-tea-set-royal',
    title: 'سرویس چای‌خوری و قهوه‌خوری چینی استخوانی توسکا',
    englishModel: 'TOSKA Ivory Tea Service',
    brandName: 'TOSKA',
    categoryId: 'serving',
    categoryLabel: 'پذیرایی و چای‌خوری',
    image: teaCoffeePorcelainImg,
    gallery: [teaCoffeePorcelainImg, tieredCakeStandSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'قوری دسته طلایی، قندان درب‌دار، شیرریز و ۶ دست فنجان و نعلبکی عاجی با لبه طلایی.',
    fullDescription:
      'یک ست پذیرایی کامل برای عصرانه و مهمانی‌های صمیمی که در رنگ عاجی گرم با پرداخت طلایی ظریف عرضه می‌شود. این محصول به‌عنوان نمونه نمایشی در پیش‌نمایش گالری توسکا قرار گرفته است.',
    variants: [
      {
        id: 'tea-17p-ivory',
        label: 'عاجی حاشیه‌طلایی · سرویس ۱۷ پارچه',
        colorName: 'عاجی و طلایی',
        colorHex: '#e4c994',
        optionGroupLabel: 'ترکیب سرویس',
        optionValue: '۱۷ پارچه (قوری + قندان + شیرریز + ۶ فنجان و نعلبکی)',
        price: 6800000,
        originalPrice: 7500000,
        stock: 10,
        image: teaCoffeePorcelainImg,
      },
      {
        id: 'tea-12p-pearl',
        label: 'سفید صدفی · ۶ فنجان و نعلبکی',
        colorName: 'سفید صدفی',
        colorHex: '#f1f5f9',
        optionGroupLabel: 'ترکیب سرویس',
        optionValue: '۱۲ پارچه (۶ فنجان و نعلبکی)',
        price: 4100000,
        stock: 14,
        image: teaCoffeePorcelainImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه (نمونه)', value: 'چینی استخوانی سبک با لعاب براق' },
      { label: 'گنجایش قوری', value: 'حدود ۱.۱ لیتر (مشخصات نمونه)' },
      { label: 'طراحی دسته و سرقوری', value: 'پوشش طلایی براق با انحنای ارگونومیک' },
      { label: 'کاربری', value: 'سرو چای، دمنوش و قهوه در پذیرایی عصرانه و جهیزیه' },
    ],
    faqs: [
      {
        question: 'آیا ست ۱۷ پارچه همراه با سینی است؟',
        answer: 'خیر، سینی سنگی موجود در تصویر دکوراتیو است و اقلام سرویس ۱۷ پارچه شامل قوری، قندان، شیرریز و ۶ دست فنجان و نعلبکی هستند.',
      },
    ],
  },
  {
    id: 'toska-pyrex-oval',
    title: 'ظرف پیرکس درب‌دار بیضی شعله‌مستقیم و فر توسکا',
    englishModel: 'TOSKA Borosilicate Bake',
    brandName: 'TOSKA',
    categoryId: 'pyrex',
    categoryLabel: 'ظروف پیرکس و فر',
    image: pyrexCasseroleSvg,
    gallery: [pyrexCasseroleSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'ظرف پخت و سرو شیشه بوروسیلیکات شفاف با درب گنبدی مناسب فر، مایکروویو و میز غذا.',
    fullDescription:
      'ظروف پیرکس گالری توسکا برای انتقال مستقیم غذا از فر به سفره و میز پذیرایی طراحی شده‌اند تا بدون جابه‌جایی ظرف، خوراک‌ها گرم و منظم سرو شوند.',
    variants: [
      {
        id: 'pyrex-clear-32',
        label: 'شفاف · ظرفیت ۳.۲ لیتر',
        colorName: 'شفاف کریستالی',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'گنجایش ظرف',
        optionValue: '۳.۲ لیتر (بیضی بزرگ)',
        price: 1850000,
        originalPrice: 2150000,
        stock: 18,
        image: pyrexCasseroleSvg,
      },
      {
        id: 'pyrex-amber-22',
        label: 'عسلی دودی · ظرفیت ۲.۲ لیتر',
        colorName: 'عسلی دودی',
        colorHex: '#b45309',
        optionGroupLabel: 'گنجایش ظرف',
        optionValue: '۲.۲ لیتر (بیضی متوسط)',
        price: 1580000,
        stock: 11,
        image: pyrexCasseroleSvg,
      },
    ],
    specs: [
      { label: 'جنس شیشه (نمونه)', value: 'بوروسیلیکات مقاوم در برابر حرارت فر' },
      { label: 'درب همراه', value: 'درب شیشه‌ای گنبدی با دستگیره مقاوم' },
      { label: 'قابل استفاده در', value: 'فر، مایکروویو، یخچال و ماشین ظرفشویی' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان ظرف داغ را بلافاصله روی سطح سرد و خیس گذاشت؟',
        answer: 'برای طول عمر بیشتر شیشه بوروسیلیکات، بهتر است از شوک حرارتی ناگهانی پرهیز کرده و ظرف داغ را روی زیرقابلمه‌ای خشک قرار دهید.',
      },
    ],
  },
  {
    id: 'toska-crystal-pitcher',
    title: 'سرویس پارچ و ۶ لیوان بلور کریستال پایه‌دار توسکا',
    englishModel: 'TOSKA Crystal Carafe Set',
    brandName: 'TOSKA',
    categoryId: 'crystal',
    categoryLabel: 'بلور و کریستال',
    image: crystalGlassesSvg,
    gallery: [crystalGlassesSvg, crystalBowlImg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'پارچ ۱.۵ لیتری دسته‌دار همراه با ۶ لیوان پایه‌دار با تراش لوزی هماهنگ برای میز پذیرایی.',
    fullDescription:
      'سرویس پارچ و لیوان کریستال توسکا با خطوط تراش‌خورده ظریف و پایه متعادل، مکمل طبیعی سرویس‌های غذاخوری چینی در مهمانی‌ها و جهیزیه است.',
    variants: [
      {
        id: 'pitcher-7p-clear',
        label: 'ست ۷ پارچه · شفاف تراش کلاسیک',
        colorName: 'بلور شفاف',
        colorHex: '#e2e8f0',
        optionGroupLabel: 'اقلام ست',
        optionValue: 'پارچ ۱.۵ لیتر + ۶ لیوان پایه‌دار',
        price: 4900000,
        originalPrice: 5500000,
        stock: 9,
        image: crystalGlassesSvg,
      },
    ],
    specs: [
      { label: 'تعداد اقلام', value: '۷ پارچه (۱ پارچ + ۶ لیوان)' },
      { label: 'طراحی', value: 'تراش لوزی با حاشیه ظریف' },
      { label: 'گنجایش پارچ (نمونه)', value: '۱.۵ لیتر' },
    ],
    faqs: [
      {
        question: 'آیا لیوان‌ها به‌صورت تکی هم قابل سفارش هستند؟',
        answer: 'در این پیش‌نمایش محصول به‌صورت ست کامل ۷ پارچه ارائه شده است.',
      },
    ],
  },
  {
    id: 'toska-cake-stand-2tier',
    title: 'شیرینی‌خوری دوطبقه چینی استخوانی با پایه طلایی توسکا',
    englishModel: 'TOSKA Tiered Pastry Stand',
    brandName: 'TOSKA',
    categoryId: 'serving',
    categoryLabel: 'پذیرایی و چای‌خوری',
    image: tieredCakeStandSvg,
    gallery: [tieredCakeStandSvg, teaCoffeePorcelainImg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'استند پذیرایی دو یا سه‌طبقه با بشقاب‌های چینی عاجی حاشیه‌طلایی و میله برنجی رنگ ثابت.',
    fullDescription:
      'شیرینی‌خوری طبقاتی گالری توسکا فضای میز پذیرایی را منظم نگه می‌دارد و با قابلیت بازشدن آسان قطعات، شستشو و نگهداری کم‌حجمی دارد.',
    variants: [
      {
        id: 'stand-2tier-ivory',
        label: 'دوطبقه · عاجی و طلایی',
        colorName: 'عاجی و طلایی',
        colorHex: '#d8b46e',
        optionGroupLabel: 'تعداد طبقه',
        optionValue: '۲ طبقه (قطر ۲۰ و ۲۶ سانتی‌متر)',
        price: 2650000,
        stock: 13,
        image: tieredCakeStandSvg,
      },
      {
        id: 'stand-3tier-white',
        label: 'سه‌طبقه · سفید صدفی',
        colorName: 'سفید صدفی',
        colorHex: '#f8fafc',
        optionGroupLabel: 'تعداد طبقه',
        optionValue: '۳ طبقه پذیرایی مجلسی',
        price: 3450000,
        stock: 5,
        image: tieredCakeStandSvg,
      },
    ],
    specs: [
      { label: 'جنس صفحات', value: 'چینی لعاب‌دار با نوار طلایی' },
      { label: 'پایه و میله', value: 'فلز برنجی آبکاری‌شده طلایی' },
      { label: 'قابلیت مونتاژ', value: 'بسته‌بندی تخت با مونتاژ دستی آسان' },
    ],
    faqs: [
      {
        question: 'آیا برای نگهداری شیرینی و فینگرفود مناسب است؟',
        answer: 'بله، طراحی طبقاتی این مدل هم برای سرو شیرینی، شکلات و ماکارون و هم فینگرفودهای میز عصرانه مناسب است.',
      },
    ],
  },
  {
    id: 'toska-soup-tureen',
    title: 'سوپ‌خوری درب‌دار پایه‌دار چینی توسکا طرح کلاسیک',
    englishModel: 'TOSKA Classic Soup Tureen',
    brandName: 'TOSKA',
    categoryId: 'porcelain',
    categoryLabel: 'سرویس چینی',
    image: soupTureenSvg,
    gallery: [soupTureenSvg, porcelainDiningImg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'سوپ‌خوری و آش‌خوری چینی ۳ لیتری با درب قوس‌دار، دستگیره‌های ارگونومیک و نوار طلایی.',
    fullDescription:
      'برای تکمیل سرویس‌های غذاخوری یا جایگزینی سوپ‌خوری میز مهمانی، این مدل تک‌عددی در گالری توسکا با لعاب عاجی هماهنگ با اکثر سرویس‌های کلاسیک ارائه شده است.',
    variants: [
      {
        id: 'tureen-3l-ivory',
        label: 'عاجی حاشیه‌طلایی · ۳ لیتر',
        colorName: 'عاجی و طلایی',
        colorHex: '#d8b46e',
        optionGroupLabel: 'ظرفیت',
        optionValue: '۳ لیتر (سرو ۸ تا ۱۰ نفر)',
        price: 3200000,
        originalPrice: 3650000,
        stock: 7,
        image: soupTureenSvg,
      },
    ],
    specs: [
      { label: 'گنجایش (نمونه)', value: '۳ لیتر' },
      { label: 'جنس', value: 'چینی استخوانی لعاب‌دار' },
      { label: 'درب و دسته', value: 'دارای دستگیره‌های جانبی و قله طلایی درب' },
    ],
    faqs: [],
  },
  {
    id: 'toska-serving-platter-trio',
    title: 'ست دیس و سه‌تکه اردو‌خوری چینی با استند طلایی توسکا',
    englishModel: 'TOSKA Serving Platter Trio',
    brandName: 'TOSKA',
    categoryId: 'serving',
    categoryLabel: 'پذیرایی و چای‌خوری',
    image: servingPlatterSvg,
    gallery: [servingPlatterSvg],
    hasVariants: false,
    shortDescription:
      'دیس بیضی بزرگ همراه با سه پیاله سرامیکی/چینی و پایه فلزی برنجی برای سرو پیش‌غذا و مزه.',
    fullDescription:
      'این مجموعه ۵ تکه، سرو زیتون، ماست، ترشیجات و پیش‌غذاها را روی میز غذاخوری منظم و متقارن می‌کند و با پایه طلایی خود ارتفاع چشم‌نوازی به چیدمان می‌دهد.',
    variants: [
      {
        id: 'platter-trio-std',
        label: 'عاجی و پایه برنجی · ست ۵ تکه',
        colorName: 'عاجی و طلایی',
        colorHex: '#b8893a',
        optionGroupLabel: 'اقلام مجموعه',
        optionValue: '۱ دیس + ۳ پیاله + ۱ پایه فلزی',
        price: 2950000,
        stock: 11,
        image: servingPlatterSvg,
      },
    ],
    specs: [
      { label: 'اقلام همراه', value: '۱ دیس بیضی، ۳ پیاله مجزا و ۱ استند فلزی طلایی' },
      { label: 'جنس ظروف', value: 'چینی لعاب‌دار مقاوم در برابر لک' },
      { label: 'کاربری', value: 'پذیرایی پیش‌غذا، تنقلات و سرو چاشنی‌های سفره' },
    ],
    faqs: [],
  },
  {
    id: 'toska-arcopal-minimal',
    title: 'سرویس روزمره آرکوپال گرد سفید لبه‌پلاتینی توسکا',
    englishModel: 'TOSKA Minimal Platinum Opal',
    brandName: 'TOSKA',
    categoryId: 'arcopal',
    categoryLabel: 'سرویس آرکوپال',
    image: arcopalFloralImg,
    gallery: [arcopalFloralImg],
    hasVariants: true,
    shortDescription:
      'طراحی مینیمال بدون گل‌وبوته شلوغ با حاشیه ظریف پلاتینی برای میزهای مدرن و روزمره.',
    fullDescription:
      'برای طرفداران سادگی و مینیمالیسم، سرویس آرکوپال لبه‌پلاتینی در دو رنگ سفید روشن و کرم ملایم انتخابی کاربردی برای وعده‌های روزانه است.',
    variants: [
      {
        id: 'arcopal-min-white',
        label: 'سفید روشن · ۶ نفره (۲۵ پارچه)',
        colorName: 'سفید و پلاتینی',
        colorHex: '#e2e8f0',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۶ نفره · ۲۵ پارچه',
        price: 5400000,
        originalPrice: 5900000,
        stock: 10,
        image: arcopalFloralImg,
      },
      {
        id: 'arcopal-min-cream',
        label: 'کرم ملایم · ۶ نفره (۲۵ پارچه)',
        colorName: 'کرم ملایم',
        colorHex: '#ede3d2',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۶ نفره · ۲۵ پارچه',
        price: 5650000,
        stock: 6,
        image: arcopalFloralImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه (نمونه)', value: 'شیشه اوپال فشرده (آرکوپال)' },
      { label: 'سبک طراحی', value: 'مدرن و مینیمال با خط حاشیه ظریف' },
      { label: 'مناسب برای', value: 'استفاده روزانه خانواده و چیدمان مدرن' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}

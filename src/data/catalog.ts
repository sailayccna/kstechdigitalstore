export type SectionTab = 'products' | 'downloads' | 'blogs';

export interface ProductVariant {
  id: string;
  label: string;
  sublabel: string;
  price: number; // MMK
  originalPrice?: number;
  devices: string;
  delivery: string;
}

export interface VisualArtwork {
  image?: string;
  imageFit?: 'cover' | 'contain';
  monogram: string;
  tagline: string;
  palette: 'sky' | 'violet' | 'indigo' | 'cyan' | 'lavender' | 'cobalt';
  iconKey:
    | 'layers'
    | 'sparkles'
    | 'wand'
    | 'cpu'
    | 'camera'
    | 'video'
    | 'palette'
    | 'music'
    | 'send'
    | 'cloud'
    | 'headphones'
    | 'tablet'
    | 'harddrive'
    | 'download'
    | 'book';
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: 'Windows' | 'Windows Server' | 'Office' | 'Microsoft' | 'Autodesk' | 'Adobe' | 'Google' | 'Design' | 'Editing' | 'AntiVirus';
  licenseType: string;
  shortSpec: string;
  summary: string;
  myanmarNote: string;
  descriptionParagraphs?: string[];
  specs?: { label: string; value: string }[];
  planSelectorStyle?: 'chips' | 'dropdown';
  inStock: boolean;
  rating: string;
  soldCount: string;
  visual: VisualArtwork;
  variants: ProductVariant[];
  highlights: string[];
  activationSteps: string[];
  warrantyTerms: string[];
}

export interface DownloadItem {
  id: string;
  slug: string;
  title: string;
  category: 'Microsoft Office' | 'Creative Apps' | 'AI & Plugins' | 'Presets & LUTs' | 'Utilities';
  version: string;
  osSupport: string;
  fileSize: string;
  releaseDate: string;
  shortSpec: string;
  summary: string;
  descriptionParagraphs?: string[];
  downloadUrl?: string;
  videoUrl?: string;
  videoEmbedUrl?: string;
  sha256: string;
  requirements: string[];
  changelog: string[];
  installSteps: string[];
  visual: VisualArtwork;
}

export interface BlogSection {
  heading: string;
  body: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: 'Activation Guides' | 'AI Workflows' | 'Photography' | 'Tech Tips';
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  visual: VisualArtwork;
  sections: BlogSection[];
  externalLink?: {
    label: string;
    url: string;
    description?: string;
  };
  keyTakeaways: string[];
}

export const HERO_IMAGE = '/src/assets/images/hero_digital_studio_1796791866593.jpg';

const IMG_WINDOWS_11_PRO = '/assets/aistudio/Win11_fdf79a1b.jpeg';
const IMG_WINDOWS_11_HOME = '/assets/aistudio/Gemini_Generated_Image_ez06uoez06uoez06_3b00b063.jpeg';
const IMG_WINDOWS_10_PRO = '/assets/aistudio/Gemini_Generated_Image_8xuhgo8xuhgo8xuh_10d95033.jpeg';
const IMG_WINDOWS_10_HOME = '/assets/aistudio/Gemini_Generated_Image_sgbgursgbgursgbg_130d7fbb.jpeg';
const IMG_WINDOWS_10_ENTERPRISE = '/assets/aistudio/Gemini_Generated_Image_a0wr3ba0wr3ba0wr_0cd13e97.jpeg';
const IMG_OFFICE_365 = '/assets/aistudio/Gemini_Generated_Image_12ie7o12ie7o12ie_6bcd421d.jpeg';
const IMG_OFFICE_2024 = '/assets/aistudio/Gemini_Generated_Image_muassumuassumuas_8032cd07.jpeg';
const IMG_OFFICE_2021 = '/assets/aistudio/Gemini_Generated_Image_683nvj683nvj683n_74299351.jpeg';
const IMG_OFFICE_2019 = '/assets/aistudio/Gemini_Generated_Image_qyxk0aqyxk0aqyxk_10ba2bc5.jpeg';
const IMG_OFFICE_2016 = '/assets/aistudio/Gemini_Generated_Image_lek087lek087lek0_447a794b.jpeg';
const IMG_OFFICE_2013 = '/assets/aistudio/Gemini_Generated_Image_l6r5j5l6r5j5l6r5_a1ae2465.jpeg';
const IMG_OFFICE_2010 = '/assets/aistudio/Gemini_Generated_Image_7gdf8z7gdf8z7gdf_c41db2a7.jpeg';
const IMG_VISIO_2024 = '/assets/aistudio/Gemini_Generated_Image_p500f6p500f6p500_00547254.jpeg';
const IMG_VISIO_2021 = '/assets/aistudio/Gemini_Generated_Image_y9kn4jy9kn4jy9kn_e62752ca.jpeg';
const IMG_VISIO_2019 = '/assets/aistudio/Gemini_Generated_Image_np18bvnp18bvnp18_8ea90fdd.jpeg';
const IMG_VISIO_2016 = '/assets/aistudio/Gemini_Generated_Image_7uwzri7uwzri7uwz_f4b50c80.jpeg';
const IMG_PROJECT_2024 = '/assets/aistudio/Gemini_Generated_Image_arn3rqarn3rqarn3_178df06b.jpeg';
const IMG_PROJECT_2021 = '/assets/aistudio/Gemini_Generated_Image_uz6c84uz6c84uz6c_735f7986.jpeg';
const IMG_PROJECT_2019 = '/assets/aistudio/Gemini_Generated_Image_5637jp5637jp5637_bec6fe9f.jpeg';
const IMG_PROJECT_2016 = '/assets/aistudio/Gemini_Generated_Image_l8cemel8cemel8ce_2d3715f7.jpeg';
const IMG_AUTODESK_SUITE = '/assets/aistudio/Gemini_Generated_Image_or9xeuor9xeuor9x_85571004.jpeg';
const IMG_AUTOCAD = '/assets/aistudio/Gemini_Generated_Image_k4k5txk4k5txk4k5__1__26134c2e.jpeg';
const IMG_REVIT = '/assets/aistudio/Gemini_Generated_Image_phywdphywdphywdp_91a0cbca.jpeg';
const IMG_MAYA = '/assets/aistudio/Gemini_Generated_Image_9qb279qb279qb279_699877a1.jpeg';
const IMG_NAVISWORKS = '/assets/aistudio/Gemini_Generated_Image_7refnf7refnf7ref_1ce38386.jpeg';
const IMG_CANVA_EDU_PRO = '/assets/aistudio/Gemini_Generated_Image_8otyx38otyx38oty_1309cfcc.jpeg';
const IMG_CAPCUT_PRO = '/assets/aistudio/Gemini_Generated_Image_so8u3pso8u3pso8u_3b50880f.jpeg';
const IMG_ADOBE_ACROBAT_2019 = '/assets/aistudio/Gemini_Generated_Image_n7y3bxn7y3bxn7y3_f6d3a356.jpeg';
const IMG_GMAIL_STORAGE = '/assets/aistudio/Gemini_Generated_Image_jzpyycjzpyycjzpy_cace052f.jpeg';
const IMG_WINDOWS_SERVER_2016 = '/assets/aistudio/Gemini_Generated_Image_u2zg2ku2zg2ku2zg_0af21571.jpeg';
const IMG_WINDOWS_SERVER_2019 = '/assets/aistudio/Gemini_Generated_Image_7c59nx7c59nx7c59__1__8f317232.jpeg';
const IMG_WINDOWS_SERVER_2022 = '/assets/aistudio/Gemini_Generated_Image_q45wtdq45wtdq45w_8f790554.jpeg';
const IMG_POWER_BI_PRO = '/assets/aistudio/Gemini_Generated_Image_ccve5accve5accve_74f3d5a6.jpeg';
const IMG_MCAFEE_IS = '/assets/aistudio/Gemini_Generated_Image_g1v7btg1v7btg1v7_21ae0ff9.jpeg';
const IMG_MCAFEE_PLUS_PREMIUM = '/assets/aistudio/Gemini_Generated_Image_3360mq3360mq3360_afc7a533.jpeg';
const IMG_KASPERSKY_STANDARD = '/assets/aistudio/Gemini_Generated_Image_njiwd2njiwd2njiw_a33ac830.jpeg';
const IMG_KASPERSKY_PLUS = '/assets/aistudio/Gemini_Generated_Image_xlr6cjxlr6cjxlr6_05359e06.jpeg';
const IMG_KASPERSKY_PREMIUM = '/assets/aistudio/Gemini_Generated_Image_xlr6cjxlr6cjxlr6__1__828f2371.jpeg';
const IMG_CREATIVE_SUITE = '/src/assets/images/product_creative_suite_1796791866432.jpg';
const IMG_AI_RETOUCH = '/src/assets/images/product_ai_retouch_1796791865894.jpg';
const IMG_AUDIO_DESIGN = '/src/assets/images/product_audio_design_1796791867680.jpg';
const IMG_STORAGE_GADGET = '/src/assets/images/product_storage_gadget_1796791870153.jpg';
const IMG_BLOG_WORKSPACE = '/src/assets/images/blog_creator_workspace_1796791869931.jpg';
const IMG_BLOG_WIN_HOME_VS_PRO = '/assets/aistudio/windows-11-home-vs-windows-11-pro-768x357_ee88a45b.webp';
const IMG_BLOG_WIN10_HOME_TO_PRO = '/assets/aistudio/windows-10-home-pro-upgrade-home-930x620_a92ac927.webp';
const IMG_BLOG_LEARNTYPE_MM = '/assets/aistudio/myanmartyping_76309e5b.png';
const IMG_DL_KEYMAGIC_3 = '/assets/aistudio/Screenshot-2026-08-22-at-11.11.12-AM-1536x914_9b053c82.png';
const IMG_DL_OFFICE_SUITE = '/assets/aistudio/Gemini_Generated_Image_w8c7vw8c7vw8c7vw_1214a2ce.jpeg';

export function formatMMK(amount: number): string {
  return `${amount.toLocaleString('en-US')} Ks`;
}

export const PRODUCT_CATEGORIES = [
  'All',
  'Windows',
  'Windows Server',
  'Office',
  'Microsoft',
  'Autodesk',
  'Adobe',
  'Google',
  'Design',
  'Editing',
  'AntiVirus',
] as const;

export const DOWNLOAD_CATEGORIES = [
  'All',
  'Microsoft Office',
  'Creative Apps',
  'AI & Plugins',
  'Presets & LUTs',
  'Utilities',
] as const;

export const BLOG_CATEGORIES = [
  'All',
  'Activation Guides',
  'AI Workflows',
  'Photography',
  'Tech Tips',
] as const;

export const PRODUCTS: ProductItem[] = [
  {
    id: 'prod-windows-11-pro',
    slug: 'windows-11-pro-official-lifetime-license',
    name: 'Windows 11 Pro Official Lifetime License',
    category: 'Windows',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Key · 1 PC Lifetime · Official Updates · Full Activation Support',
    summary:
      '100% Official Microsoft Windows 11 Pro 1 Key 1 PC Lifetime License — stay safe from cracked OS malware risks with regular Microsoft updates and full activation support.',
    myanmarNote:
      '1 Key 1 PC Lifetime License ဖြစ်ပြီး ဝယ်ယူပါက Official Product Key ရရှိကာ Activated ဖြစ်တဲ့အထိ တာဝန်ယူလုပ်ဆောင်ပေးပါသည်။',
    descriptionParagraphs: [
      'ကွန်ပျူတာတစ်လုံးလုံး၏ လုံခြုံရေး၊ မြန်ဆန်တည်ငြိမ်မှုနှင့် နေ့စဉ်လုပ်ငန်းဆောင်တာများ အားလုံးကို အဓိကထိန်းချုပ်မောင်းနှင်ပေးနေသည်မှာ Operating System ဖြစ်ပါသည်။ Crack Version သို့မဟုတ် Activator များ အသုံးပြုခြင်းသည် System လုံခြုံရေးကို ပျက်စီးစေပြီး Virus, Malware နှင့် Ransomware များ အချိန်မရွေး ဝင်ရောက်ကာ အရေးကြီးဖိုင်နှင့် Data များ ဆုံးရှုံးနိုင်သည့် အန္တရာယ်အလွန်များပါသည်။ ထိုအန္တရာယ်များမှ ကင်းဝေးစေရန် ယခုအခါ တရားဝင် Windows 11 Pro License Version ကို ဈေးသက်သက်သာသာဖြင့် အလွယ်တကူ ဝယ်ယူအသုံးပြုနိုင်ပြီ ဖြစ်ပါသည်။',
      '1 Key 1 PC Lifetime License (စက် ၁ လုံး တစ်သက်တာ) အမျိုးအစားဖြစ်ပြီး ဝယ်ယူပါက 100% Official Product Key ရရှိမည်ဖြစ်ကာ Activated ဖြစ်တဲ့အထိ ကျွန်တော်တို့ဘက်မှ တာဝန်ယူ လုပ်ဆောင်ပေးပါသည်။ Microsoft Official Key အစစ်ဖြစ်သောကြောင့် Security Update နှင့် Windows 11 Pro Feature Update များကို ပုံမှန်ရရှိပြီး ရေရှည်စိတ်ချလက်ချ အသုံးပြုနိုင်မည် ဖြစ်ပါသည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '1,850+ sold',
    visual: {
      image: IMG_WINDOWS_11_PRO,
      imageFit: 'contain',
      monogram: 'W11',
      tagline: 'Windows 11 Pro Official',
      palette: 'sky',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'win11-pro-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 25000,
        devices: '1 Device (Windows 11 Pro)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '1 Key 1 PC Lifetime License (တစ်သက်တာလိုင်စင်)',
      'ဝယ်ယူပါက 100% Official Product Key ရရှိခြင်း',
      'Activated ဖြစ်တဲ့အထိ တာဝန်ယူ လုပ်ဆောင်ပေးခြင်း',
      'Official Key ဖြစ်၍ Microsoft Update များ ပုံမှန်ရရှိခြင်း',
      'Crack အန္တရာယ်နှင့် Virus/Malware များမှ လုံခြုံစိတ်ချရခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
      'Windows Settings → System → Activation → Change product key ထဲသို့ ဝင်ရောက်ပါ။',
      'ရရှိထားသော 25-digit Product Key ကို ထည့်သွင်းပြီး Activate နှိပ်ရုံဖြင့် ချက်ချင်း အသုံးပြုနိုင်ပါသည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
      'Activation ပြုလုပ်ရာတွင် အခက်အခဲရှိပါက Online Remote Support ဖြင့် ကူညီပေးပါသည်။',
    ],
  },
  {
    id: 'prod-windows-11-home',
    slug: 'windows-11-home-official-lifetime-license',
    name: 'Windows 11 Home Official Lifetime License',
    category: 'Windows',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Key · 1 PC Lifetime · Official Updates · Full Activation Support',
    summary:
      '100% Official Microsoft Windows 11 Home 1 Key 1 PC Lifetime License — stay safe from cracked OS malware risks with regular Microsoft updates and full activation support.',
    myanmarNote:
      '1 Key 1 PC Lifetime License ဖြစ်ပြီး ဝယ်ယူပါက Official Product Key ရရှိကာ Activated ဖြစ်တဲ့အထိ တာဝန်ယူလုပ်ဆောင်ပေးပါသည်။',
    descriptionParagraphs: [
      'ကွန်ပျူတာတစ်လုံးလုံး၏ လုံခြုံရေး၊ မြန်ဆန်တည်ငြိမ်မှုနှင့် နေ့စဉ်အသုံးပြုမှုအားလုံးကို အဓိကထိန်းချုပ်မောင်းနှင်ပေးနေသည်မှာ Operating System ဖြစ်ပါသည်။ Crack Version သို့မဟုတ် Activator များ အသုံးပြုခြင်းသည် System လုံခြုံရေးကို ပျက်စီးစေပြီး Virus, Malware နှင့် Ransomware များ အချိန်မရွေး ဝင်ရောက်ကာ ကိုယ်ရေးကိုယ်တာဖိုင်နှင့် Data များ ဆုံးရှုံးနိုင်သည့် အန္တရာယ်အလွန်များပါသည်။ ထိုအန္တရာယ်များမှ ကင်းဝေးစေရန် ယခုအခါ တရားဝင် Windows 11 Home License Version ကို ဈေးသက်သက်သာသာဖြင့် အလွယ်တကူ ဝယ်ယူအသုံးပြုနိုင်ပြီ ဖြစ်ပါသည်။',
      '1 Key 1 PC Lifetime License (စက် ၁ လုံး တစ်သက်တာ) အမျိုးအစားဖြစ်ပြီး ဝယ်ယူပါက 100% Official Product Key ရရှိမည်ဖြစ်ကာ Activated ဖြစ်တဲ့အထိ ကျွန်တော်တို့ဘက်မှ တာဝန်ယူ လုပ်ဆောင်ပေးပါသည်။ Microsoft Official Key အစစ်ဖြစ်သောကြောင့် Security Update နှင့် Windows 11 Home Update များကို ပုံမှန်ရရှိပြီး ရေရှည်စိတ်ချလက်ချ အသုံးပြုနိုင်မည် ဖြစ်ပါသည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '1,120+ sold',
    visual: {
      image: IMG_WINDOWS_11_HOME,
      imageFit: 'contain',
      monogram: 'W11',
      tagline: 'Windows 11 Home Official',
      palette: 'sky',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'win11-home-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 30000,
        devices: '1 Device (Windows 11 Home)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '1 Key 1 PC Lifetime License (တစ်သက်တာလိုင်စင်)',
      'ဝယ်ယူပါက 100% Official Product Key ရရှိခြင်း',
      'Activated ဖြစ်တဲ့အထိ တာဝန်ယူ လုပ်ဆောင်ပေးခြင်း',
      'Official Key ဖြစ်၍ Microsoft Update များ ပုံမှန်ရရှိခြင်း',
      'Crack အန္တရာယ်နှင့် Virus/Malware များမှ လုံခြုံစိတ်ချရခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-windows-10-pro',
    slug: 'windows-10-pro-official-lifetime-license',
    name: 'Windows 10 Pro Official Lifetime License',
    category: 'Windows',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Key · 1 PC Lifetime · Official Updates · Full Activation Support',
    summary:
      '100% Official Microsoft Windows 10 Pro 1 Key 1 PC Lifetime License — stay safe from cracked OS malware risks with regular Microsoft updates and full activation support.',
    myanmarNote:
      '1 Key 1 PC Lifetime License ဖြစ်ပြီး ဝယ်ယူပါက Official Product Key ရရှိကာ Activated ဖြစ်တဲ့အထိ တာဝန်ယူလုပ်ဆောင်ပေးပါသည်။',
    descriptionParagraphs: [
      'ကွန်ပျူတာတစ်လုံးလုံး၏ လုံခြုံရေး၊ မြန်ဆန်တည်ငြိမ်မှုနှင့် နေ့စဉ်လုပ်ငန်းဆောင်တာများ အားလုံးကို အဓိကထိန်းချုပ်မောင်းနှင်ပေးနေသည်မှာ Operating System ဖြစ်ပါသည်။ Crack Version သို့မဟုတ် Activator များ အသုံးပြုခြင်းသည် System လုံခြုံရေးကို ပျက်စီးစေပြီး Virus, Malware နှင့် Ransomware များ အချိန်မရွေး ဝင်ရောက်ကာ အရေးကြီးဖိုင်နှင့် Data များ ဆုံးရှုံးနိုင်သည့် အန္တရာယ်အလွန်များပါသည်။ ထိုအန္တရာယ်များမှ ကင်းဝေးစေရန် ယခုအခါ တရားဝင် Windows 10 Pro License Version ကို ဈေးသက်သက်သာသာဖြင့် အလွယ်တကူ ဝယ်ယူအသုံးပြုနိုင်ပြီ ဖြစ်ပါသည်။',
      '1 Key 1 PC Lifetime License (စက် ၁ လုံး တစ်သက်တာ) အမျိုးအစားဖြစ်ပြီး ဝယ်ယူပါက 100% Official Product Key ရရှိမည်ဖြစ်ကာ Activated ဖြစ်တဲ့အထိ ကျွန်တော်တို့ဘက်မှ တာဝန်ယူ လုပ်ဆောင်ပေးပါသည်။ Microsoft Official Key အစစ်ဖြစ်သောကြောင့် Security Update နှင့် Windows 10 Pro Update များကို ပုံမှန်ရရှိပြီး ရေရှည်စိတ်ချလက်ချ အသုံးပြုနိုင်မည် ဖြစ်ပါသည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '2,240+ sold',
    visual: {
      image: IMG_WINDOWS_10_PRO,
      imageFit: 'contain',
      monogram: 'W10',
      tagline: 'Windows 10 Pro Official',
      palette: 'cobalt',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'win10-pro-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 25000,
        devices: '1 Device (Windows 10 Pro)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '1 Key 1 PC Lifetime License (တစ်သက်တာလိုင်စင်)',
      'ဝယ်ယူပါက 100% Official Product Key ရရှိခြင်း',
      'Activated ဖြစ်တဲ့အထိ တာဝန်ယူ လုပ်ဆောင်ပေးခြင်း',
      'Official Key ဖြစ်၍ Microsoft Update များ ပုံမှန်ရရှိခြင်း',
      'Crack အန္တရာယ်နှင့် Virus/Malware များမှ လုံခြုံစိတ်ချရခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-windows-10-home',
    slug: 'windows-10-home-official-lifetime-license',
    name: 'Windows 10 Home Official Lifetime License',
    category: 'Windows',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Key · 1 PC Lifetime · Official Updates · Full Activation Support',
    summary:
      '100% Official Microsoft Windows 10 Home 1 Key 1 PC Lifetime License — stay safe from cracked OS malware risks with regular Microsoft updates and full activation support.',
    myanmarNote:
      '1 Key 1 PC Lifetime License ဖြစ်ပြီး ဝယ်ယူပါက Official Product Key ရရှိကာ Activated ဖြစ်တဲ့အထိ တာဝန်ယူလုပ်ဆောင်ပေးပါသည်။',
    descriptionParagraphs: [
      'ကွန်ပျူတာတစ်လုံးလုံး၏ လုံခြုံရေး၊ မြန်ဆန်တည်ငြိမ်မှုနှင့် နေ့စဉ်အသုံးပြုမှုအားလုံးကို အဓိကထိန်းချုပ်မောင်းနှင်ပေးနေသည်မှာ Operating System ဖြစ်ပါသည်။ Crack Version သို့မဟုတ် Activator များ အသုံးပြုခြင်းသည် System လုံခြုံရေးကို ပျက်စီးစေပြီး Virus, Malware နှင့် Ransomware များ အချိန်မရွေး ဝင်ရောက်ကာ ကိုယ်ရေးကိုယ်တာဖိုင်နှင့် Data များ ဆုံးရှုံးနိုင်သည့် အန္တရာယ်အလွန်များပါသည်။ ထိုအန္တရာယ်များမှ ကင်းဝေးစေရန် ယခုအခါ တရားဝင် Windows 10 Home License Version ကို ဈေးသက်သက်သာသာဖြင့် အလွယ်တကူ ဝယ်ယူအသုံးပြုနိုင်ပြီ ဖြစ်ပါသည်။',
      '1 Key 1 PC Lifetime License (စက် ၁ လုံး တစ်သက်တာ) အမျိုးအစားဖြစ်ပြီး ဝယ်ယူပါက 100% Official Product Key ရရှိမည်ဖြစ်ကာ Activated ဖြစ်တဲ့အထိ ကျွန်တော်တို့ဘက်မှ တာဝန်ယူ လုပ်ဆောင်ပေးပါသည်။ Microsoft Official Key အစစ်ဖြစ်သောကြောင့် Security Update နှင့် Windows 10 Home Update များကို ပုံမှန်ရရှိပြီး ရေရှည်စိတ်ချလက်ချ အသုံးပြုနိုင်မည် ဖြစ်ပါသည်။',
    ],
    inStock: true,
    rating: '4.9',
    soldCount: '1,340+ sold',
    visual: {
      image: IMG_WINDOWS_10_HOME,
      imageFit: 'contain',
      monogram: 'W10',
      tagline: 'Windows 10 Home Official',
      palette: 'sky',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'win10-home-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 30000,
        devices: '1 Device (Windows 10 Home)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '1 Key 1 PC Lifetime License (တစ်သက်တာလိုင်စင်)',
      'ဝယ်ယူပါက 100% Official Product Key ရရှိခြင်း',
      'Activated ဖြစ်တဲ့အထိ တာဝန်ယူ လုပ်ဆောင်ပေးခြင်း',
      'Official Key ဖြစ်၍ Microsoft Update များ ပုံမှန်ရရှိခြင်း',
      'Crack အန္တရာယ်နှင့် Virus/Malware များမှ လုံခြုံစိတ်ချရခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-windows-10-enterprise',
    slug: 'windows-10-enterprise-official-lifetime-license',
    name: 'Windows 10 Enterprise Official Lifetime License',
    category: 'Windows',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Key · 1 PC Lifetime · Official Updates · Full Activation Support',
    summary:
      '100% Official Microsoft Windows 10 Enterprise 1 Key 1 PC Lifetime License — stay safe from cracked OS malware risks with regular Microsoft updates and full activation support.',
    myanmarNote:
      '1 Key 1 PC Lifetime License ဖြစ်ပြီး ဝယ်ယူပါက Official Product Key ရရှိကာ Activated ဖြစ်တဲ့အထိ တာဝန်ယူလုပ်ဆောင်ပေးပါသည်။',
    descriptionParagraphs: [
      'ကွန်ပျူတာတစ်လုံးလုံး၏ လုံခြုံရေး၊ မြန်ဆန်တည်ငြိမ်မှုနှင့် လုပ်ငန်းသုံးစနစ်များအားလုံးကို အဓိကထိန်းချုပ်မောင်းနှင်ပေးနေသည်မှာ Operating System ဖြစ်ပါသည်။ Crack Version သို့မဟုတ် Activator များ အသုံးပြုခြင်းသည် System လုံခြုံရေးကို ပျက်စီးစေပြီး Virus, Malware နှင့် Ransomware များ အချိန်မရွေး ဝင်ရောက်ကာ ကုမ္ပဏီနှင့် ကိုယ်ရေးကိုယ်တာ Data များ ဆုံးရှုံးနိုင်သည့် အန္တရာယ်အလွန်များပါသည်။ ထိုအန္တရာယ်များမှ ကင်းဝေးစေရန် ယခုအခါ တရားဝင် Windows 10 Enterprise License Version ကို ဈေးသက်သက်သာသာဖြင့် အလွယ်တကူ ဝယ်ယူအသုံးပြုနိုင်ပြီ ဖြစ်ပါသည်။',
      '1 Key 1 PC Lifetime License (စက် ၁ လုံး တစ်သက်တာ) အမျိုးအစားဖြစ်ပြီး ဝယ်ယူပါက 100% Official Product Key ရရှိမည်ဖြစ်ကာ Activated ဖြစ်တဲ့အထိ ကျွန်တော်တို့ဘက်မှ တာဝန်ယူ လုပ်ဆောင်ပေးပါသည်။ Microsoft Official Key အစစ်ဖြစ်သောကြောင့် Security Update နှင့် Enterprise Update များကို ပုံမှန်ရရှိပြီး ရေရှည်စိတ်ချလက်ချ အသုံးပြုနိုင်မည် ဖြစ်ပါသည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '890+ sold',
    visual: {
      image: IMG_WINDOWS_10_ENTERPRISE,
      imageFit: 'contain',
      monogram: 'W10',
      tagline: 'Windows 10 Enterprise',
      palette: 'indigo',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'win10-ent-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 50000,
        devices: '1 Device (Windows 10 Enterprise)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '1 Key 1 PC Lifetime License (တစ်သက်တာလိုင်စင်)',
      'ဝယ်ယူပါက 100% Official Product Key ရရှိခြင်း',
      'Activated ဖြစ်တဲ့အထိ တာဝန်ယူ လုပ်ဆောင်ပေးခြင်း',
      'Official Key ဖြစ်၍ Microsoft Update များ ပုံမှန်ရရှိခြင်း',
      'Crack အန္တရာယ်နှင့် Virus/Malware များမှ လုံခြုံစိတ်ချရခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-office-365-random',
    slug: 'office-365-random-name-lifetime-account',
    name: 'Office 365 Random Name Lifetime Account',
    category: 'Office',
    licenseType: 'Lifetime Account',
    shortSpec: '5 Devices · PC, Mac, iPad, Phone · No OneDrive',
    summary:
      'Affordable Official Microsoft Office 365 Lifetime Account with a system-generated random username for up to 5 devices across PC, Mac, iPad, Tablet, and Phone.',
    myanmarNote:
      'Random Name ဖြင့် ရရှိမည့် Lifetime Account ဖြစ်ပြီး OneDrive မပါဝင်ပါ။ ၁ နှစ်အာမခံ ပါဝင်ပါသည်။',
    descriptionParagraphs: [
      'ဈေးနှုန်းအသက်သာဆုံးဖြင့် တရားဝင် Microsoft Office 365 ကို စက်မျိုးစုံတွင် အသုံးပြုလိုသူများအတွက် Office 365 Random Name Lifetime Account သည် အကောင်းဆုံးရွေးချယ်မှု ဖြစ်ပါသည်။ Account နာမည်ကို စနစ်မှ Random ဖြင့် ထုတ်ပေးမည်ဖြစ်သောကြောင့် နာမည်စိတ်ကြိုက်ရွေးချယ်၍ မရသော်လည်း Word, Excel, PowerPoint နှင့် Outlook တို့ကို Windows PC, Mac, iPad, Tablet နှင့် Phone များပေါ်တွင် စက် ၅ လုံးအထိ ချောမွေ့စွာ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
      'တစ်သက်တာ (Lifetime) အသုံးပြုနိုင်သော Account အမျိုးအစားဖြစ်ပြီး OneDrive Cloud Storage မပါဝင်ပါ။ ဝယ်ယူအသုံးပြုသူများ စိတ်ချယုံကြည်မှုအပြည့်ရှိစေရန် ၁ နှစ်အာမခံ (1 Year Warranty) ပါဝင်ပြီး အသုံးပြုရာတွင် လိုအပ်ပါကလည်း Online Support ဖြင့် ကူညီဆောင်ရွက်ပေးပါသည်။',
    ],
    inStock: true,
    rating: '4.9',
    soldCount: '1,420+ sold',
    visual: {
      image: IMG_OFFICE_365,
      imageFit: 'contain',
      monogram: '365',
      tagline: 'Office 365 Random Name',
      palette: 'violet',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'o365-random-lifetime',
        label: '5 Devices · Lifetime Account',
        sublabel: 'Random Name · 1 Year Warranty',
        price: 20000,
        devices: 'Up to 5 Devices (PC, Mac, iPad, Tablet, Phone)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      'Random Name Account (နာမည်ရွေးချယ်၍မရပါ)',
      'PC, Mac, iPad, Tablet, Phone အကုန်သုံးနိုင်ခြင်း',
      'စက် ၅ လုံး (Up to 5 Devices) အထိ အသုံးပြုနိုင်ခြင်း',
      'Lifetime Account (OneDrive မပါဝင်ပါ)',
      '၁ နှစ်အာမခံ (1 Year Warranty) ပါဝင်ခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Random Name Account နှင့် Password ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      '၁ နှစ်အာမခံ (1 Year Warranty) ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-office-365-own-name',
    slug: 'office-365-your-own-name-lifetime-account',
    name: 'Office 365 Your Own Name Lifetime Account',
    category: 'Office',
    licenseType: 'Lifetime Custom Account',
    shortSpec: 'Own Name · 5 Devices · All Platforms · No OneDrive',
    summary:
      'Personalized Official Microsoft Office 365 Lifetime Account created with your own chosen name for up to 5 devices across PC, Mac, iPad, Tablet, and Phone.',
    myanmarNote:
      'မိမိစိတ်ကြိုက်နာမည်ဖြင့် ရရှိမည့် Lifetime Account ဖြစ်ပြီး OneDrive မပါဝင်ပါ။ ၁ နှစ်အာမခံ ပါဝင်ပါသည်။',
    descriptionParagraphs: [
      'မိမိကိုယ်ပိုင်နာမည်ဖြင့် သပ်ရပ်စွာ အသုံးပြုလိုသော ရုံးဝန်ထမ်းများ၊ ကျောင်းသားများနှင့် လုပ်ငန်းရှင်များအတွက် Office 365 Your Own Name Lifetime Account ကို ရွေးချယ်အသုံးပြုသင့်ပါသည်။ Account နာမည်ကို မိမိစိတ်ကြိုက်နာမည်ဖြင့် ဖန်တီးပေးမည်ဖြစ်ပြီး Word, Excel, PowerPoint နှင့် Office 365 Apps များကို Windows PC, Mac, iPad, Tablet နှင့် Phone များတွင် စက် ၅ လုံးအထိ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
      'တစ်သက်တာ (Lifetime) အသုံးပြုနိုင်မည့် Account ဖြစ်ပြီး OneDrive Cloud Storage မပါဝင်ပါ။ တစ်ကြိမ်ဝယ်ယူရုံဖြင့် လစဉ်ကြေးပေးစရာမလိုဘဲ စက်မျိုးစုံတွင် အသုံးပြုနိုင်ကာ ၁ နှစ်အာမခံ (1 Year Warranty) အပြည့်အဝ ပါဝင်ပါသည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '1,650+ sold',
    visual: {
      image: IMG_OFFICE_365,
      imageFit: 'contain',
      monogram: '365',
      tagline: 'Office 365 Own Name',
      palette: 'indigo',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'o365-own-name-lifetime',
        label: '5 Devices · Own Name Lifetime',
        sublabel: 'Custom Name · 1 Year Warranty',
        price: 35000,
        devices: 'Up to 5 Devices (PC, Mac, iPad, Tablet, Phone)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      'မိမိစိတ်ကြိုက်နာမည်ဖြင့် Account ရရှိခြင်း',
      'PC, Mac, iPad, Tablet, Phone အကုန်သုံးနိုင်ခြင်း',
      'စက် ၅ လုံး (Up to 5 Devices) အထိ အသုံးပြုနိုင်ခြင်း',
      'Lifetime Account (OneDrive မပါဝင်ပါ)',
      '၁ နှစ်အာမခံ (1 Year Warranty) ပါဝင်ခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက မိမိပေးထားသော နာမည်ဖြင့် Office 365 Account ဖန်တီးပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      '၁ နှစ်အာမခံ (1 Year Warranty) ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-office-365-own-mail',
    slug: 'office-365-your-own-mail-1-year-license',
    name: 'Office 365 Your Own Mail 1 Year License',
    category: 'Office',
    licenseType: '1 Year Official Invite',
    shortSpec: 'Own Email · 5 Devices · OneDrive 1 TB · Renewable',
    summary:
      'Official Microsoft 365 1-Year License Invite activated directly on your own existing email with OneDrive 1 TB cloud storage across up to 5 devices.',
    myanmarNote:
      'မိမိလက်ရှိသုံးနေသော Email ဖြင့် Official License Invite ရရှိမည်ဖြစ်ပြီး OneDrive 1 TB နှင့် ၁ နှစ်အာမခံ ပါဝင်ပါသည်။',
    descriptionParagraphs: [
      'Account အသစ်ပြောင်းသုံးစရာမလိုဘဲ မိမိလက်ရှိအသုံးပြုနေသော Email ဖြင့် တိုက်ရိုက် Official License Invite ရယူအသုံးပြုနိုင်သည့် Office 365 Your Own Mail 1 Year License ဖြစ်ပါသည်။ Windows PC, Mac, iPad, Tablet နှင့် Phone စသည့် စက် ၅ လုံးအထိ Word, Excel, PowerPoint, Outlook နှင့် နောက်ဆုံးပေါ် Office 365 Features များအားလုံးကို တစ်ပြိုင်နက် အသုံးပြုနိုင်မည်ဖြစ်သည်။',
      'အရေးကြီးဖိုင်များ၊ ဓာတ်ပုံနှင့် စာရွက်စာတမ်းများကို လုံခြုံစွာ သိမ်းဆည်း Sync ပြုလုပ်နိုင်မည့် OneDrive 1 TB Cloud Storage ပါဝင်ပါသည်။ ၁ နှစ်စာ တရားဝင်လိုင်စင်ဖြစ်ပြီး နှစ်ကုန်ပါက မိမိ Email ဖြင့်ပင် လွယ်ကူစွာ သက်တမ်းဆက်လက်တိုးနိုင်ကာ ၁ နှစ်အပြည့်အာမခံ (1 Year Warranty) ပါဝင်ပါသည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '1,890+ sold',
    visual: {
      image: IMG_OFFICE_365,
      imageFit: 'contain',
      monogram: '365',
      tagline: 'Office 365 + 1TB Cloud',
      palette: 'sky',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'o365-own-mail-1y',
        label: '1 Year · Own Email + 1TB OneDrive',
        sublabel: '5 Devices · Renewable · 1 Year Warranty',
        price: 95000,
        devices: 'Up to 5 Devices (PC, Mac, iPad, Tablet, Phone)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      'မိမိလက်ရှိ Email ဖြင့် Official License Invite',
      'PC, Mac, iPad, Tablet, Phone (5 Devices)',
      'OneDrive 1 TB Cloud Storage ပါဝင်ခြင်း',
      '၁ နှစ်စာလိုင်စင် (သက်တမ်းတိုး၍ရနိုင်ခြင်း)',
      '၁ နှစ်အပြည့်အာမခံ (1 Year Warranty) ပါဝင်ခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက မိမိလက်ရှိ Email သို့ Microsoft 365 Official License Invite Link ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      '၁ နှစ်အပြည့်အာမခံ (1 Year Warranty) ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-office-2024',
    slug: 'microsoft-office-2024-professional-plus',
    name: 'Microsoft Office 2024 Professional Plus',
    category: 'Office',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Device · Lifetime · Word, Excel, PowerPoint',
    summary:
      '100% Official Microsoft Office 2024 Professional Plus Lifetime License with Word, Excel, PowerPoint, Outlook, Access, and OneNote.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'သင့်ရုံးလုပ်ငန်း၊ စာစီစာရိုက်နှင့် စာရင်းအင်းလုပ်ငန်းများကို မြန်ဆန်ချောမွေ့စွာ လုပ်ဆောင်နိုင်ရန်အတွက် တရားဝင် Microsoft Office 2024 License ရှိထားရန်မှာ အလွန်ပင် အရေးကြီးပါသည်။ Word, Excel, PowerPoint နှင့် Outlook တို့၏ နောက်ဆုံးပေါ် Features များကို လုံခြုံစိတ်ချစွာ အသုံးပြုနိုင်မည်ဖြစ်ပြီး Crack Software များကြောင့် ဖြစ်ပေါ်တတ်သော Virus, Malware အန္တရာယ်များမှလည်း ကင်းဝေးစေမည်ဖြစ်သည်။',
      'တစ်သက်တာလိုင်စင် (Lifetime License) အမျိုးအစား ဖြစ်ပြီး Microsoft မှ တိုက်ရိုက်အသိအမှတ်ပြုထားသော 100% Official License ဖြစ်သောကြောင့် လစဉ်ကြေးပေးစရာမလိုဘဲ Office 2024 ၏ စွမ်းဆောင်ရည်အပြည့်အဝကို အကန့်အသတ်မရှိ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '1,240+ sold',
    visual: {
      image: IMG_OFFICE_2024,
      imageFit: 'contain',
      monogram: 'O24',
      tagline: 'Office 2024 Pro Plus',
      palette: 'violet',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'office-2024-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 50000,
        devices: '1 Device (Windows 10 / 11)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Microsoft Lifetime Key',
      'Word, Excel, PowerPoint, Outlook ပါဝင်ခြင်း',
      'Windows PC 1 Device အသုံးပြုနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-office-2021',
    slug: 'microsoft-office-2021-professional-plus',
    name: 'Microsoft Office 2021 Professional Plus',
    category: 'Office',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Device · Lifetime · Word, Excel, PowerPoint',
    summary:
      '100% Official Microsoft Office 2021 Professional Plus Lifetime License with Word, Excel, PowerPoint, Outlook, Publisher, and Access.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'သင့်ရုံးလုပ်ငန်း၊ စာစီစာရိုက်နှင့် စာရင်းအင်းလုပ်ငန်းများကို တည်ငြိမ်မြန်ဆန်စွာ လုပ်ဆောင်နိုင်ရန်အတွက် တရားဝင် Microsoft Office 2021 License ရှိထားရန်မှာ အလွန်ပင် အရေးကြီးပါသည်။ Word, Excel, PowerPoint နှင့် Outlook တို့၏ ခေတ်မီ Features များကို လုံခြုံစိတ်ချစွာ အသုံးပြုနိုင်မည်ဖြစ်ပြီး Crack Software များကြောင့် ဖြစ်ပေါ်တတ်သော Virus, Malware အန္တရာယ်များမှလည်း ကင်းဝေးစေမည်ဖြစ်သည်။',
      'တစ်သက်တာလိုင်စင် (Lifetime License) အမျိုးအစား ဖြစ်ပြီး Microsoft မှ တိုက်ရိုက်အသိအမှတ်ပြုထားသော 100% Official License ဖြစ်သောကြောင့် လစဉ်ကြေးပေးစရာမလိုဘဲ Office 2021 ၏ စွမ်းဆောင်ရည်အပြည့်အဝကို အကန့်အသတ်မရှိ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '1,960+ sold',
    visual: {
      image: IMG_OFFICE_2021,
      imageFit: 'contain',
      monogram: 'O21',
      tagline: 'Office 2021 Pro Plus',
      palette: 'sky',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'office-2021-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 30000,
        devices: '1 Device (Windows 10 / 11)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Microsoft Lifetime Key',
      'Word, Excel, PowerPoint, Outlook ပါဝင်ခြင်း',
      'Windows PC 1 Device အသုံးပြုနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-office-2019',
    slug: 'microsoft-office-2019-professional-plus',
    name: 'Microsoft Office 2019 Professional Plus',
    category: 'Office',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Device · Lifetime · Word, Excel, PowerPoint',
    summary:
      '100% Official Microsoft Office 2019 Professional Plus Lifetime License for smooth everyday office productivity on Windows PCs.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'နေ့စဉ်ရုံးလုပ်ငန်းများ၊ ကျောင်းစာတမ်းများနှင့် စာရင်းဇယားများကို တည်ငြိမ်မြန်ဆန်စွာ လုပ်ဆောင်နိုင်ရန်အတွက် တရားဝင် Microsoft Office 2019 License ကို ရွေးချယ်အသုံးပြုသင့်ပါသည်။ Word, Excel, PowerPoint, Outlook နှင့် Publisher တို့ကို Error ကင်းရှင်းစွာ အသုံးပြုနိုင်ပြီး Virus နှင့် Security အန္တရာယ်များမှလည်း ကာကွယ်ပေးနိုင်မည်ဖြစ်သည်။',
      'တစ်သက်တာလိုင်စင် (Lifetime License) အမျိုးအစား ဖြစ်ပြီး Microsoft မှ တိုက်ရိုက်အသိအမှတ်ပြုထားသော 100% Official License ဖြစ်သောကြောင့် နှစ်စဉ်ကြေးထပ်ပေးစရာမလိုဘဲ စိတ်ချယုံကြည်စွာ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '1,680+ sold',
    visual: {
      image: IMG_OFFICE_2019,
      imageFit: 'contain',
      monogram: 'O19',
      tagline: 'Office 2019 Pro Plus',
      palette: 'indigo',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'office-2019-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 25000,
        devices: '1 Device (Windows 10 / 11)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Microsoft Lifetime Key',
      'Word, Excel, PowerPoint, Outlook ပါဝင်ခြင်း',
      'Windows PC 1 Device အသုံးပြုနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-office-2016',
    slug: 'microsoft-office-2016-professional-plus',
    name: 'Microsoft Office 2016 Professional Plus',
    category: 'Office',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Device · Lifetime · Word, Excel, PowerPoint',
    summary:
      '100% Official Microsoft Office 2016 Professional Plus Lifetime License offering lightweight speed and dependable stability.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'ကွန်ပျူတာ Specification အလယ်အလတ်များတွင်ပါ ပေါ့ပါးသွက်လက်စွာ အလုပ်လုပ်နိုင်ပြီး တည်ငြိမ်မှုအားကောင်းသော Microsoft Office 2016 Official License ဖြစ်ပါသည်။ Word, Excel, PowerPoint နှင့် Outlook တို့ကို လိုင်စင်အစစ်ဖြင့် အသုံးပြုခြင်းကြောင့် File များ ပျက်စီးခြင်းနှင့် Malware အန္တရာယ်များမှ ကင်းဝေးစေမည်ဖြစ်သည်။',
      'တစ်သက်တာလိုင်စင် (Lifetime License) အမျိုးအစား ဖြစ်ပြီး Microsoft မှ တိုက်ရိုက်အသိအမှတ်ပြုထားသော 100% Official License ဖြစ်သောကြောင့် Activation သက်တမ်းကုန်ဆုံးမည်ကို စိတ်ပူစရာမလိုဘဲ အပြည့်အဝ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '4.9',
    soldCount: '1,150+ sold',
    visual: {
      image: IMG_OFFICE_2016,
      imageFit: 'contain',
      monogram: 'O16',
      tagline: 'Office 2016 Pro Plus',
      palette: 'cobalt',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'office-2016-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 20000,
        devices: '1 Device (Windows PC)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Microsoft Lifetime Key',
      'Word, Excel, PowerPoint, Outlook ပါဝင်ခြင်း',
      'Windows PC 1 Device အသုံးပြုနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-office-2013',
    slug: 'microsoft-office-2013-professional-plus',
    name: 'Microsoft Office 2013 Professional Plus',
    category: 'Office',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Device · Lifetime · Classic Fast Suite',
    summary:
      '100% Official Microsoft Office 2013 Professional Plus Lifetime License tailored for classic lightweight Windows setups.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'ရိုးရှင်းရှင်းလင်းသော Interface နှင့် ပေါ့ပါးမြန်ဆန်မှုကို နှစ်သက်သူများအတွက် တရားဝင် Microsoft Office 2013 Professional Plus License ဖြစ်ပါသည်။ စာစီစာရိုက်၊ Excel စာရင်းဇယားနှင့် Presentation လုပ်ငန်းများကို နှေးကွေးခြင်းမရှိဘဲ ချောမွေ့လုံခြုံစွာ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
      'တစ်သက်တာလိုင်စင် (Lifetime License) အမျိုးအစား ဖြစ်ပြီး Microsoft မှ တိုက်ရိုက်အသိအမှတ်ပြုထားသော 100% Official License ဖြစ်သောကြောင့် တစ်ကြိမ်ဝယ်ယူရုံဖြင့် စက်တစ်လုံးတွင် တစ်သက်တာ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '4.9',
    soldCount: '740+ sold',
    visual: {
      image: IMG_OFFICE_2013,
      imageFit: 'contain',
      monogram: 'O13',
      tagline: 'Office 2013 Pro Plus',
      palette: 'sky',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'office-2013-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 20000,
        devices: '1 Device (Windows PC)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Microsoft Lifetime Key',
      'Word, Excel, PowerPoint, Outlook ပါဝင်ခြင်း',
      'Windows PC 1 Device အသုံးပြုနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-office-2010',
    slug: 'microsoft-office-2010-professional-plus',
    name: 'Microsoft Office 2010 Professional Plus',
    category: 'Office',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Device · Lifetime · Lightweight Classic',
    summary:
      '100% Official Microsoft Office 2010 Professional Plus Lifetime License ideal for legacy systems and ultra-lightweight office work.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'Classic Office Layout ဖြင့် အသားကျပြီး Low-Spec PC များတွင်ပါ အလွန်မြန်ဆန်ပေါ့ပါးစွာ အသုံးပြုလိုသူများအတွက် တရားဝင် Microsoft Office 2010 Professional Plus License ဖြစ်ပါသည်။ Word, Excel, PowerPoint နှင့် Access တို့ကို တည်ငြိမ်စွာ အသုံးပြုနိုင်ပြီး Crack အသုံးပြုခြင်းကြောင့် ဖြစ်တတ်သော ပြဿနာများမှ ကင်းဝေးစေမည်ဖြစ်သည်။',
      'တစ်သက်တာလိုင်စင် (Lifetime License) အမျိုးအစား ဖြစ်ပြီး Microsoft မှ တိုက်ရိုက်အသိအမှတ်ပြုထားသော 100% Official License ဖြစ်သောကြောင့် လုပ်ငန်းသုံးဖိုင်များကို လုံခြုံစိတ်ချစွာဖြင့် ရေရှည်အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '4.9',
    soldCount: '620+ sold',
    visual: {
      image: IMG_OFFICE_2010,
      imageFit: 'contain',
      monogram: 'O10',
      tagline: 'Office 2010 Pro Plus',
      palette: 'lavender',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'office-2010-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 20000,
        devices: '1 Device (Windows PC)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Microsoft Lifetime Key',
      'Word, Excel, PowerPoint, Outlook ပါဝင်ခြင်း',
      'Windows PC 1 Device အသုံးပြုနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-visio-2024',
    slug: 'microsoft-visio-2024-professional',
    name: 'Microsoft Visio 2024 Professional',
    category: 'Microsoft',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Device · Lifetime · Diagrams & Flowcharts',
    summary:
      '100% Official Microsoft Visio 2024 Professional Lifetime License for modern flowcharts, IT network topologies, org charts, and engineering diagrams.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'လုပ်ငန်းသုံး Flowchart များ၊ Network Diagram များ၊ System Architecture နှင့် Engineering ပုံကြမ်းများကို ပရော်ဖက်ရှင်နယ်ကျကျ ဖန်တီးနိုင်ရန်အတွက် တရားဝင် Microsoft Visio 2024 Professional License သည် အကောင်းဆုံးရွေးချယ်မှု ဖြစ်ပါသည်။ နောက်ဆုံးပေါ် Shapes, Templates နှင့် Stencils များ အစုံအလင်ပါဝင်ပြီး လုံခြုံစိတ်ချစွာ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
      'တစ်သက်တာလိုင်စင် (Lifetime License) အမျိုးအစား ဖြစ်ပြီး Microsoft မှ တိုက်ရိုက်အသိအမှတ်ပြုထားသော 100% Official License ဖြစ်သောကြောင့် လစဉ်ကြေးထပ်ပေးစရာမလိုဘဲ Visio 2024 ၏ Features အားလုံးကို အပြည့်အဝ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '640+ sold',
    visual: {
      image: IMG_VISIO_2024,
      imageFit: 'contain',
      monogram: 'V24',
      tagline: 'Visio 2024 Professional',
      palette: 'cobalt',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'visio-2024-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 50000,
        devices: '1 Device (Windows 10 / 11)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Microsoft Lifetime Key',
      'Flowcharts, Network & Engineering Diagrams',
      'Windows PC 1 Device အသုံးပြုနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-visio-2021',
    slug: 'microsoft-visio-2021-professional',
    name: 'Microsoft Visio 2021 Professional',
    category: 'Microsoft',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Device · Lifetime · Diagrams & Flowcharts',
    summary:
      '100% Official Microsoft Visio 2021 Professional Lifetime License with updated Azure, AWS, and workflow diagram templates.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'IT Engineer များ၊ Project Manager များနှင့် စီးပွားရေးလုပ်ငန်းများအတွက် လိုအပ်သော Flowchart, Org Chart, Azure/AWS Cloud Diagram နှင့် Floor Plan များကို လွယ်ကူတိကျစွာ ရေးဆွဲနိုင်မည့် တရားဝင် Microsoft Visio 2021 Professional License ဖြစ်ပါသည်။ Crack Software များ၏ Virus အန္တရာယ်မှ ကင်းဝေးစေပြီး တည်ငြိမ်စွာ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
      'တစ်သက်တာလိုင်စင် (Lifetime License) အမျိုးအစား ဖြစ်ပြီး Microsoft မှ တိုက်ရိုက်အသိအမှတ်ပြုထားသော 100% Official License ဖြစ်သောကြောင့် တစ်ကြိမ်ဝယ်ယူရုံဖြင့် စက်တစ်လုံးတွင် ရေရှည်စိတ်ချစွာ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '890+ sold',
    visual: {
      image: IMG_VISIO_2021,
      imageFit: 'contain',
      monogram: 'V21',
      tagline: 'Visio 2021 Professional',
      palette: 'sky',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'visio-2021-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 30000,
        devices: '1 Device (Windows 10 / 11)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Microsoft Lifetime Key',
      'Flowcharts, Network & Engineering Diagrams',
      'Windows PC 1 Device အသုံးပြုနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-visio-2019',
    slug: 'microsoft-visio-2019-professional',
    name: 'Microsoft Visio 2019 Professional',
    category: 'Microsoft',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Device · Lifetime · Diagrams & CAD Support',
    summary:
      '100% Official Microsoft Visio 2019 Professional Lifetime License with AutoCAD DWG support and rich business diagram templates.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'စီးပွားရေးလုပ်ငန်းသုံး Diagram များ၊ Process Map များနှင့် AutoCAD ဖိုင်များကို ချောမွေ့စွာ တွဲဖက်အသုံးပြုနိုင်သော တရားဝင် Microsoft Visio 2019 Professional License ဖြစ်ပါသည်။ အသင့်သုံး Template များစွာ ပါဝင်သောကြောင့် အချိန်ကုန်သက်သာပြီး တိကျသေသပ်သော ပုံကြမ်းများကို လွယ်ကူစွာ ဖန်တီးနိုင်မည်ဖြစ်သည်။',
      'တစ်သက်တာလိုင်စင် (Lifetime License) အမျိုးအစား ဖြစ်ပြီး Microsoft မှ တိုက်ရိုက်အသိအမှတ်ပြုထားသော 100% Official License ဖြစ်သောကြောင့် သက်တမ်းတိုးစရာမလိုဘဲ အကန့်အသတ်မရှိ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '4.9',
    soldCount: '710+ sold',
    visual: {
      image: IMG_VISIO_2019,
      imageFit: 'contain',
      monogram: 'V19',
      tagline: 'Visio 2019 Professional',
      palette: 'indigo',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'visio-2019-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 25000,
        devices: '1 Device (Windows 10 / 11)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Microsoft Lifetime Key',
      'Flowcharts, Network & Engineering Diagrams',
      'Windows PC 1 Device အသုံးပြုနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-visio-2016',
    slug: 'microsoft-visio-2016-professional',
    name: 'Microsoft Visio 2016 Professional',
    category: 'Microsoft',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Device · Lifetime · Lightweight Diagramming',
    summary:
      '100% Official Microsoft Visio 2016 Professional Lifetime License built for fast, reliable diagramming on standard Windows PCs.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'ကွန်ပျူတာ Specification အသင့်အတင့်များတွင်ပါ ပေါ့ပါးမြန်ဆန်စွာ အသုံးပြုနိုင်ပြီး တည်ငြိမ်မှုအားကောင်းသော တရားဝင် Microsoft Visio 2016 Professional License ဖြစ်ပါသည်။ Flowchart, Org Chart, Network Layout နှင့် Data-linked Diagram များကို Error ကင်းရှင်းစွာ ဖန်တီးနိုင်မည်ဖြစ်သည်။',
      'တစ်သက်တာလိုင်စင် (Lifetime License) အမျိုးအစား ဖြစ်ပြီး Microsoft မှ တိုက်ရိုက်အသိအမှတ်ပြုထားသော 100% Official License ဖြစ်သောကြောင့် လုပ်ငန်းသုံးဖိုင်များ လုံခြုံစိတ်ချစွာဖြင့် ရေရှည်အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '4.9',
    soldCount: '520+ sold',
    visual: {
      image: IMG_VISIO_2016,
      imageFit: 'contain',
      monogram: 'V16',
      tagline: 'Visio 2016 Professional',
      palette: 'cyan',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'visio-2016-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 20000,
        devices: '1 Device (Windows PC)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Microsoft Lifetime Key',
      'Flowcharts, Network & Engineering Diagrams',
      'Windows PC 1 Device အသုံးပြုနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-project-2024',
    slug: 'microsoft-project-2024-professional',
    name: 'Microsoft Project 2024 Professional',
    category: 'Microsoft',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Device · Lifetime · Gantt Charts & Scheduling',
    summary:
      '100% Official Microsoft Project 2024 Professional Lifetime License for enterprise scheduling, Gantt charts, resource planning, and budget tracking.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'စီမံကိန်းလုပ်ငန်းများ၊ Timeline များ၊ Gantt Chart နှင့် Resource ခွဲဝေမှုများကို စနစ်တကျ စီမံခန့်ခွဲနိုင်ရန်အတွက် တရားဝင် Microsoft Project 2024 Professional License သည် မရှိမဖြစ် လိုအပ်ပါသည်။ ဘတ်ဂျက်တွက်ချက်မှု၊ အချိန်ဇယားထိန်းချုပ်မှုနှင့် Progress Report များကို တိကျမြန်ဆန်စွာ လုပ်ဆောင်နိုင်ပြီး Crack Software များ၏ Virus အန္တရာယ်မှလည်း ကင်းဝေးစေမည်ဖြစ်သည်။',
      'တစ်သက်တာလိုင်စင် (Lifetime License) အမျိုးအစား ဖြစ်ပြီး Microsoft မှ တိုက်ရိုက်အသိအမှတ်ပြုထားသော 100% Official License ဖြစ်သောကြောင့် လစဉ်ကြေးပေးစရာမလိုဘဲ Project 2024 ၏ စွမ်းဆောင်ရည်အားလုံးကို အပြည့်အဝ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '580+ sold',
    visual: {
      image: IMG_PROJECT_2024,
      imageFit: 'contain',
      monogram: 'P24',
      tagline: 'Project 2024 Professional',
      palette: 'cyan',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'project-2024-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 50000,
        devices: '1 Device (Windows 10 / 11)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Microsoft Lifetime Key',
      'Gantt Charts, Timelines & Resource Tracking',
      'Windows PC 1 Device အသုံးပြုနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-project-2021',
    slug: 'microsoft-project-2021-professional',
    name: 'Microsoft Project 2021 Professional',
    category: 'Microsoft',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Device · Lifetime · Project Planning Suite',
    summary:
      '100% Official Microsoft Project 2021 Professional Lifetime License with automated scheduling, pre-built templates, and timesheet tracking.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'ဆောက်လုပ်ရေး၊ အင်ဂျင်နီယာနှင့် စီးပွားရေးစီမံကိန်းများကို အချိန်မှီပြီးစီးအောင် စီမံခန့်ခွဲနိုင်ရန် တရားဝင် Microsoft Project 2021 Professional License ကို ရွေးချယ်အသုံးပြုသင့်ပါသည်။ အသင့်သုံး Project Template များ၊ Automated Scheduling နှင့် What-if Scenario များ ပါဝင်ပြီး လုပ်ငန်းဖိုင်များကို လုံခြုံစွာ သိမ်းဆည်းနိုင်မည်ဖြစ်သည်။',
      'တစ်သက်တာလိုင်စင် (Lifetime License) အမျိုးအစား ဖြစ်ပြီး Microsoft မှ တိုက်ရိုက်အသိအမှတ်ပြုထားသော 100% Official License ဖြစ်သောကြောင့် တစ်ကြိမ်ဝယ်ယူရုံဖြင့် စက်တစ်လုံးတွင် ရေရှည်စိတ်ချစွာ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '830+ sold',
    visual: {
      image: IMG_PROJECT_2021,
      imageFit: 'contain',
      monogram: 'P21',
      tagline: 'Project 2021 Professional',
      palette: 'sky',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'project-2021-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 30000,
        devices: '1 Device (Windows 10 / 11)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Microsoft Lifetime Key',
      'Gantt Charts, Timelines & Resource Tracking',
      'Windows PC 1 Device အသုံးပြုနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-project-2019',
    slug: 'microsoft-project-2019-professional',
    name: 'Microsoft Project 2019 Professional',
    category: 'Microsoft',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Device · Lifetime · Task & Cost Management',
    summary:
      '100% Official Microsoft Project 2019 Professional Lifetime License with clear timeline bars, task linking, and built-in reporting.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'Project Timeline များ၊ Task Linking နှင့် Cost Management များကို လွယ်ကူရှင်းလင်းစွာ စီမံနိုင်သော တရားဝင် Microsoft Project 2019 Professional License ဖြစ်ပါသည်။ Burndown Report နှင့် Resource Overview များကို အလိုအလျောက် ထုတ်ယူနိုင်ပြီး Error ကင်းရှင်းစွာ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
      'တစ်သက်တာလိုင်စင် (Lifetime License) အမျိုးအစား ဖြစ်ပြီး Microsoft မှ တိုက်ရိုက်အသိအမှတ်ပြုထားသော 100% Official License ဖြစ်သောကြောင့် သက်တမ်းတိုးစရာမလိုဘဲ အကန့်အသတ်မရှိ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '4.9',
    soldCount: '670+ sold',
    visual: {
      image: IMG_PROJECT_2019,
      imageFit: 'contain',
      monogram: 'P19',
      tagline: 'Project 2019 Professional',
      palette: 'indigo',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'project-2019-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 25000,
        devices: '1 Device (Windows 10 / 11)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Microsoft Lifetime Key',
      'Gantt Charts, Timelines & Resource Tracking',
      'Windows PC 1 Device အသုံးပြုနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-project-2016',
    slug: 'microsoft-project-2016-professional',
    name: 'Microsoft Project 2016 Professional',
    category: 'Microsoft',
    licenseType: 'Lifetime Product Key',
    shortSpec: '1 Device · Lifetime · Lightweight Scheduling',
    summary:
      '100% Official Microsoft Project 2016 Professional Lifetime License engineered for fast, reliable scheduling on standard Windows PCs.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'ကွန်ပျူတာ Specification အသင့်အတင့်များတွင်ပါ ပေါ့ပါးမြန်ဆန်စွာ အသုံးပြုနိုင်ပြီး တည်ငြိမ်မှုအားကောင်းသော တရားဝင် Microsoft Project 2016 Professional License ဖြစ်ပါသည်။ Multiple Timelines, Resource Engagements နှင့် Gantt Chart များကို စနစ်တကျ ရေးဆွဲစီမံနိုင်မည်ဖြစ်သည်။',
      'တစ်သက်တာလိုင်စင် (Lifetime License) အမျိုးအစား ဖြစ်ပြီး Microsoft မှ တိုက်ရိုက်အသိအမှတ်ပြုထားသော 100% Official License ဖြစ်သောကြောင့် လုပ်ငန်းသုံး Project ဖိုင်များကို လုံခြုံစိတ်ချစွာဖြင့် ရေရှည်အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '4.9',
    soldCount: '490+ sold',
    visual: {
      image: IMG_PROJECT_2016,
      imageFit: 'contain',
      monogram: 'P16',
      tagline: 'Project 2016 Professional',
      palette: 'cobalt',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'project-2016-lifetime',
        label: '1 Device · Lifetime Key',
        sublabel: '100% Official Microsoft License',
        price: 20000,
        devices: '1 Device (Windows PC)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Microsoft Lifetime Key',
      'Gantt Charts, Timelines & Resource Tracking',
      'Windows PC 1 Device အသုံးပြုနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-power-bi-pro',
    slug: 'microsoft-power-bi-pro-private-account-own-name-1-year',
    name: 'Microsoft Power BI Pro Private Account Own Name 1 Year License',
    category: 'Microsoft',
    licenseType: 'Private Account · 1 Year',
    shortSpec: 'Own Name Private Account · 1 Device · 1 Year Renewable',
    summary:
      '100% Official Microsoft Power BI Pro Private Account created with your own name for 1 Device (1 Year, Renewable) with Email & Password delivery and full warranty.',
    myanmarNote:
      'ဝယ်ယူပါက မိမိနာမည်ဖြင့် Private အကောင့်သစ် (Email + Password) ပေးပို့ပေးမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'စီးပွားရေးလုပ်ငန်းများ၏ Data Analysis, Interactive Dashboard နှင့် Business Intelligence Report များကို အဆင့်မြင့်စွာ ဖန်တီးမျှဝေနိုင်ရန် Microsoft Power BI Pro Official License သည် မရှိမဖြစ်လိုအပ်ပါသည်။ ဝယ်ယူပါက မိမိစိတ်ကြိုက်နာမည်ဖြင့် ဖွင့်လှစ်ပေးသော Private အကောင့်သစ် (Email နှင့် Password) ကို တိုက်ရိုက်ရရှိမည်ဖြစ်ပြီး Data များကို သီးသန့်လုံခြုံစွာ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
      'စက် ၁ လုံး (1 Device) တွင် တစ်နှစ်စာ (1 Year) အပြည့်အဝ အသုံးပြုနိုင်ပြီး သက်တမ်းကုန်ဆုံးပါကလည်း အလွယ်တကူ သက်တမ်းတိုး (Renewable) အသုံးပြုနိုင်ပါသည်။ ၁ နှစ်အတွင်း စိတ်ချလက်ချ အသုံးပြုနိုင်ရန် အာမခံအပြည့်အဝ (Full 1-Year Warranty) ပါဝင်ပြီး KS Tech မှ Online Support ကူညီပေးပါသည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '460+ sold',
    visual: {
      image: IMG_POWER_BI_PRO,
      imageFit: 'contain',
      monogram: 'PBI',
      tagline: 'Power BI Pro',
      palette: 'sky',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'power-bi-pro-1y',
        label: '1 Year · Own Name Private Account',
        sublabel: '1 Device · Renewable · Full Warranty',
        price: 40000,
        devices: '1 Device',
        delivery: 'Email or Viber (Account Email & Password)',
      },
    ],
    highlights: [
      'မိမိလိုချင်သော နာမည်ဖြင့် Private အကောင့်သစ်ရရှိခြင်း',
      'အကောင့် Email နှင့် Password တိုက်ရိုက်ပေးပို့ပေးခြင်း',
      '၁ နှစ်စာ (1 Year) ဖြစ်ပြီး သက်တမ်းတိုးအသုံးပြုနိုင်ခြင်း',
      'စက် ၁ လုံးစာ (1 Device) အတွက် အသုံးပြုနိုင်ခြင်း',
      '၁ နှစ်အာမခံအပြည့် (Full Warranty) ပါဝင်ခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက မိမိလိုချင်သော နာမည်ဖြင့် Power BI Pro Private Account (Email နှင့် Password) ကို Email သို့မဟုတ် Viber မှ ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      '၁ နှစ်သက်တမ်းအပြည့် (Full 1-Year Warranty) အာမခံပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-autodesk-suite',
    slug: 'autodesk-all-apps-official-license',
    name: 'Autodesk All Apps Official License',
    category: 'Autodesk',
    licenseType: 'Official Account Plan',
    shortSpec: 'AutoCAD, Revit, Maya, Navisworks · Own Email',
    summary:
      'Complete Official Autodesk All Apps access including AutoCAD, Revit, Maya, Navisworks, Civil 3D, and 3ds Max activated directly on your own Autodesk account.',
    myanmarNote:
      'ဝယ်ယူပါက မိမိကိုယ်ပိုင် Autodesk Email ဖြင့် တိုက်ရိုက် Official Activate လုပ်ပေးမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'အင်ဂျင်နီယာများ၊ ဗိသုကာပညာရှင်များနှင့် 3D Designer များအတွက် AutoCAD, Revit, Maya, Navisworks, Civil 3D နှင့် 3ds Max တို့အပါအဝင် Autodesk Software များအားလုံးကို တစ်နေရာတည်းတွင် တရားဝင် အသုံးပြုနိုင်မည့် Official License ဖြစ်ပါသည်။ Crack Software များကြောင့် ဖြစ်တတ်သော File ပျက်စီးခြင်းနှင့် Virus အန္တရာယ်များမှ ကင်းဝေးစေမည်ဖြစ်သည်။',
      'မိမိကိုယ်ပိုင် Autodesk Email ဖြင့် တိုက်ရိုက် Official Activate ပြုလုပ်ပေးမည် ဖြစ်သောကြောင့် Autodesk Website မှ တိုက်ရိုက် Download ဆွဲပြီး Windows နှင့် macOS စက်များတွင် စိတ်ချယုံကြည်စွာ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '940+ sold',
    visual: {
      image: IMG_AUTODESK_SUITE,
      imageFit: 'contain',
      monogram: 'AD',
      tagline: 'Autodesk All Apps',
      palette: 'cobalt',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'autodesk-suite-1y',
        label: '1 Year · All Apps Official',
        sublabel: 'Own Autodesk Email',
        price: 100000,
        devices: 'Windows & macOS (Official Account)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Autodesk Account License',
      'AutoCAD, Revit, Maya, Navisworks အစုံပါဝင်ခြင်း',
      'မိမိကိုယ်ပိုင် Email ဖြင့် Activate လုပ်ပေးခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက မိမိ Autodesk Email သို့ Official License ချက်ချင်း Activate လုပ်ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Full-Term Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-autocad',
    slug: 'autodesk-autocad-official-license',
    name: 'Autodesk AutoCAD Official License',
    category: 'Autodesk',
    licenseType: 'Official Account Plan',
    shortSpec: '2D & 3D CAD · Win & macOS · Own Email',
    summary:
      '100% Official Autodesk AutoCAD license for precision 2D drafting, 3D modeling, architectural blueprints, and engineering layouts.',
    myanmarNote:
      'ဝယ်ယူပါက မိမိကိုယ်ပိုင် Autodesk Email ဖြင့် တိုက်ရိုက် Official Activate လုပ်ပေးမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      '2D Drafting နှင့် 3D CAD Design ပုံကြမ်းများကို တိကျသေသပ်မြန်ဆန်စွာ ရေးဆွဲနိုင်ရန်အတွက် တရားဝင် Autodesk AutoCAD License သည် အင်ဂျင်နီယာနှင့် ဗိသုကာလုပ်ငန်းများအတွက် မရှိမဖြစ် လိုအပ်ပါသည်။ DWG ဖိုင်များကို Error ကင်းရှင်းစွာ ဖွင့်လှစ်သိမ်းဆည်းနိုင်ပြီး နောက်ဆုံးပေါ် Update များကိုပါ ရရှိနိုင်မည်ဖြစ်သည်။',
      'မိမိကိုယ်ပိုင် Autodesk Email ဖြင့် တိုက်ရိုက် Official Activate ပြုလုပ်ပေးမည် ဖြစ်သောကြောင့် Windows နှင့် macOS စက်များတွင် လုံခြုံစိတ်ချစွာဖြင့် စွမ်းဆောင်ရည်အပြည့်အဝ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '1,320+ sold',
    visual: {
      image: IMG_AUTOCAD,
      imageFit: 'contain',
      monogram: 'AC',
      tagline: 'Autodesk AutoCAD',
      palette: 'sky',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'autocad-1y',
        label: '1 Year · Official License',
        sublabel: 'Own Autodesk Email',
        price: 50000,
        devices: 'Windows & macOS',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Autodesk AutoCAD License',
      '2D Drafting & 3D CAD Modeling အပြည့်အဝ',
      'Windows နှင့် macOS နှစ်မျိုးလုံး အသုံးပြုနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက မိမိ Autodesk Email သို့ Official License ချက်ချင်း Activate လုပ်ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Full-Term Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-revit',
    slug: 'autodesk-revit-official-license',
    name: 'Autodesk Revit Official License',
    category: 'Autodesk',
    licenseType: 'Official Account Plan',
    shortSpec: 'BIM Modeling · Architecture & MEP · Win',
    summary:
      '100% Official Autodesk Revit BIM software license for architectural design, structural engineering, and MEP building coordination.',
    myanmarNote:
      'ဝယ်ယူပါက မိမိကိုယ်ပိုင် Autodesk Email ဖြင့် တိုက်ရိုက် Official Activate လုပ်ပေးမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'အဆောက်အဦဒီဇိုင်း၊ Structural Engineering နှင့် MEP စနစ်များကို 3D BIM (Building Information Modeling) နည်းပညာဖြင့် တိကျစွာ ဖန်တီးနိုင်ရန် တရားဝင် Autodesk Revit License ကို ရွေးချယ်အသုံးပြုသင့်ပါသည်။ Floor Plan, Section, Elevation နှင့် 3D Render များကို အလိုအလျောက် ချိတ်ဆက်ထုတ်ယူနိုင်မည်ဖြစ်သည်။',
      'မိမိကိုယ်ပိုင် Autodesk Email ဖြင့် တိုက်ရိုက် Official Activate ပြုလုပ်ပေးမည် ဖြစ်သောကြောင့် ကြီးမားသော BIM Project ဖိုင်များကို Virus နှင့် Crash အန္တရာယ်ကင်းစွာ စိတ်ချလက်ချ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '760+ sold',
    visual: {
      image: IMG_REVIT,
      imageFit: 'contain',
      monogram: 'RV',
      tagline: 'Autodesk Revit BIM',
      palette: 'indigo',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'revit-1y',
        label: '1 Year · Official License',
        sublabel: 'Own Autodesk Email',
        price: 50000,
        devices: 'Windows 64-bit',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Autodesk Revit License',
      'Architecture, Structure & MEP BIM Tools',
      'မိမိကိုယ်ပိုင် Email ဖြင့် Activate လုပ်ပေးခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက မိမိ Autodesk Email သို့ Official License ချက်ချင်း Activate လုပ်ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Full-Term Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-maya',
    slug: 'autodesk-maya-official-license',
    name: 'Autodesk Maya Official License',
    category: 'Autodesk',
    licenseType: 'Official Account Plan',
    shortSpec: '3D Animation · Modeling · Arnold Render',
    summary:
      '100% Official Autodesk Maya license for 3D character animation, rigging, visual effects, game assets, and Arnold photorealistic rendering.',
    myanmarNote:
      'ဝယ်ယူပါက မိမိကိုယ်ပိုင် Autodesk Email ဖြင့် တိုက်ရိုက် Official Activate လုပ်ပေးမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      '3D Modeling, Character Animation, Rigging နှင့် ရုပ်ရှင်အဆင့် Visual Effects (VFX) များ ဖန်တီးနိုင်ရန်အတွက် တရားဝင် Autodesk Maya License သည် 3D Artist နှင့် Game Studio များ၏ ထိပ်တန်းရွေးချယ်မှု ဖြစ်ပါသည်။ Arnold Renderer နှင့် Bifrost Simulation တို့ကို တည်ငြိမ်မြန်ဆန်စွာ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
      'မိမိကိုယ်ပိုင် Autodesk Email ဖြင့် တိုက်ရိုက် Official Activate ပြုလုပ်ပေးမည် ဖြစ်သောကြောင့် Windows နှင့် macOS စက်များတွင် နောက်ဆုံးပေါ် Maya Version များကို အပြည့်အဝ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '4.9',
    soldCount: '540+ sold',
    visual: {
      image: IMG_MAYA,
      imageFit: 'contain',
      monogram: 'MY',
      tagline: 'Autodesk Maya 3D',
      palette: 'cyan',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'maya-1y',
        label: '1 Year · Official License',
        sublabel: 'Own Autodesk Email',
        price: 50000,
        devices: 'Windows & macOS',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Autodesk Maya License',
      '3D Modeling, Rigging & Arnold Rendering',
      'Windows နှင့် macOS နှစ်မျိုးလုံး အသုံးပြုနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက မိမိ Autodesk Email သို့ Official License ချက်ချင်း Activate လုပ်ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Full-Term Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-navisworks',
    slug: 'autodesk-navisworks-manage-official',
    name: 'Autodesk Navisworks Manage Official',
    category: 'Autodesk',
    licenseType: 'Official Account Plan',
    shortSpec: 'BIM Coordination · Clash Detection · 4D',
    summary:
      '100% Official Autodesk Navisworks Manage license for construction coordination, 3D model review, clash detection, and 4D project simulation.',
    myanmarNote:
      'ဝယ်ယူပါက မိမိကိုယ်ပိုင် Autodesk Email ဖြင့် တိုက်ရိုက် Official Activate လုပ်ပေးမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'ဆောက်လုပ်ရေးစီမံကိန်းကြီးများတွင် 3D Model များ ပေါင်းစပ်စစ်ဆေးခြင်း (Model Aggregation)၊ Clash Detection ရှာဖွေခြင်းနှင့် 4D Construction Simulation ပြုလုပ်ခြင်းတို့အတွက် တရားဝင် Autodesk Navisworks Manage License သည် အလွန်အသုံးဝင်ပါသည်။ Architectural, Structural နှင့် MEP ဖိုင်များကို တိကျစွာ ညှိနှိုင်းစစ်ဆေးနိုင်မည်ဖြစ်သည်။',
      'မိမိကိုယ်ပိုင် Autodesk Email ဖြင့် တိုက်ရိုက် Official Activate ပြုလုပ်ပေးမည် ဖြစ်သောကြောင့် လုပ်ငန်းသုံး BIM ဖိုင်ကြီးများကို Error ကင်းရှင်းစွာနှင့် လုံခြုံစိတ်ချစွာ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '4.9',
    soldCount: '420+ sold',
    visual: {
      image: IMG_NAVISWORKS,
      imageFit: 'contain',
      monogram: 'NW',
      tagline: 'Navisworks Manage',
      palette: 'violet',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'navisworks-1y',
        label: '1 Year · Official License',
        sublabel: 'Own Autodesk Email',
        price: 50000,
        devices: 'Windows 64-bit',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Autodesk Navisworks License',
      'Clash Detection & 4D BIM Simulation',
      'မိမိကိုယ်ပိုင် Email ဖြင့် Activate လုပ်ပေးခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
      'Online Remote Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက မိမိ Autodesk Email သို့ Official License ချက်ချင်း Activate လုပ်ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Full-Term Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-canva-edu-pro',
    slug: 'canva-edu-pro-team-invite-lifetime',
    name: 'Canva Edu Pro Team Invite Lifetime',
    category: 'Design',
    licenseType: 'Lifetime Team Invite',
    shortSpec: 'Own Email · Background Remover · All Devices',
    summary:
      'Official Canva Edu Pro Team Invite activated directly on your own Canva email with Lifetime access to Pro templates, 1-click Background Remover, and Magic Studio tools.',
    myanmarNote:
      'ဝယ်ယူပါက မိမိကိုယ်ပိုင် Canva Email သို့ Official Team Invite Link ပေးပို့ပေးမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'Social Media Post များ၊ Poster များ၊ Presentation နှင့် Business Marketing Design များကို လွယ်ကူလှပစွာ ဖန်တီးနိုင်ရန်အတွက် Canva Edu Pro Team Invite Lifetime သည် အကောင်းဆုံးရွေးချယ်မှု ဖြစ်ပါသည်။ Premium Template များ၊ 1-Click Background Remover, Magic Resize နှင့် မြန်မာ Font များ ကိုယ်တိုင် Upload တင်ကာ စိတ်ကြိုက်ဒီဇိုင်းဆွဲနိုင်မည်ဖြစ်သည်။',
      'မိမိကိုယ်ပိုင် Canva Email ဖြင့် တိုက်ရိုက် Official Team Invite ပေးပို့ပေးမည်ဖြစ်ပြီး သင်ဖန်တီးထားသော Design များအားလုံး Private ဖြစ်သောကြောင့် ဖုန်း၊ Tablet နှင့် ကွန်ပျူတာများတွင် လစဉ်ကြေးပေးစရာမလိုဘဲ ရေရှည်စိတ်ချစွာ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '1,920+ sold',
    visual: {
      image: IMG_CANVA_EDU_PRO,
      imageFit: 'contain',
      monogram: 'Cv',
      tagline: 'Canva Edu Pro',
      palette: 'sky',
      iconKey: 'palette',
    },
    variants: [
      {
        id: 'canva-edu-lifetime',
        label: 'Lifetime · Own Email Invite',
        sublabel: 'Official Canva Edu Pro Team',
        price: 30000,
        devices: 'Web, iOS, Android & Desktop',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      'မိမိကိုယ်ပိုင် Canva Email ဖြင့် Official Invite',
      'Pro Templates & 1-Click Background Remover',
      'Design များအားလုံး 100% Private လုံခြုံခြင်း',
      'ဖုန်း၊ iPad နှင့် PC အားလုံးတွင် အသုံးပြုနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက မိမိ Canva Email သို့ Official Team Invite Link ချက်ချင်းပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'Lifetime Team Invite Support Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-capcut-pro-1m',
    slug: 'capcut-pro-private-account-1-month',
    name: 'CapCut Pro Private Account 1 Month',
    category: 'Editing',
    licenseType: 'Private Account · 1 Month',
    shortSpec: 'PC, Mac & Mobile · AI Captions · 4K Export',
    summary:
      '100% Private CapCut Pro 1-Month account with all Pro effects, AI Auto-Captions, Voice Isolation, and watermark-free 4K 60fps exports across Desktop and Mobile.',
    myanmarNote:
      'ဝယ်ယူပါက တစ်ဦးတည်းသီးသန့် Private Account အဖြစ် ချက်ချင်းပေးပို့ပေးမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'TikTok, Facebook Reels နှင့် YouTube ဗီဒီယိုများကို ပရော်ဖက်ရှင်နယ်အဆင့် မြန်မြန်ဆန်ဆန် တည်းဖြတ်နိုင်ရန်အတွက် CapCut Pro Private Account 1 Month သည် အကောင်းဆုံးရွေးချယ်မှု ဖြစ်ပါသည်။ Pro Effects, Transitions, AI Auto-Captions, Voice Isolation နှင့် 4K 60fps Watermark မပါ Export များကို အကန့်အသတ်မရှိ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
      'Shared Account မဟုတ်ဘဲ တစ်ဦးတည်းသီးသန့် အသုံးပြုရမည့် Private Account ဖြစ်သောကြောင့် သင့် Project ဖိုင်များနှင့် Draft များ လုံခြုံမှုအပြည့်ရှိပြီး PC, Mac နှင့် ဖုန်းများတွင် စိတ်ချလက်ချ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '1,480+ sold',
    visual: {
      image: IMG_CAPCUT_PRO,
      imageFit: 'contain',
      monogram: 'CP',
      tagline: 'CapCut Pro Private',
      palette: 'cobalt',
      iconKey: 'video',
    },
    variants: [
      {
        id: 'capcut-pro-private-1m',
        label: '1 Month · Private Account',
        sublabel: 'PC, Mac & Mobile Ready',
        price: 25000,
        devices: 'PC, Mac, iOS & Android',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Private Account (Shared မဟုတ်ပါ)',
      'Pro Effects, Transitions & AI Captions အစုံ',
      'Watermark မပါ 4K 60fps Export ပြုလုပ်နိုင်ခြင်း',
      'PC, Mac နှင့် ဖုန်းအားလုံးတွင် အသုံးပြုနိုင်ခြင်း',
      '1 Month Full Warranty နှင့် Online Support',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Private CapCut Pro Account ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      '1-Month Full Private Account Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-adobe-acrobat-2019',
    slug: 'adobe-acrobat-pro-dc-2019-lifetime-license',
    name: 'Adobe Acrobat Pro DC 2019 Lifetime License',
    category: 'Adobe',
    licenseType: '1 PC · Lifetime Key',
    shortSpec: 'Windows Only · 1 PC Lifetime · Key + Download Link',
    summary:
      'Adobe Acrobat Pro DC 2019 Lifetime License exclusively for Windows PC (1 PC) with Product Key and direct Download Link included.',
    myanmarNote:
      'Windows PC သီးသန့် 1 PC Lifetime License ဖြစ်ပြီး Product Key နှင့် Download Link ပေးပို့ပေးမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'ရုံးသုံး PDF ဖိုင်များကို တည်းဖြတ်ပြင်ဆင်ခြင်း (Edit)၊ Word/Excel/PowerPoint သို့ ပြောင်းလဲခြင်း (Convert)၊ ဖိုင်ပေါင်းစပ်ခြင်း (Merge)၊ လက်မှတ်ထိုးခြင်း (Sign) နှင့် Password ကာကွယ်ခြင်းများကို အဆင်ပြေချောမွေ့စွာ လုပ်ဆောင်နိုင်မည့် Adobe Acrobat Pro DC 2019 Lifetime License ဖြစ်ပါသည်။ ဤလိုင်စင်သည် Windows ကွန်ပျူတာအတွက် သီးသန့်ဖြစ်ပြီး Mac, Tablet နှင့် Phone များတွင် အသုံးပြု၍မရပါ။',
      'Windows PC ၁ လုံး (1 PC) အတွက် လစဉ်ကြေးပေးစရာမလိုဘဲ တစ်သက်တာ (Lifetime) အသုံးပြုနိုင်သော လိုင်စင်အမျိုးအစား ဖြစ်ပါသည်။ ဝယ်ယူပြီးပါက Product Key နှင့်အတူ Software Download Link ကိုပါ တစ်ပါတည်း ပေးပို့ပေးမည်ဖြစ်သောကြောင့် လွယ်ကူမြန်ဆန်စွာ Install ပြုလုပ်အသုံးပြုနိုင်မည်ဖြစ်သည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '910+ sold',
    visual: {
      image: IMG_ADOBE_ACROBAT_2019,
      imageFit: 'contain',
      monogram: 'PDF',
      tagline: 'Acrobat Pro DC 2019',
      palette: 'indigo',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'acrobat-2019-win-lifetime',
        label: '1 PC · Lifetime License',
        sublabel: 'Windows Only · Key + Download Link',
        price: 30000,
        devices: '1 PC (Windows Only)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      'Windows PC သီးသန့် (Mac, Tablet, Phone မရပါ)',
      '1 PC Lifetime License (တစ်သက်တာအသုံးပြုနိုင်ခြင်း)',
      'Product Key နှင့် Download Link ပါဝင်ခြင်း',
      'PDF Edit, Convert, Merge, Sign အပြည့်အဝ',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Product Key နှင့် Download Link ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      '1 PC Lifetime Activation Support ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-gmail-storage-100gb',
    slug: 'gmail-storage-upgrade-your-current-mail',
    name: 'Gmail Storage Upgrade Your Current Mail',
    category: 'Google',
    licenseType: '100 GB · Official Upgrade',
    shortSpec: '100 GB Storage · No Password Needed · 1M / 1Y',
    summary:
      'Upgrade your full Gmail storage to 100 GB directly on your current email address — no password required, 100% private, with 1 Month and 1 Year plans.',
    myanmarNote:
      'Password ပေးစရာမလိုဘဲ မိမိလက်ရှိ Gmail လိပ်စာပေးရုံဖြင့် Storage 100 GB တိုးပေးမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'လက်ရှိအသုံးပြုနေသော Gmail Account ၏ Storage ပြည့်သွား၍ Mail အဝင်အထွက် ရပ်တန့်နေသူများအတွက် Account အသစ်ပြောင်းစရာမလိုဘဲ မိမိလက်ရှိ Gmail ထဲတွင်ပင် Storage 100 GB အထိ တိုက်ရိုက်တိုးမြှင့်ပေးမည့် Gmail Storage Upgrade ဝန်ဆောင်မှု ဖြစ်ပါသည်။ တိုးမြှင့်ထားသော 100 GB Storage ကို Gmail, Google Drive နှင့် Google Photos အားလုံးတွင် စိတ်ချစွာ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
      'သင့် Account လုံခြုံရေးနှင့် Privacy အတွက် Password ပေးစရာ လုံးဝမလိုအပ်ဘဲ မိမိ Gmail လိပ်စာပေးရုံဖြင့် လုံခြုံစိတ်ချစွာ တိုးပေးနိုင်ပါသည်။ မိမိအသုံးပြုလိုသည့်အချိန်ကာလအလိုက် 1 Month Plan (27,000 Ks) သို့မဟုတ် 1 Year Plan (145,000 Ks) တို့ကို စိတ်ကြိုက်ရွေးချယ်ဝယ်ယူနိုင်ပါသည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '1,260+ sold',
    visual: {
      image: IMG_GMAIL_STORAGE,
      imageFit: 'contain',
      monogram: 'GM',
      tagline: 'Gmail 100 GB Storage',
      palette: 'sky',
      iconKey: 'cloud',
    },
    variants: [
      {
        id: 'gmail-100gb-1m',
        label: '1 Month Plan',
        sublabel: '100 GB · No Password Needed',
        price: 27000,
        devices: 'Gmail, Google Drive & Photos (100 GB)',
        delivery: 'Email or Viber',
      },
      {
        id: 'gmail-100gb-1y',
        label: '1 Year Plan',
        sublabel: '100 GB · Best Annual Value',
        price: 145000,
        devices: 'Gmail, Google Drive & Photos (100 GB)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      'လက်ရှိသုံးနေသော Gmail Storage ကို 100 GB တိုးပေးခြင်း',
      'Password ပေးစရာမလိုဘဲ Gmail ပေးရုံဖြင့် ရနိုင်ခြင်း',
      '100% Privacy လုံခြုံပြီး Data များ မပျောက်ပျက်ခြင်း',
      'Gmail, Google Drive နှင့် Google Photos အားလုံးသုံးနိုင်ခြင်း',
      '1 Month နှင့် 1 Year Plan စိတ်ကြိုက်ရွေးချယ်နိုင်ခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက မိမိ Gmail လိပ်စာပေးရုံဖြင့် 100 GB Storage Invite ချက်ချင်းပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      'ရွေးချယ်ဝယ်ယူထားသော Plan ကာလအပြည့် အာမခံပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-windows-server-2016',
    slug: 'windows-server-2016-official-lifetime-license',
    name: 'Windows Server 2016 Official Lifetime License',
    category: 'Windows Server',
    licenseType: '1 PC · Lifetime Key',
    shortSpec: '1 PC Lifetime · No Core Limit · Standard / Datacenter',
    summary:
      '100% Official Microsoft Windows Server 2016 Lifetime Product Key for 1 PC with No Core Limit — choose Standard or Datacenter edition.',
    myanmarNote:
      'ဝယ်ယူပါက 1 PC Lifetime (No Core Limit) Official Product Key ရရှိမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'ကုမ္ပဏီနှင့် အဖွဲ့အစည်းများ၏ Server စနစ်များ၊ Active Directory, File Sharing, Database နှင့် Virtualization (Hyper-V) လုပ်ငန်းများကို တည်ငြိမ်လုံခြုံစွာ လည်ပတ်နိုင်ရန်အတွက် တရားဝင် Windows Server 2016 Official Lifetime License ရှိထားရန် အလွန်အရေးကြီးပါသည်။ Microsoft Official License အစစ်အမှန်ကို အသုံးပြုခြင်းဖြင့် Security Update များ ပုံမှန်ရရှိပြီး System Crash နှင့် Malware အန္တရာယ်များမှ ကင်းဝေးစေမည်ဖြစ်သည်။',
      'Server စက် ၁ လုံး (1 PC) အတွက် တစ်သက်တာ (Lifetime) အသုံးပြုနိုင်ပြီး CPU Core ကန့်သတ်ချက်မရှိ (No Core Limit) သည့် Official Product Key ဖြစ်ပါသည်။ လုပ်ငန်းလိုအပ်ချက်အလိုက် Windows Server 2016 Standard (35,000 Ks) သို့မဟုတ် Unlimited Virtualization အတွက် Windows Server 2016 Datacenter (40,000 Ks) ကို စိတ်ကြိုက်ရွေးချယ်ဝယ်ယူနိုင်ပါသည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '540+ sold',
    visual: {
      image: IMG_WINDOWS_SERVER_2016,
      imageFit: 'contain',
      monogram: 'S16',
      tagline: 'Windows Server 2016',
      palette: 'cobalt',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'win-server-2016-standard',
        label: 'Windows Server 2016 Standard',
        sublabel: '1 PC Lifetime · No Core Limit',
        price: 35000,
        devices: '1 Server PC (No Core Limit)',
        delivery: 'Email or Viber',
      },
      {
        id: 'win-server-2016-datacenter',
        label: 'Windows Server 2016 Datacenter',
        sublabel: '1 PC Lifetime · No Core Limit',
        price: 40000,
        devices: '1 Server PC (No Core Limit)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Microsoft Lifetime Product Key',
      '1 PC Lifetime (Server စက် ၁ လုံး တစ်သက်တာ)',
      'No Core Limit (CPU Core ကန့်သတ်ချက်မရှိ)',
      'Standard နှင့် Datacenter ရွေးချယ်ဝယ်ယူနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      '1 PC Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-windows-server-2019',
    slug: 'windows-server-2019-official-lifetime-license',
    name: 'Windows Server 2019 Official Lifetime License',
    category: 'Windows Server',
    licenseType: '1 PC · Lifetime Key',
    shortSpec: '1 PC Lifetime · No Core Limit · Standard / Datacenter',
    summary:
      '100% Official Microsoft Windows Server 2019 Lifetime Product Key for 1 PC with No Core Limit — choose Standard or Datacenter edition.',
    myanmarNote:
      'ဝယ်ယူပါက 1 PC Lifetime (No Core Limit) Official Product Key ရရှိမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'ခေတ်မီကုမ္ပဏီနှင့် စီးပွားရေးလုပ်ငန်းကြီးများ၏ Server စနစ်များ၊ Hybrid Cloud ချိတ်ဆက်မှု၊ Active Directory, Storage Migration နှင့် Hyper-V Virtualization လုပ်ငန်းများကို ပိုမိုမြန်ဆန်လုံခြုံစွာ စီမံခန့်ခွဲနိုင်ရန်အတွက် Windows Server 2019 Official Lifetime License သည် အကောင်းဆုံးရွေးချယ်မှုဖြစ်ပါသည်။ Microsoft Official License အစစ်အမှန်ကို အသုံးပြုခြင်းဖြင့် Advanced Security Protection နှင့် Official Update များကို ပုံမှန်ရရှိပြီး Server စနစ်တည်ငြိမ်မှုကို အပြည့်အဝအာမခံနိုင်မည်ဖြစ်သည်။',
      'Server စက် ၁ လုံး (1 PC) အတွက် တစ်သက်တာ (Lifetime) အသုံးပြုနိုင်ပြီး CPU Core ကန့်သတ်ချက်မရှိ (No Core Limit) သည့် တရားဝင် Official Product Key ရရှိမည်ဖြစ်ပါသည်။ မိမိလုပ်ငန်းအရွယ်အစားနှင့် လိုအပ်ချက်အလိုက် Windows Server 2019 Standard (40,000 Ks) သို့မဟုတ် Unlimited Virtualization နှင့် Enterprise Infrastructure အတွက် Windows Server 2019 Datacenter (45,000 Ks) ကို စိတ်ကြိုက်ရွေးချယ်ဝယ်ယူနိုင်ပါသည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '610+ sold',
    visual: {
      image: IMG_WINDOWS_SERVER_2019,
      imageFit: 'contain',
      monogram: 'S19',
      tagline: 'Windows Server 2019',
      palette: 'cobalt',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'win-server-2019-standard',
        label: 'Windows Server 2019 Standard',
        sublabel: '1 PC Lifetime · No Core Limit',
        price: 40000,
        devices: '1 Server PC (No Core Limit)',
        delivery: 'Email or Viber',
      },
      {
        id: 'win-server-2019-datacenter',
        label: 'Windows Server 2019 Datacenter',
        sublabel: '1 PC Lifetime · No Core Limit',
        price: 45000,
        devices: '1 Server PC (No Core Limit)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Microsoft Lifetime Product Key',
      '1 PC Lifetime (Server စက် ၁ လုံး တစ်သက်တာ)',
      'No Core Limit (CPU Core ကန့်သတ်ချက်မရှိ)',
      'Standard နှင့် Datacenter ရွေးချယ်ဝယ်ယူနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      '1 PC Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-windows-server-2022',
    slug: 'windows-server-2022-official-lifetime-license',
    name: 'Windows Server 2022 Official Lifetime License',
    category: 'Windows Server',
    licenseType: '1 PC · Lifetime Key',
    shortSpec: '1 PC Lifetime · No Core Limit · Standard / Datacenter',
    summary:
      '100% Official Microsoft Windows Server 2022 Lifetime Product Key for 1 PC with No Core Limit — choose Standard or Datacenter edition.',
    myanmarNote:
      'ဝယ်ယူပါက 1 PC Lifetime (No Core Limit) Official Product Key ရရှိမည် ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'လုပ်ငန်းကြီးများနှင့် Enterprise IT Infrastructure များအတွက် အမြင့်မားဆုံးလုံခြုံရေးစနစ် (Secured-Core Server)၊ TLS 1.3 Encryption၊ Azure Hybrid Integration နှင့် Active Directory / Hyper-V Virtualization စွမ်းဆောင်ရည်များကို တည်ငြိမ်မြန်ဆန်စွာ လည်ပတ်နိုင်ရန် Windows Server 2022 Official Lifetime License ကို အသုံးပြုသင့်ပါသည်။ Microsoft Official License အစစ်အမှန်ဖြစ်သောကြောင့် Security Update များ ပုံမှန်ရရှိပြီး ရေရှည်စိတ်ချလုံခြုံစွာ အသုံးပြုနိုင်မည်ဖြစ်သည်။',
      'Server စက် ၁ လုံး (1 PC) အတွက် တစ်သက်တာ (Lifetime) အသုံးပြုနိုင်ပြီး CPU Core ကန့်သတ်ချက်မရှိ (No Core Limit) သည့် တရားဝင် Official Product Key ရရှိမည်ဖြစ်ပါသည်။ မိမိလုပ်ငန်းလိုအပ်ချက်အလိုက် Windows Server 2022 Standard (45,000 Ks) သို့မဟုတ် Unlimited Virtualization နှင့် High-Density Cloud Environment များအတွက် Windows Server 2022 Datacenter (50,000 Ks) ကို စိတ်ကြိုက်ရွေးချယ်ဝယ်ယူနိုင်ပါသည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '720+ sold',
    visual: {
      image: IMG_WINDOWS_SERVER_2022,
      imageFit: 'contain',
      monogram: 'S22',
      tagline: 'Windows Server 2022',
      palette: 'cobalt',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'win-server-2022-standard',
        label: 'Windows Server 2022 Standard',
        sublabel: '1 PC Lifetime · No Core Limit',
        price: 45000,
        devices: '1 Server PC (No Core Limit)',
        delivery: 'Email or Viber',
      },
      {
        id: 'win-server-2022-datacenter',
        label: 'Windows Server 2022 Datacenter',
        sublabel: '1 PC Lifetime · No Core Limit',
        price: 50000,
        devices: '1 Server PC (No Core Limit)',
        delivery: 'Email or Viber',
      },
    ],
    highlights: [
      '100% Official Microsoft Lifetime Product Key',
      '1 PC Lifetime (Server စက် ၁ လုံး တစ်သက်တာ)',
      'No Core Limit (CPU Core ကန့်သတ်ချက်မရှိ)',
      'Standard နှင့် Datacenter ရွေးချယ်ဝယ်ယူနိုင်ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Email သို့မဟုတ် Viber မှတစ်ဆင့် Official Product Key ပေးပို့ပေးပါမည်။',
    ],
    warrantyTerms: [
      '1 PC Lifetime Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-mcafee-internet-security',
    slug: 'mcafee-internet-security-1-year-official-license',
    name: 'McAfee Internet Security 1 Year Official License',
    category: 'AntiVirus',
    licenseType: 'Official Key · 1 Year',
    shortSpec: '1 Year Renewable · Bind to Your Gmail · 1 to 10 Devices',
    summary:
      '100% Official McAfee Internet Security 1-Year Product Key bound to your own Gmail account — real-time protection against ransomware, malware, and data loss.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည်ဖြစ်ပြီး မိမိ Gmail ဖြင့် Bind ကာ ၁ နှစ်စာ (သက်တမ်းတိုးနိုင်) အသုံးပြုနိုင်ပါသည်။',
    descriptionParagraphs: [
      'ယနေ့ခေတ်တွင် အင်တာနက်အသုံးပြုခြင်း၊ ဖိုင်များ Download ဆွဲခြင်းနှင့် USB Drive များ ချိတ်ဆက်ခြင်းမှတစ်ဆင့် Virus, Malware, Trojan နှင့် Ransomware များ ကွန်ပျူတာအတွင်း အလွယ်တကူ ဝင်ရောက်နိုင်ပါသည်။ အထူးသဖြင့် Ransomware နှင့် Virus များကြောင့် မိမိ၏ အရေးကြီးသော လုပ်ငန်းသုံး File များ၊ ဓာတ်ပုံများနှင့် Data များ တစ်ခဏအတွင်း ပျက်စီးဆုံးရှုံးသွားနိုင်သောကြောင့် File နှင့် Data များ ဆုံးရှုံးမှာ စိုးရိမ်သူတိုင်း Official Antivirus တစ်ခုကို ကွန်ပျူတာတွင် မဖြစ်မနေ ထည့်သွင်းအသုံးပြုသင့်ပါသည်။',
      'McAfee Internet Security Official License သည် Real-Time Virus Scanning, Firewall, Web Protection နှင့် Identity Security တို့ဖြင့် သင့်စက်နှင့် Data များကို ၂၄ နာရီလုံး လုံခြုံစွာ ကာကွယ်ပေးမည်ဖြစ်ပါသည်။ ဝယ်ယူပါက Official Product Key ရရှိမည်ဖြစ်ပြီး မိမိ၏ Gmail Account နှင့် တိုက်ရိုက် Bind ပြီး ၁ နှစ်စာ အသုံးပြုနိုင်ကာ သက်တမ်းကုန်ပါကလည်း အလွယ်တကူ သက်တမ်းတိုး (Renewable) အသုံးပြုနိုင်ပါသည်။',
    ],
    planSelectorStyle: 'dropdown',
    inStock: true,
    rating: '5.0',
    soldCount: '580+ sold',
    visual: {
      image: IMG_MCAFEE_IS,
      imageFit: 'contain',
      monogram: 'MC',
      tagline: 'McAfee Security',
      palette: 'cobalt',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'mcafee-is-1-device',
        label: '1 Device',
        sublabel: '1 Year Official Key · Bind to Your Gmail · Renewable',
        price: 55000,
        devices: '1 Device',
        delivery: 'Email or Viber (Official Product Key)',
      },
      {
        id: 'mcafee-is-3-devices',
        label: '3 Devices',
        sublabel: '1 Year Official Key · Bind to Your Gmail · Renewable',
        price: 70000,
        devices: '3 Devices',
        delivery: 'Email or Viber (Official Product Key)',
      },
      {
        id: 'mcafee-is-5-devices',
        label: '5 Devices',
        sublabel: '1 Year Official Key · Bind to Your Gmail · Renewable',
        price: 85000,
        devices: '5 Devices',
        delivery: 'Email or Viber (Official Product Key)',
      },
      {
        id: 'mcafee-is-10-devices',
        label: '10 Devices',
        sublabel: '1 Year Official Key · Bind to Your Gmail · Renewable',
        price: 120000,
        devices: '10 Devices',
        delivery: 'Email or Viber (Official Product Key)',
      },
    ],
    highlights: [
      '100% Official McAfee Product Key ရရှိခြင်း',
      'မိမိ Gmail Account ဖြင့် တိုက်ရိုက် Bind ပြီး သုံးနိုင်ခြင်း',
      '၁ နှစ်စာ (1 Year) ဖြစ်ပြီး သက်တမ်းတိုးအသုံးပြုနိုင်ခြင်း',
      'Ransomware, Malware နှင့် Virus များမှ File/Data ကာကွယ်ပေးခြင်း',
      '1, 3, 5, 10 Devices စိတ်ကြိုက်ရွေးချယ်ဝယ်ယူနိုင်ခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Official Product Key ပေးပို့ပေးမည်ဖြစ်ပြီး McAfee Official Website တွင် မိမိ Gmail ဖြင့် Bind ကာ ချက်ချင်းအသုံးပြုနိုင်ပါသည်။',
    ],
    warrantyTerms: [
      '၁ နှစ်သက်တမ်းအပြည့် Official License Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-mcafee-plus-premium',
    slug: 'mcafee-plus-premium-1-device-1-year-plus-3-years-extra',
    name: 'McAfee+ Premium 1 Device 1 Year [ +3 Years Extra ]',
    category: 'AntiVirus',
    licenseType: 'Family Invite · 1+3 Years',
    shortSpec: '1 Device · 1 Year + 3 Years Extra (Exp 2030) · Higher Than Total Protection',
    summary:
      'McAfee+ Premium Family Plan Invite for 1 Device — 1 Year + 3 Years Extra (Expires 2030). Higher tier than Internet Security & Total Protection, install via Gmail with no key or sign-in needed.',
    myanmarNote:
      'ဝယ်ယူပါက Gmail ပေးရုံဖြင့် McAfee မှပို့ပေးသော Link မှ Download & Install လိုက်ရုံသာ (Key ထည့်ရန်/Sign In ဝင်ရန် မလိုပါ)။',
    descriptionParagraphs: [
      'ယနေ့ခေတ်တွင် Virus, Malware, Trojan နှင့် Ransomware တိုက်ခိုက်မှုများကြောင့် ကွန်ပျူတာအတွင်းရှိ အရေးကြီးသော လုပ်ငန်းသုံး File များ၊ ဓာတ်ပုံများနှင့် ကိုယ်ရေးကိုယ်တာ Data များ အချိန်မရွေး ပျက်စီးဆုံးရှုံးသွားနိုင်ပါသည်။ File နှင့် Data များ ဆုံးရှုံးမှာ စိုးရိမ်သူတိုင်းအတွက် Official Antivirus တစ်ခုသည် မဖြစ်မနေ ဝယ်ယူအသုံးပြုသင့်သော လုံခြုံရေးအကာအကွယ်ဖြစ်ပြီး McAfee+ Premium သည် ရိုးရိုး Internet Security နှင့် Total Protection တို့ထက် Version နှင့် လုံခြုံရေးအဆင့် ပိုမိုမြင့်မားသော အဆင့်မြင့် Edition ဖြစ်ပါသည်။',
      'ဝယ်ယူရန်အတွက် မိမိ၏ Gmail လိပ်စာပေးရုံသာ လိုအပ်ပြီး McAfee မှ တိုက်ရိုက်ပို့ပေးလာသော Link ကို Download & Install လုပ်လိုက်ရုံဖြင့် ချက်ချင်းအသုံးပြုနိုင်မည်ဖြစ်ကာ Product Key ထည့်ရန်နှင့် Sign In ဝင်ရန် လုံးဝမလိုအပ်ပါ။ Official Family Plan ဖြစ်ပြီး စက် ၁ လုံး (1 Device) အတွက် လိုင်စင် ၁ နှစ်စာတွင် ၃ နှစ် အပို (+3 Years Extra) ပါဝင်ကာ 2030 မှ Expired ဖြစ်မည်ဖြစ်သောကြောင့် ဈေးနှုန်းနှင့် ယှဉ်လျှင် အလွန်တန်သော အကောင်းဆုံးရွေးချယ်မှုဖြစ်ပါသည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '690+ sold',
    visual: {
      image: IMG_MCAFEE_PLUS_PREMIUM,
      imageFit: 'contain',
      monogram: 'M+',
      tagline: 'McAfee+ Premium',
      palette: 'violet',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'mcafee-plus-premium-1d',
        label: '1 Device · 1 Year (+3 Years Extra)',
        sublabel: 'Family Plan Invite · Valid Until 2030 · No Key/Sign-In Needed',
        price: 65000,
        devices: '1 Device',
        delivery: 'Official McAfee Invite to Your Gmail',
      },
    ],
    highlights: [
      'Internet Security နှင့် Total Protection ထက် Version ပိုမြင့်သော +Premium',
      '၁ နှစ်စာ + ၃ နှစ် အပိုပါဝင်ပြီး 2030 မှ Expired ဖြစ်၍ အလွန်တန်ခြင်း',
      'Gmail ပေးရုံဖြင့် Download & Install လိုက်ရုံ (Key/Sign In မလို)',
      'Ransomware, Malware နှင့် Virus များမှ File/Data အပြည့်အဝကာကွယ်ပေးခြင်း',
      'Official McAfee Family Plan (1 Device) စိတ်ချစွာသုံးနိုင်ခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက မိမိ Gmail သို့ McAfee မှ တိုက်ရိုက်ပို့ပေးသော Link ကို Download & Install လိုက်ရုံဖြင့် Key ထည့်စရာမလို၊ Sign In ဝင်စရာမလိုဘဲ ချက်ချင်းအသုံးပြုနိုင်ပါသည်။',
    ],
    warrantyTerms: [
      'Official McAfee+ Premium Family Plan Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-kaspersky-standard',
    slug: 'kaspersky-standard-1-year-1-device-official-license',
    name: 'Kaspersky Standard 1 Year 1 Device Official License',
    category: 'AntiVirus',
    licenseType: 'Official Key · 1 Year',
    shortSpec: '1 Year · 1 Device · Official Product Key · Real-Time Protection',
    summary:
      '100% Official Kaspersky Standard 1-Year Product Key for 1 Device — real-time protection against viruses, malware, ransomware, and phishing to safeguard your files and data.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည်ဖြစ်ပြီး စထည့်ချိန်တွင် Region ပေါ်မူတည်၍ VPN လိုကောင်းလိုနိုင်ကာ Activate ဖြစ်ပြီးပါက မလိုတော့ပါ။',
    descriptionParagraphs: [
      'နေ့စဉ် အင်တာနက်အသုံးပြုခြင်း၊ ဖိုင်များ Download ဆွဲခြင်းနှင့် USB Drive များ ချိတ်ဆက်အသုံးပြုခြင်းတို့မှတစ်ဆင့် Virus, Malware, Trojan နှင့် Ransomware များ ကွန်ပျူတာအတွင်း အလွယ်တကူ ဝင်ရောက်တိုက်ခိုက်နိုင်ပါသည်။ Ransomware နှင့် Virus များကြောင့် မိမိ၏ အရေးကြီးသော လုပ်ငန်းသုံး File များ၊ ဓာတ်ပုံများနှင့် ကိုယ်ရေးကိုယ်တာ Data များ တစ်ခဏအတွင်း ပျက်စီးဆုံးရှုံးသွားနိုင်သောကြောင့် File နှင့် Data များ ဆုံးရှုံးမှာ ကြောက်သူတိုင်း ယုံကြည်စိတ်ချရသော Official Antivirus တစ်ခုကို ကွန်ပျူတာတွင် မဖြစ်မနေ ဝယ်ယူအသုံးပြုသင့်ပါသည်။',
      'Kaspersky Standard သည် ကမ္ဘာ့ထိပ်တန်း Real-Time Anti-Virus, Anti-Malware, Anti-Phishing, Firewall နှင့် Safe Money စနစ်များဖြင့် သင့်စက်နှင့် Data များကို စွမ်းဆောင်ရည်မကျစေဘဲ အပြည့်အဝ ကာကွယ်ပေးပါသည်။ ဝယ်ယူပါက 1 Year 1 Device အတွက် Official Product Key ရရှိမည်ဖြစ်ပြီး Region ပေါ်မူတည်၍ စတင်ထည့်သွင်း Activate လုပ်ချိန်တွင် VPN လိုကောင်းလိုနိုင်သော်လည်း Activated ဖြစ်ပြီးပါက VPN မလိုအပ်တော့ဘဲ ပုံမှန်အတိုင်း စိတ်ချလက်ချ အသုံးပြုနိုင်မည်ဖြစ်ပါသည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '640+ sold',
    visual: {
      image: IMG_KASPERSKY_STANDARD,
      imageFit: 'contain',
      monogram: 'KS',
      tagline: 'Kaspersky Standard',
      palette: 'cyan',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'kaspersky-standard-1y-1d',
        label: '1 Year · 1 Device Official Key',
        sublabel: '100% Official Product Key · Real-Time Protection',
        price: 85000,
        devices: '1 Device',
        delivery: 'Email or Viber (Official Product Key)',
      },
    ],
    highlights: [
      '100% Official Kaspersky Standard Product Key ရရှိခြင်း',
      '1 Year (၁ နှစ်စာ) နှင့် 1 Device (စက် ၁ လုံးစာ) အသုံးပြုနိုင်ခြင်း',
      'Ransomware, Malware နှင့် Virus များမှ File/Data ကာကွယ်ပေးခြင်း',
      'စထည့်ချိန် Region အလိုက် VPN လိုနိုင်ပြီး Activate ဖြစ်ပြီးလျှင် မလိုတော့ခြင်း',
      'Email သို့မဟုတ် Viber မှ ချက်ချင်းပို့ပေးပြီး Support ကူညီပေးခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Official Product Key ပေးပို့ပေးပါမည်။ Region ပေါ်မူတည်၍ စတင် Activate လုပ်ချိန်တွင် VPN ဖွင့်ပြီး ထည့်သွင်းနိုင်ကာ Activated ဖြစ်ပြီးပါက VPN မလိုတော့ပါ။',
    ],
    warrantyTerms: [
      '၁ နှစ်သက်တမ်းအပြည့် Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-kaspersky-plus',
    slug: 'kaspersky-plus-1-year-1-device-official-license',
    name: 'Kaspersky Plus 1 Year 1 Device Official License',
    category: 'AntiVirus',
    licenseType: 'Official Key · 1 Year',
    shortSpec: '1 Year · 1 Device · Official Key · Antivirus + Privacy & VPN',
    summary:
      '100% Official Kaspersky Plus 1-Year Product Key for 1 Device — next-level ransomware/malware defense, Data Leak Checker, Password Manager, and unlimited VPN to keep your files and data safe.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည်ဖြစ်ပြီး စထည့်ချိန်တွင် Region ပေါ်မူတည်၍ VPN လိုကောင်းလိုနိုင်ကာ Activate ဖြစ်ပြီးပါက မလိုတော့ပါ။',
    descriptionParagraphs: [
      'ယနေ့ခေတ်တွင် အင်တာနက်အသုံးပြုခြင်း၊ ဖိုင်များ Download ဆွဲခြင်းနှင့် USB Drive များ ချိတ်ဆက်အသုံးပြုခြင်းတို့မှတစ်ဆင့် Virus, Malware, Spyware နှင့် Ransomware များ ကွန်ပျူတာအတွင်း အချိန်မရွေး ဝင်ရောက်တိုက်ခိုက်နိုင်ပါသည်။ အထူးသဖြင့် Ransomware နှင့် Virus များကြောင့် မိမိ၏ အရေးကြီးသော လုပ်ငန်းသုံး File များ၊ ဓာတ်ပုံများနှင့် ကိုယ်ရေးကိုယ်တာ Data များ တစ်ခဏအတွင်း ပျက်စီးဆုံးရှုံးသွားနိုင်သောကြောင့် File နှင့် Data များ ဆုံးရှုံးမှာ ကြောက်သူတိုင်း အဆင့်မြင့် Official Antivirus တစ်ခုကို မဖြစ်မနေ ဝယ်ယူအသုံးပြုသင့်ပါသည်။',
      'Kaspersky Plus သည် Standard Version ထက် ပိုမိုစုံလင်ပြီး Real-Time Anti-Virus, Ransomware Defense နှင့် Safe Money အပြင် Unlimited VPN, Data Leak Checker, Password Manager နှင့် Hard Drive Health Monitor စသည့် Privacy & Performance Feature များပါ အပြည့်အဝ ပါဝင်ပါသည်။ ဝယ်ယူပါက 1 Year 1 Device အတွက် Official Product Key ရရှိမည်ဖြစ်ပြီး Region ပေါ်မူတည်၍ စတင် Activate လုပ်ချိန်တွင် VPN လိုကောင်းလိုနိုင်သော်လည်း Activated ဖြစ်ပြီးပါက VPN မလိုအပ်တော့ဘဲ ပုံမှန်အတိုင်း စိတ်ချလက်ချ အသုံးပြုနိုင်မည်ဖြစ်ပါသည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '590+ sold',
    visual: {
      image: IMG_KASPERSKY_PLUS,
      imageFit: 'contain',
      monogram: 'K+',
      tagline: 'Kaspersky Plus',
      palette: 'violet',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'kaspersky-plus-1y-1d',
        label: '1 Year · 1 Device Official Key',
        sublabel: '100% Official Key · Antivirus + Privacy & Performance',
        price: 130000,
        devices: '1 Device',
        delivery: 'Email or Viber (Official Product Key)',
      },
    ],
    highlights: [
      '100% Official Kaspersky Plus Product Key ရရှိခြင်း',
      '1 Year (၁ နှစ်စာ) နှင့် 1 Device (စက် ၁ လုံးစာ) အသုံးပြုနိုင်ခြင်း',
      'Standard ထက်ပိုမြင့်ပြီး Unlimited VPN နှင့် Data Leak Checker ပါဝင်ခြင်း',
      'Ransomware, Malware နှင့် Virus များမှ File/Data အပြည့်အဝကာကွယ်ပေးခြင်း',
      'စထည့်ချိန် Region အလိုက် VPN လိုနိုင်ပြီး Activate ဖြစ်ပြီးလျှင် မလိုတော့ခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Official Product Key ပေးပို့ပေးပါမည်။ Region ပေါ်မူတည်၍ စတင် Activate လုပ်ချိန်တွင် VPN ဖွင့်ပြီး ထည့်သွင်းနိုင်ကာ Activated ဖြစ်ပြီးပါက VPN မလိုတော့ပါ။',
    ],
    warrantyTerms: [
      '၁ နှစ်သက်တမ်းအပြည့် Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
  {
    id: 'prod-kaspersky-premium',
    slug: 'kaspersky-premium-1-year-1-device-official-license',
    name: 'Kaspersky Premium 1 Year 1 Device Official License',
    category: 'AntiVirus',
    licenseType: 'Official Key · 1 Year',
    shortSpec: '1 Year · 1 Device · Official Key · Top-Tier Security & Identity',
    summary:
      '100% Official Kaspersky Premium 1-Year Product Key for 1 Device — Kaspersky’s flagship tier with anti-ransomware, Identity Protection, Unlimited VPN, and full file/data defense.',
    myanmarNote:
      'ဝယ်ယူပါက Official Product Key ရရှိမည်ဖြစ်ပြီး စထည့်ချိန်တွင် Region ပေါ်မူတည်၍ VPN လိုကောင်းလိုနိုင်ကာ Activate ဖြစ်ပြီးပါက မလိုတော့ပါ။',
    descriptionParagraphs: [
      'ယနေ့ခေတ်တွင် အင်တာနက်အသုံးပြုခြင်း၊ ဖိုင်များ Download ဆွဲခြင်းနှင့် USB Drive များ ချိတ်ဆက်အသုံးပြုခြင်းတို့မှတစ်ဆင့် Virus, Malware, Spyware နှင့် Ransomware များ ကွန်ပျူတာအတွင်း အချိန်မရွေး ဝင်ရောက်တိုက်ခိုက်နိုင်ပါသည်။ Ransomware နှင့် Virus များကြောင့် မိမိ၏ အရေးကြီးသော လုပ်ငန်းသုံး File များ၊ ဓာတ်ပုံများနှင့် ကိုယ်ရေးကိုယ်တာ Data များ တစ်ခဏအတွင်း ပျက်စီးဆုံးရှုံးသွားနိုင်သောကြောင့် File နှင့် Data များ ဆုံးရှုံးမှာ ကြောက်သူတိုင်း အမြင့်ဆုံးအဆင့် Official Antivirus တစ်ခုကို မဖြစ်မနေ ဝယ်ယူအသုံးပြုသင့်ပါသည်။',
      'Kaspersky Premium သည် Kaspersky ၏ အမြင့်ဆုံး Flagship Edition ဖြစ်ပြီး Standard နှင့် Plus တို့တွင် ပါဝင်သော Real-Time Anti-Virus, Ransomware Defense, Unlimited VPN နှင့် Password Manager အပြင် Identity Protection Wallet, Data Leak Checker နှင့် Premium Security Shield များပါ အပြည့်အဝ ပါဝင်ပါသည်။ ဝယ်ယူပါက 1 Year 1 Device အတွက် Official Product Key ရရှိမည်ဖြစ်ပြီး Region ပေါ်မူတည်၍ စတင် Activate လုပ်ချိန်တွင် VPN လိုကောင်းလိုနိုင်သော်လည်း Activated ဖြစ်ပြီးပါက VPN မလိုအပ်တော့ဘဲ ပုံမှန်အတိုင်း စိတ်ချလက်ချ အသုံးပြုနိုင်မည်ဖြစ်ပါသည်။',
    ],
    inStock: true,
    rating: '5.0',
    soldCount: '520+ sold',
    visual: {
      image: IMG_KASPERSKY_PREMIUM,
      imageFit: 'contain',
      monogram: 'KP',
      tagline: 'Kaspersky Premium',
      palette: 'indigo',
      iconKey: 'layers',
    },
    variants: [
      {
        id: 'kaspersky-premium-1y-1d',
        label: '1 Year · 1 Device Official Key',
        sublabel: '100% Official Key · Flagship Security, Privacy & Identity',
        price: 160000,
        devices: '1 Device',
        delivery: 'Email or Viber (Official Product Key)',
      },
    ],
    highlights: [
      '100% Official Kaspersky Premium Product Key ရရှိခြင်း',
      '1 Year (၁ နှစ်စာ) နှင့် 1 Device (စက် ၁ လုံးစာ) အသုံးပြုနိုင်ခြင်း',
      'Standard/Plus ထက်အမြင့်ဆုံးဖြစ်ပြီး Identity Protection နှင့် Unlimited VPN ပါဝင်ခြင်း',
      'Ransomware, Malware နှင့် Virus များမှ File/Data အပြည့်အဝကာကွယ်ပေးခြင်း',
      'စထည့်ချိန် Region အလိုက် VPN လိုနိုင်ပြီး Activate ဖြစ်ပြီးလျှင် မလိုတော့ခြင်း',
    ],
    activationSteps: [
      'ဝယ်ယူပြီးပါက Official Product Key ပေးပို့ပေးပါမည်။ Region ပေါ်မူတည်၍ စတင် Activate လုပ်ချိန်တွင် VPN ဖွင့်ပြီး ထည့်သွင်းနိုင်ကာ Activated ဖြစ်ပြီးပါက VPN မလိုတော့ပါ။',
    ],
    warrantyTerms: [
      '၁ နှစ်သက်တမ်းအပြည့် Official Activation Warranty ပါဝင်ပါသည်။',
    ],
  },
];

export const DOWNLOADS: DownloadItem[] = [
  {
    id: 'dl-keymagic-3',
    slug: 'keymagic-3-new-version',
    title: 'KeyMegic 3 ဗားရှင်းအသစ်',
    category: 'Utilities',
    version: 'v3 (0.0.11 Beta)',
    osSupport: 'Windows · macOS · Linux',
    fileSize: 'Official Download',
    releaseDate: 'Dec 2026',
    shortSpec: 'Myanmar Keyboard · Windows, MacBook & Linux',
    summary:
      'မြန်မာစာ ရိုက်ဖို့ ဆိုရင် KeyMegic က မရှိမဖြစ် လိုအပ်ပါတယ်၊ Windows Computer မှာသာမက MacBook, Linux တွေမှာလည်း သုံးလို့ရတဲ့ KeyMegic 3 ဗားရှင်းအသစ်ဖြစ်ပါတယ်။',
    descriptionParagraphs: [
      'မြန်မာစာ ရိုက်ဖို့ ဆိုရင် KeyMegic က မရှိမဖြစ် လိုအပ်ပါတယ်၊ အရင် Version တွေတုန်းကလည်း လူသုံးများပြီး လူကြိုက်များခဲ့သလို အခုလည်း Version အသစ်နဲ့ ထပ်မံ ထွက်ရှိလာပါပြီ၊',
      'Windows Computer မှာသာမက MacBook, Linux တွေမှာလည်း သုံးလို့ရတာကြောင့် ပိုပြီးတော့ အဆင်ပြေပါတယ်၊ ထည့်သွင်းအသုံးပြုချင်တယ်ဆိုရင်တော့ အောက်က လင့်ကနေ Download လုပ်ပါ၊ မထည့်တတ်ဘူး ဆိုရင် အောက်က ထည့်နည်း Video ကို ကြည့်နိုင်ပါတယ်၊',
    ],
    downloadUrl: 'https://keymagic.net/downloads',
    videoUrl: 'https://youtu.be/lcG4FgM6lyo',
    videoEmbedUrl: 'https://www.youtube.com/embed/lcG4FgM6lyo',
    sha256: 'official-keymagic-net-downloads-verified-release',
    requirements: [
      'Windows 10 / 11 (x64)',
      'macOS (Apple Silicon & Intel MacBook)',
      'Linux Desktop Environments',
    ],
    changelog: [
      'KeyMagic 3 ဗားရှင်းအသစ် (v0.0.11 Beta) ထွက်ရှိခြင်း',
      'Windows, macOS (MacBook) နှင့် Linux အကုန်အသုံးပြုနိုင်ခြင်း',
      'မြန်မာစာ Unicode Keyboard Layout များ စုံလင်စွာ ပါဝင်ခြင်း',
    ],
    installSteps: [
      'အောက်ပါ Download ခလုတ် (https://keymagic.net/downloads) မှ မိမိစက်နှင့်ကိုက်ညီသော OS (Windows, macOS သို့မဟုတ် Linux) ကို ရွေးချယ် Download ဆွဲပါ။',
      'Download ရလာသော Installer ဖိုင်ကို ဖွင့်၍ Install ပြုလုပ်ပါ။',
      'မထည့်တတ်ပါက အောက်ပါ ထည့်နည်း Video (https://youtu.be/lcG4FgM6lyo) ကို ကြည့်ရှုပြီး အဆင့်ဆင့် လိုက်လုပ်နိုင်ပါသည်။',
    ],
    visual: {
      image: IMG_DL_KEYMAGIC_3,
      imageFit: 'contain',
      monogram: 'KM3',
      tagline: 'KeyMagic 3 Official',
      palette: 'sky',
      iconKey: 'download',
    },
  },
  {
    id: 'dl-office-2024-pro-plus',
    slug: 'office-2024-professional-plus-official-img',
    title: 'Office 2024 Professional Plus',
    category: 'Microsoft Office',
    version: '2024 Retail (.img)',
    osSupport: 'Windows 10 / 11',
    fileSize: '5.1 GB',
    releaseDate: 'Dec 2026',
    shortSpec: 'Official Microsoft Offline Installer · Word, Excel, PowerPoint, Outlook',
    summary:
      'Microsoft ၏ နောက်ဆုံးထွက် Office 2024 Professional Plus Official Offline Installer (.img 5.1 GB) ဖြစ်ပြီး Virus ကင်းစင်စွာဖြင့် တိုက်ရိုက် Download ဆွဲ Install ပြုလုပ်နိုင်ပါသည်။',
    descriptionParagraphs: [
      'Microsoft Office 2024 Professional Plus သည် နောက်ဆုံးပေါ် Word, Excel, PowerPoint, Outlook, Access နှင့် OneNote စသည့် ရုံးသုံး Software များ အစုံအလင်ပါဝင်သော Official Offline Installer (.img) ဖိုင်ဖြစ်ပါသည်။ Microsoft CDN မှ တိုက်ရိုက်ချိတ်ဆက်ထားသော Original Clean Installer ဖြစ်သောကြောင့် Virus နှင့် Malware ကင်းစင်ပြီး စိတ်ချလက်ချ Install ပြုလုပ်နိုင်ပါသည်။',
      'Download ဖိုင်အရွယ်အစားမှာ 5.1 GB ဖြစ်ပြီး Windows 10 နှင့် Windows 11 ကွန်ပျူတာများတွင် အင်တာနက်မလိုဘဲ Offline ဖြင့် မြန်ဆန်စွာ Install ပြုလုပ်နိုင်ပါသည်။ Install ပြီးပါက KS Tech Digital Store မှ Official Office 2024 Product Key ထည့်သွင်း၍ တစ်သက်တာ Activate လုပ်အသုံးပြုနိုင်ပါသည်။',
    ],
    downloadUrl:
      'https://officecdn.microsoft.com/pr/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/en-us/ProPlus2024Retail.img',
    sha256: 'microsoft-official-cdn-proplus-2024-retail-img',
    requirements: [
      'Windows 10 သို့မဟုတ် Windows 11 (64-bit / 32-bit)',
      'အနည်းဆုံး RAM 4 GB နှင့် Hard Disk Space 10 GB',
      'Activate လုပ်ရန် Official Office 2024 Product Key',
    ],
    changelog: [
      'Microsoft Official CDN မှ တိုက်ရိုက် Original Retail .img ဖိုင်',
      'Word, Excel, PowerPoint, Outlook, Access နှင့် OneNote အစုံပါဝင်ခြင်း',
      'Offline ဖြင့် မြန်ဆန်ချောမွေ့စွာ Install ပြုလုပ်နိုင်ခြင်း',
    ],
    installSteps: [
      'Download Now ခလုတ်ကို နှိပ်၍ ProPlus2024Retail.img (5.1 GB) ဖိုင်ကို Download ဆွဲပါ။',
      'Download ရလာသော .img ဖိုင်ကို Double-Click (သို့မဟုတ် Right Click → Mount) လုပ်၍ ဖွင့်ပါ။',
      'အထဲရှိ Setup.exe ကို Run ပြီး Install ပြီးဆုံးပါက Official Product Key ထည့်၍ Activate ပြုလုပ်ပါ။',
    ],
    visual: {
      image: IMG_DL_OFFICE_SUITE,
      imageFit: 'contain',
      monogram: 'O24',
      tagline: 'Office 2024 Pro Plus',
      palette: 'cobalt',
      iconKey: 'download',
    },
  },
  {
    id: 'dl-office-2021-pro-plus',
    slug: 'office-2021-professional-plus-official-img',
    title: 'Office 2021 Professional Plus',
    category: 'Microsoft Office',
    version: '2021 Retail (.img)',
    osSupport: 'Windows 10 / 11',
    fileSize: '4.2 GB',
    releaseDate: 'Dec 2026',
    shortSpec: 'Official Microsoft Offline Installer · Word, Excel, PowerPoint, Outlook',
    summary:
      'Microsoft Office 2021 Professional Plus Official Offline Installer (.img 4.2 GB) — တည်ငြိမ်မှုအကောင်းဆုံးနှင့် လူသုံးအများဆုံး ရုံးသုံး Office Suite ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'Microsoft Office 2021 Professional Plus သည် လက်ရှိရုံးလုပ်ငန်းနှင့် ကျောင်းသားများကြားတွင် လူသုံးအများဆုံးနှင့် တည်ငြိမ်မှုအကောင်းဆုံး Office Version ဖြစ်ပြီး Word, Excel, PowerPoint, Outlook, Publisher နှင့် Access တို့ အစုံအလင်ပါဝင်ပါသည်။ Microsoft Official Server မှ တိုက်ရိုက်ရရှိသော Clean Installer (.img) ဖြစ်၍ လုံခြုံစိတ်ချရပါသည်။',
      'ဖိုင်အရွယ်အစားမှာ 4.2 GB ဖြစ်ပြီး Windows 10 နှင့် Windows 11 စက်များတွင် Offline ဖြင့် အလွယ်တကူ Mount လုပ်ပြီး Install တင်နိုင်ပါသည်။ Install ပြီးပါက Official Office 2021 Product Key ဖြင့် တစ်သက်တာ Activate လုပ်အသုံးပြုနိုင်ပါသည်။',
    ],
    downloadUrl:
      'http://officecdn.microsoft.com/pr/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/en-us/ProPlus2021Retail.img',
    sha256: 'microsoft-official-cdn-proplus-2021-retail-img',
    requirements: [
      'Windows 10 သို့မဟုတ် Windows 11 (64-bit / 32-bit)',
      'အနည်းဆုံး RAM 4 GB နှင့် Hard Disk Space 8 GB',
      'Activate လုပ်ရန် Official Office 2021 Product Key',
    ],
    changelog: [
      'Microsoft Official CDN မှ Original ProPlus2021Retail.img ဖိုင်',
      'Excel XLOOKUP, Dynamic Arrays နှင့် Modern UI ပါဝင်ခြင်း',
      'Offline ဖြင့် အလွယ်တကူ Mount လုပ်၍ Install တင်နိုင်ခြင်း',
    ],
    installSteps: [
      'Download Now ခလုတ်ကို နှိပ်၍ ProPlus2021Retail.img (4.2 GB) ဖိုင်ကို Download ဆွဲပါ။',
      'ရလာသော .img ဖိုင်ကို Double-Click (သို့မဟုတ် Right Click → Mount) လုပ်၍ ဖွင့်ပါ။',
      'Setup.exe ကို Run ပြီး Install ပြီးဆုံးပါက Official Product Key ဖြင့် Activate ပြုလုပ်ပါ။',
    ],
    visual: {
      image: IMG_DL_OFFICE_SUITE,
      imageFit: 'contain',
      monogram: 'O21',
      tagline: 'Office 2021 Pro Plus',
      palette: 'sky',
      iconKey: 'download',
    },
  },
  {
    id: 'dl-office-2019-pro-plus',
    slug: 'office-2019-professional-plus-official-img',
    title: 'Office 2019 Professional Plus',
    category: 'Microsoft Office',
    version: '2019 Retail (.img)',
    osSupport: 'Windows 10 / 11',
    fileSize: '3.9 GB',
    releaseDate: 'Dec 2026',
    shortSpec: 'Official Microsoft Offline Installer · Word, Excel, PowerPoint, Outlook',
    summary:
      'Microsoft Office 2019 Professional Plus Official Offline Installer (.img 3.9 GB) — ပေါ့ပါးမြန်ဆန်ပြီး Windows 10/11 စက်တိုင်းတွင် တည်ငြိမ်စွာ သုံးနိုင်ပါသည်။',
    descriptionParagraphs: [
      'Microsoft Office 2019 Professional Plus သည် ပေါ့ပါးမြန်ဆန်ပြီး တည်ငြိမ်မှုအားကောင်းသောကြောင့် နေ့စဉ်ရုံးလုပ်ငန်း၊ စာရင်းအင်းနှင့် Presentation ဖန်တီးသူများအတွက် အထူးသင့်လျော်သော Official Offline Installer (.img) ဖြစ်ပါသည်။ Word, Excel, PowerPoint, Outlook, Publisher နှင့် Access တို့ အစုံအလင် ပါဝင်ပါသည်။',
      'ဖိုင်အရွယ်အစားမှာ 3.9 GB ဖြစ်ပြီး Microsoft Official Server မှ တိုက်ရိုက် Download ဆွဲယူနိုင်ပါသည်။ Install ပြုလုပ်ပြီးပါက Official Office 2019 Product Key ဖြင့် တစ်သက်တာ Activate လုပ်အသုံးပြုနိုင်ပါသည်။',
    ],
    downloadUrl:
      'https://officecdn.microsoft.com/db/492350F6-3A01-4F97-B9C0-C7C6DDF67D60/media/en-US/ProPlus2019Retail.img',
    sha256: 'microsoft-official-cdn-proplus-2019-retail-img',
    requirements: [
      'Windows 10 သို့မဟုတ် Windows 11 (64-bit / 32-bit)',
      'အနည်းဆုံး RAM 4 GB နှင့် Hard Disk Space 8 GB',
      'Activate လုပ်ရန် Official Office 2019 Product Key',
    ],
    changelog: [
      'Microsoft Official CDN မှ Original ProPlus2019Retail.img ဖိုင်',
      'Word, Excel, PowerPoint, Outlook, Publisher, Access ပါဝင်ခြင်း',
      'Virus ကင်းစင်သော Official Clean Offline Installer ဖြစ်ခြင်း',
    ],
    installSteps: [
      'Download Now ခလုတ်ကို နှိပ်၍ ProPlus2019Retail.img (3.9 GB) ဖိုင်ကို Download ဆွဲပါ။',
      'ရလာသော .img ဖိုင်ကို Double-Click (သို့မဟုတ် Mount) လုပ်၍ ဖွင့်ပါ။',
      'Setup.exe ကို Run ပြီး Install ပြီးဆုံးပါက Official Product Key ဖြင့် Activate ပြုလုပ်ပါ။',
    ],
    visual: {
      image: IMG_DL_OFFICE_SUITE,
      imageFit: 'contain',
      monogram: 'O19',
      tagline: 'Office 2019 Pro Plus',
      palette: 'indigo',
      iconKey: 'download',
    },
  },
  {
    id: 'dl-office-2016-pro-plus',
    slug: 'office-2016-professional-plus-official-img',
    title: 'Office 2016 Professional Plus',
    category: 'Microsoft Office',
    version: '2016 Retail (.img)',
    osSupport: 'Windows 7 / 8 / 10 / 11',
    fileSize: '4.1 GB',
    releaseDate: 'Dec 2026',
    shortSpec: 'Official Microsoft Offline Installer · Wide Windows Compatibility',
    summary:
      'Microsoft Office 2016 Professional Plus Official Offline Installer (.img 4.1 GB) — Windows 7 မှ Windows 11 အထိ စက်အားလုံးတွင် ချောမွေ့စွာ အသုံးပြုနိုင်ပါသည်။',
    descriptionParagraphs: [
      'Microsoft Office 2016 Professional Plus သည် Windows 7, Windows 8.1, Windows 10 နှင့် Windows 11 စက်များအားလုံးတွင် ချောမွေ့ပေါ့ပါးစွာ အသုံးပြုနိုင်သော Official Offline Installer (.img) ဖြစ်ပါသည်။ Word, Excel, PowerPoint, Outlook, Publisher နှင့် Access အစုံအလင်ပါဝင်ပြီး ရုံးသုံးဖိုင်များကို တည်ငြိမ်စွာ ဖွင့်လှစ်ပြင်ဆင်နိုင်ပါသည်။',
      'ဖိုင်အရွယ်အစားမှာ 4.1 GB ဖြစ်ပြီး Microsoft Official Server မှ တိုက်ရိုက်ရရှိသော Clean Installer ဖြစ်သောကြောင့် စိတ်ချလက်ချ Download ဆွဲ Install လုပ်ကာ Official Product Key ဖြင့် Activate ပြုလုပ်နိုင်ပါသည်။',
    ],
    downloadUrl:
      'http://officecdn.microsoft.com/pr/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/en-us/ProPlusRetail.img',
    sha256: 'microsoft-official-cdn-proplus-2016-retail-img',
    requirements: [
      'Windows 7 SP1, Windows 8.1, Windows 10 သို့မဟုတ် Windows 11',
      'အနည်းဆုံး RAM 2 GB နှင့် Hard Disk Space 8 GB',
      'Activate လုပ်ရန် Official Office 2016 Product Key',
    ],
    changelog: [
      'Microsoft Official CDN မှ Original ProPlusRetail.img (Office 2016)',
      'Windows 7 မှ Windows 11 အထိ ကျယ်ပြန့်စွာ အသုံးပြုနိုင်ခြင်း',
      'Offline ဖြင့် တိုက်ရိုက် Install ပြုလုပ်နိုင်ခြင်း',
    ],
    installSteps: [
      'Download Now ခလုတ်ကို နှိပ်၍ ProPlusRetail.img (4.1 GB) ဖိုင်ကို Download ဆွဲပါ။',
      'ရလာသော .img ဖိုင်ကို Mount (သို့မဟုတ် Extract) လုပ်၍ ဖွင့်ပါ။',
      'Setup.exe ကို Run ပြီး Install ပြီးဆုံးပါက Official Product Key ဖြင့် Activate ပြုလုပ်ပါ။',
    ],
    visual: {
      image: IMG_DL_OFFICE_SUITE,
      imageFit: 'contain',
      monogram: 'O16',
      tagline: 'Office 2016 Pro Plus',
      palette: 'sky',
      iconKey: 'download',
    },
  },
  {
    id: 'dl-office-365-pro-plus',
    slug: 'office-365-professional-plus-official-img',
    title: 'Office 365 Professional Plus',
    category: 'Microsoft Office',
    version: '365 Retail (.img)',
    osSupport: 'Windows 10 / 11',
    fileSize: '5.1 GB',
    releaseDate: 'Dec 2026',
    shortSpec: 'Official Microsoft 365 Offline Installer · Latest Cloud & Desktop Apps',
    summary:
      'Microsoft Office 365 Professional Plus Official Offline Installer (.img 5.1 GB) — Office 365 Account ရှိသူများအတွက် အမြန်ဆုံး Offline Install တင်နိုင်သော ဖိုင်ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'Office 365 Professional Plus Offline Installer (.img) သည် Microsoft 365 Account (Random Name, Own Name သို့မဟုတ် Own Mail License) ဝယ်ယူထားသူများအတွက် Online Installer ကို အကြာကြီးစောင့်ဆိုင်းစရာမလိုဘဲ မြန်ဆန်စွာ Install ပြုလုပ်နိုင်မည့် Official ဖိုင်ဖြစ်ပါသည်။ Word, Excel, PowerPoint, Outlook, Publisher နှင့် Access အားလုံး ပါဝင်ပါသည်။',
      'ဖိုင်အရွယ်အစားမှာ 5.1 GB ဖြစ်ပြီး Install ပြုလုပ်ပြီးပါက မိမိ၏ Official Office 365 Account ဖြင့် Sign In ဝင်လိုက်ရုံဖြင့် နောက်ဆုံးပေါ် Feature များနှင့် Update များကို အပြည့်အဝ အသုံးပြုနိုင်မည်ဖြစ်ပါသည်။',
    ],
    downloadUrl:
      'http://officecdn.microsoft.com.edgesuite.net/db/492350F6-3A01-4F97-B9C0-C7C6DDF67D60/media/en-us/O365ProPlusRetail.img',
    sha256: 'microsoft-official-cdn-o365-proplus-retail-img',
    requirements: [
      'Windows 10 သို့မဟုတ် Windows 11 (64-bit / 32-bit)',
      'အနည်းဆုံး RAM 4 GB နှင့် Hard Disk Space 10 GB',
      'Sign In ဝင်ရန် Official Office 365 Account',
    ],
    changelog: [
      'Microsoft Official Server မှ Original O365ProPlusRetail.img ဖိုင်',
      'Word, Excel, PowerPoint, Outlook, Access, Publisher အစုံပါဝင်ခြင်း',
      'Install ပြီးသည်နှင့် Office 365 Account ဖြင့် ချက်ချင်း Sign In ဝင်သုံးနိုင်ခြင်း',
    ],
    installSteps: [
      'Download Now ခလုတ်ကို နှိပ်၍ O365ProPlusRetail.img (5.1 GB) ဖိုင်ကို Download ဆွဲပါ။',
      'ရလာသော .img ဖိုင်ကို Double-Click (သို့မဟုတ် Mount) လုပ်၍ ဖွင့်ပါ။',
      'Setup.exe ကို Run ပြီး Install ပြီးဆုံးပါက မိမိ Office 365 Account ဖြင့် Sign In ဝင်အသုံးပြုပါ။',
    ],
    visual: {
      image: IMG_DL_OFFICE_SUITE,
      imageFit: 'contain',
      monogram: '365',
      tagline: 'Office 365 Pro Plus',
      palette: 'violet',
      iconKey: 'download',
    },
  },
  {
    id: 'dl-office-2013-pro-plus',
    slug: 'office-2013-professional-plus-official-img',
    title: 'Office 2013 Professional Plus',
    category: 'Microsoft Office',
    version: '2013 Retail',
    osSupport: 'Windows 7 / 8 / 10 / 11',
    fileSize: '2 GB',
    releaseDate: 'Dec 2026',
    shortSpec: 'Official Microsoft Installer · Lightweight & Fast for Standard PCs',
    summary:
      'Microsoft Office 2013 Professional Plus Official Installer (2 GB) — Spec နိမ့်ကွန်ပျူတာများတွင်ပါ ပေါ့ပါးမြန်ဆန်စွာ အသုံးပြုနိုင်သော Official ဖိုင်ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'Microsoft Office 2013 Professional Plus သည် RAM နှင့် Storage အကန့်အသတ်ရှိသော ကွန်ပျူတာများနှင့် Laptop အဟောင်းများတွင်ပါ မြန်ဆန်ပေါ့ပါးစွာ အသုံးပြုနိုင်သော Official Microsoft Installer ဖြစ်ပါသည်။ Word, Excel, PowerPoint, Outlook နှင့် Access စသည့် အဓိကရုံးသုံး Software များ အစုံအလင် ပါဝင်ပါသည်။',
      'ဖိုင်အရွယ်အစားမှာ 2 GB သာ ရှိသောကြောင့် Download ဆွဲရလွယ်ကူပြီး Microsoft Official Server မှ တိုက်ရိုက် Clean Installer ဖြစ်ပါသည်။ Install ပြီးပါက Official Office 2013 Product Key ထည့်သွင်း၍ တစ်သက်တာ အသုံးပြုနိုင်ပါသည်။',
    ],
    downloadUrl:
      'https://officeredir.microsoft.com/r/rlidO15C2RMediaDownload?p1=db&p2=en-US&p3=ProfessionalRetail',
    sha256: 'microsoft-official-cdn-office-2013-pro-retail',
    requirements: [
      'Windows 7, Windows 8/8.1, Windows 10 သို့မဟုတ် Windows 11',
      'အနည်းဆုံး RAM 2 GB နှင့် Hard Disk Space 4 GB',
      'Activate လုပ်ရန် Official Office 2013 Product Key',
    ],
    changelog: [
      'Microsoft Official Redirect Link မှ တိုက်ရိုက် Clean Installer (2 GB)',
      'စက် Spec နိမ့်များတွင်ပါ လေးလံမှုမရှိဘဲ မြန်ဆန်စွာ အလုပ်လုပ်ခြင်း',
      'Classic & Clean Office 2013 Interface အပြည့်အဝ ပါဝင်ခြင်း',
    ],
    installSteps: [
      'Download Now ခလုတ်ကို နှိပ်၍ Office 2013 Professional Plus (2 GB) ဖိုင်ကို Download ဆွဲပါ။',
      'Download ရလာသော .img ဖိုင်ကို Mount သို့မဟုတ် Extract လုပ်၍ ဖွင့်ပါ။',
      'Setup.exe ကို Run ပြီး Install ပြီးဆုံးပါက Official Product Key ဖြင့် Activate ပြုလုပ်ပါ။',
    ],
    visual: {
      image: IMG_DL_OFFICE_SUITE,
      imageFit: 'contain',
      monogram: 'O13',
      tagline: 'Office 2013 Pro Plus',
      palette: 'cyan',
      iconKey: 'download',
    },
  },
  {
    id: 'dl-office-2010-pro-plus-64bit',
    slug: 'office-2010-professional-plus-64bit-iso',
    title: 'Office 2010 Professional Plus 64 bit',
    category: 'Microsoft Office',
    version: '2010 64-bit (.ISO)',
    osSupport: 'Windows 64-bit',
    fileSize: '800 MB',
    releaseDate: 'Dec 2026',
    shortSpec: 'Ultra-Lightweight 64-bit ISO · Fast Setup for Legacy & Basic PCs',
    summary:
      'Microsoft Office 2010 Professional Plus 64 bit (.ISO 800 MB) — ဖိုင်ဆိုဒ်အသေးဆုံးနှင့် အပေါ့ပါးဆုံး Classic Office Suite ဖြစ်ပါသည်။',
    descriptionParagraphs: [
      'Microsoft Office 2010 Professional Plus (64-bit) သည် ဖိုင်ဆိုဒ် 800 MB သာ ရှိပြီး ကွန်ပျူတာ Spec အနိမ့်ဆုံးများတွင်ပင် အလွန်ပေါ့ပါးမြန်ဆန်စွာ အသုံးပြုနိုင်သော Classic Office Suite ဖြစ်ပါသည်။ Word, Excel, PowerPoint, Outlook, Publisher နှင့် Access တို့ ပါဝင်ပြီး ရိုးရှင်းလွယ်ကူသော Menu ဒီဇိုင်းကြောင့် ယနေ့တိုင် လူကြိုက်များနေဆဲဖြစ်ပါသည်။',
      '64-bit Windows စက်များအတွက် သီးသန့် ISO ဖိုင်ဖြစ်ပြီး Download ဆွဲရန် အချိန်အနည်းငယ်သာ ကြာမြင့်မည်ဖြစ်ပါသည်။ Install ပြုလုပ်ပြီးပါက KS Tech မှ Official Office 2010 Product Key ထည့်သွင်း၍ တစ်သက်တာ Activate လုပ်အသုံးပြုနိုင်ပါသည်။',
    ],
    downloadUrl:
      'https://download2.winandoffice.com/Volume/office/2010/EN/MicrosoftOffice2010ProfessionalPlus64bit.ISO',
    sha256: 'office-2010-pro-plus-64bit-en-iso-800mb',
    requirements: [
      'Windows 7 / 8 / 10 / 11 (64-bit Operating System)',
      'အနည်းဆုံး RAM 1 GB နှင့် Hard Disk Space 3 GB',
      'Activate လုပ်ရန် Official Office 2010 Product Key',
    ],
    changelog: [
      '64-bit Windows စက်များအတွက် သီးသန့် ISO ဖိုင် (800 MB)',
      'ဖိုင်ဆိုဒ်သေးငယ်ပြီး Spec နိမ့်စက်များတွင် အလွန်ပေါ့ပါးမြန်ဆန်ခြင်း',
      'Word, Excel, PowerPoint, Outlook, Access နှင့် Publisher ပါဝင်ခြင်း',
    ],
    installSteps: [
      'Download Now ခလုတ်ကို နှိပ်၍ MicrosoftOffice2010ProfessionalPlus64bit.ISO (800 MB) ကို Download ဆွဲပါ။',
      'ရလာသော .ISO ဖိုင်ကို Mount သို့မဟုတ် WinRAR / 7-Zip ဖြင့် Extract လုပ်ပါ။',
      'Setup.exe ကို Run ပြီး Install ပြီးဆုံးပါက Official Product Key ဖြင့် Activate ပြုလုပ်ပါ။',
    ],
    visual: {
      image: IMG_DL_OFFICE_SUITE,
      imageFit: 'contain',
      monogram: 'O10',
      tagline: 'Office 2010 64-bit',
      palette: 'cobalt',
      iconKey: 'download',
    },
  },
  {
    id: 'dl-adobe-cc',
    slug: 'adobe-creative-cloud-desktop-installer',
    title: 'Adobe Creative Cloud Desktop Installer',
    category: 'Creative Apps',
    version: 'v6.4.0.361',
    osSupport: 'macOS · Windows',
    fileSize: '4.8 MB (Online Setup)',
    releaseDate: 'Dec 2026',
    shortSpec: 'Official Clean Installer · Apple Silicon & x64',
    summary:
      'Verified clean official Adobe Creative Cloud Desktop bootstrapper for installing Photoshop, Premiere Pro, Lightroom Classic, and managing official team licenses.',
    sha256: '8f4b2c1a90e7d53c1b2209a8f14d3c56e80b4f21a9d63c77e1a2b4c5d6e7f809',
    requirements: ['Windows 10/11 (64-bit) or macOS 13+ Ventura / Sonoma / Sequoia', 'Active Adobe ID & Internet connection'],
    changelog: ['Improved M4 Apple Silicon download speeds', 'Faster team profile switching inside Creative Cloud', 'Reduced background helper RAM usage by 18%'],
    installSteps: ['Run the downloaded official setup launcher.', 'Sign in with your activated Adobe email account.', 'Choose Photoshop, Premiere Pro, or Lightroom to install.'],
    visual: {
      image: IMG_CREATIVE_SUITE,
      monogram: 'CC',
      tagline: 'Official Setup',
      palette: 'indigo',
      iconKey: 'download',
    },
  },
  {
    id: 'dl-evoto-client',
    slug: 'evoto-ai-studio-desktop-client',
    title: 'Evoto AI Studio Desktop Client',
    category: 'AI & Plugins',
    version: 'v3.8.2',
    osSupport: 'macOS · Windows',
    fileSize: '1.18 GB',
    releaseDate: 'Dec 2026',
    shortSpec: 'AI Portrait Engine · Fast Batch Export',
    summary:
      'Latest Evoto AI desktop software featuring upgraded clothing de-wrinkle neural networks, natural stray-hair cleanup, and tether shooting for Sony, Canon, and Nikon.',
    sha256: '3c91a7f4e22b8109d445c67e89a01b23f456d789e012c34a56b78d90e1f23456',
    requirements: ['16GB RAM recommended for batch wedding galleries', 'macOS 12+ (M1–M4 / Intel) or Windows 10/11 with GTX 1660+'],
    changelog: ['New Studio Backdrop Wrinkle Removal v2', '35% faster RAW preview rendering on Apple Silicon', 'Added Fujifilm GFX100 II tether support'],
    installSteps: ['Install Evoto AI Desktop package.', 'Sign in using your KS Tech topped-up Evoto account.', 'Import your RAW folder and preview edits free before exporting.'],
    visual: {
      image: IMG_AI_RETOUCH,
      monogram: 'EV',
      tagline: 'Evoto v3.8.2',
      palette: 'sky',
      iconKey: 'sparkles',
    },
  },
  {
    id: 'dl-retouch4me-pack',
    slug: 'retouch4me-plugin-manager-bundle',
    title: 'Retouch4Me Plugin Manager & Installers',
    category: 'AI & Plugins',
    version: 'v1.224',
    osSupport: 'Photoshop · Lightroom',
    fileSize: '642 MB',
    releaseDate: 'Nov 2026',
    shortSpec: 'Heal · SkinMask · Dodge & Burn · Stray Hairs',
    summary:
      'Unified installer package for official Retouch4Me AI plugins with automatic Photoshop plugin folder detection and GPU acceleration configuration.',
    sha256: 'a12c4e6f8901b234d567e890f123a456b789c012d345e678f901a234b567c890',
    requirements: ['Adobe Photoshop CC 2020–2026 (64-bit)', 'GPU with 4GB+ VRAM or Apple Silicon unified memory'],
    changelog: ['Added native Photoshop 2026 compatibility', 'Improved low-light noise handling in SkinMask', 'One-click activation transfer utility'],
    installSteps: ['Close Photoshop before starting installation.', 'Run the unified installer and tick the plugins you own.', 'Reopen Photoshop → Filter → Retouch4Me and enter your official key.'],
    visual: {
      monogram: 'R4',
      tagline: 'Plugin Installer Pack',
      palette: 'violet',
      iconKey: 'wand',
    },
  },
  {
    id: 'dl-capcut-desktop',
    slug: 'capcut-desktop-pro-official-setup',
    title: 'CapCut Desktop Pro Official Setup',
    category: 'Creative Apps',
    version: 'v5.4.0',
    osSupport: 'macOS · Windows',
    fileSize: '586 MB',
    releaseDate: 'Dec 2026',
    shortSpec: '4K Timeline · AI Voice & Captions',
    summary:
      'Official CapCut Desktop client optimized for hardware-accelerated H.265/ProRes timeline scrubbing, AI voice isolation, and instant cloud project syncing.',
    sha256: '5e7d9f1a3b5c7d9e1f3a5b7c9d1e3f5a7b9c1d3e5f7a9b1c3d5e7f9a1b3c5d7e',
    requirements: ['Windows 10/11 64-bit or macOS 12+', '8GB RAM minimum (16GB recommended for 4K)'],
    changelog: ['Improved Myanmar subtitle font rendering', 'Hardware AV1 export acceleration', 'Faster Cloud Space proxy downloads'],
    installSteps: ['Run installer and select your cache drive location.', 'Sign in with your CapCut Pro account.', 'Enable Hardware Decoding in Settings → Performance.'],
    visual: {
      monogram: 'CP',
      tagline: 'CapCut Desktop',
      palette: 'cobalt',
      iconKey: 'video',
    },
  },
  {
    id: 'dl-cinematic-luts',
    slug: 'novakey-cinematic-portrait-luts-pack',
    title: 'KS Tech Cinematic Portrait LUTs Pack',
    category: 'Presets & LUTs',
    version: '40 .CUBE Files',
    osSupport: 'Premiere · DaVinci · CapCut',
    fileSize: '84 MB',
    releaseDate: 'Nov 2026',
    shortSpec: 'Rec.709 · S-Log3 · Clean Skin Tones',
    summary:
      'Curated collection of 40 editorial color-grading LUTs calibrated specifically for crisp highlight roll-off and flattering warm skin tones across wedding films and YouTube videos.',
    sha256: '9f8e7d6c5b4a39281716253445566778899aabbccddeeff00112233445566778',
    requirements: ['Premiere Pro, DaVinci Resolve, Final Cut Pro, or CapCut Desktop'],
    changelog: ['Added 10 new S-Log3 to Rec.709 conversion LUTs', 'Reduced magenta shadow cast under LED studio lights'],
    installSteps: ['Unzip the archive to your LUTs directory.', 'Load any .CUBE file via Lumetri Color or CapCut Custom LUT.', 'Adjust intensity between 45%–70% for natural color depth.'],
    visual: {
      monogram: 'LT',
      tagline: '40 Pro .CUBE LUTs',
      palette: 'cyan',
      iconKey: 'palette',
    },
  },
  {
    id: 'dl-lr-presets',
    slug: 'lightroom-mobile-wedding-editorial-presets',
    title: 'Lightroom Wedding & Editorial Presets',
    category: 'Presets & LUTs',
    version: '24 DNG + XMP',
    osSupport: 'Lightroom Mobile · Desktop',
    fileSize: '126 MB',
    releaseDate: 'Nov 2026',
    shortSpec: 'Clean Ivory · Soft Film · Airy Daylight',
    summary:
      '24 studio-tested Lightroom presets crafted for outdoor pre-wedding shoots, bright architectural interiors, and natural daylight portraits without harsh orange shifts.',
    sha256: '1a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d6e7f809',
    requirements: ['Adobe Lightroom Classic 11+ or Lightroom Mobile (iOS/Android)'],
    changelog: ['Added Adaptive Sky & Portrait light balance presets', 'Included both Desktop .XMP and Mobile .DNG files'],
    installSteps: ['Import .XMP zip directly inside Lightroom Desktop Presets panel.', 'Or open .DNG files in Lightroom Mobile and tap Create Preset.'],
    visual: {
      monogram: 'PR',
      tagline: '24 Studio Presets',
      palette: 'lavender',
      iconKey: 'camera',
    },
  },
  {
    id: 'dl-fl-asio',
    slug: 'fl-studio-asio-studio-driver-bundle',
    title: 'FL Studio ASIO & Low-Latency Drivers',
    category: 'Utilities',
    version: 'v2.24',
    osSupport: 'Windows 10/11',
    fileSize: '38 MB',
    releaseDate: 'Oct 2026',
    shortSpec: 'Ultra-Low Latency · MIDI & Audio Routing',
    summary:
      'Essential low-latency audio driver bundle and buffer optimization guide for clean vocal monitoring and crackle-free VST synthesizer playback in FL Studio and Ableton.',
    sha256: '7766554433221100ffeeddccbbaa99887766554433221100aabbccddeeff1122',
    requirements: ['Windows 10/11 64-bit', 'Any USB audio interface or built-in laptop soundcard'],
    changelog: ['Improved Windows 11 24H2 sample rate lock stability', 'Lowered default buffer jitter to 6ms'],
    installSteps: ['Run installer as Administrator.', 'Open FL Studio → Options → Audio Settings → Select FL Studio ASIO.', 'Set Buffer Length to 256smp for recording or 512smp for mixing.'],
    visual: {
      image: IMG_AUDIO_DESIGN,
      monogram: 'AS',
      tagline: 'Studio Audio Drivers',
      palette: 'violet',
      iconKey: 'music',
    },
  },
  {
    id: 'dl-meitu-desktop',
    slug: 'meitu-yunxiu-desktop-retouching-suite',
    title: 'Meitu YunXiu Desktop Retouching Suite',
    category: 'AI & Plugins',
    version: 'v7.2.5',
    osSupport: 'macOS · Windows',
    fileSize: '912 MB',
    releaseDate: 'Dec 2026',
    shortSpec: 'Official Studio Client · English UI Guide',
    summary:
      'Direct verified installer for Meitu YunXiu (Kumoo AI) desktop studio app along with KS Tech’s illustrated English menu translation cheat sheet.',
    sha256: '445566778899aabbccddeeff00112233445566778899aabbccddeeff00112233',
    requirements: ['macOS 12+ or Windows 10/11 64-bit', 'Active Meitu YunXiu image quota account'],
    changelog: ['New Bridal Veil Detail Protection engine', 'Faster batch tether import from Canon EOS R5/R6'],
    installSteps: ['Install Meitu YunXiu Desktop client.', 'Sign in with your topped-up studio account.', 'Refer to the included PDF for English shortcut mappings.'],
    visual: {
      monogram: 'MT',
      tagline: 'YunXiu v7.2.5',
      palette: 'sky',
      iconKey: 'sparkles',
    },
  },
  {
    id: 'dl-myanmar-fonts',
    slug: 'myanmar-unicode-creator-font-collection',
    title: 'Myanmar Unicode Creator Font Collection',
    category: 'Presets & LUTs',
    version: '18 Typefaces',
    osSupport: 'Photoshop · CapCut · Canva',
    fileSize: '24 MB',
    releaseDate: 'Nov 2026',
    shortSpec: 'Clean Modern Sans · Editorial Display',
    summary:
      'Handpicked open-license Myanmar Unicode font pack tested across Adobe World-Ready Composer, Canva Brand Kit, and CapCut Desktop without broken glyph rendering.',
    sha256: '1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
    requirements: ['macOS, Windows, iPadOS, or Canva Pro Brand Kit'],
    changelog: ['Fixed subscript stacking in Photoshop 2026', 'Added 4 bold geometric display weights for YouTube thumbnails'],
    installSteps: ['Unzip and install all .TTF/.OTF fonts into your system Font Book.', 'In Photoshop, enable Type → Language Options → World-Ready Layout.', 'Restart your design app to use cleanly.'],
    visual: {
      monogram: 'MM',
      tagline: '18 Unicode Fonts',
      palette: 'indigo',
      iconKey: 'palette',
    },
  },
  {
    id: 'dl-drive-backup',
    slug: 'usbc-high-speed-drive-backup-utility',
    title: 'Creator Drive Speed Test & Backup Utility',
    category: 'Utilities',
    version: 'v3.1.0',
    osSupport: 'macOS · Windows',
    fileSize: '42 MB',
    releaseDate: 'Oct 2026',
    shortSpec: 'Checksum Copy · USB-C / SSD Verification',
    summary:
      'Verify read/write speeds on SanDisk Dual Drives and NVMe SSDs while safely offloading wedding RAW cards with automated XXHash checksum verification.',
    sha256: 'fedcba0987654321fedcba0987654321fedcba0987654321fedcba0987654321',
    requirements: ['macOS 12+ or Windows 10/11', 'USB 3.2 / Thunderbolt external storage'],
    changelog: ['Added dual-destination card offload mode', 'Visual sequential speed graph for USB-C drives'],
    installSteps: ['Launch the portable utility after connecting your USB-C drive.', 'Select your SD card source and two backup folders.', 'Verify green checksum pass before formatting your camera card.'],
    visual: {
      image: IMG_STORAGE_GADGET,
      monogram: 'BK',
      tagline: 'Safe Media Offload',
      palette: 'cyan',
      iconKey: 'harddrive',
    },
  },
];

export const BLOGS: BlogPost[] = [
  {
    id: 'blog-learntype-myanmar-typing-practice',
    slug: 'learntype-myanmar-online-typing-practice',
    title: 'လက်ကွက် လေ့ကျင့်မယ့်သူတွေ',
    category: 'Tech Tips',
    author: 'KS Tech Team',
    authorRole: 'License & Tech Advisor',
    publishedAt: 'Dec 11, 2026',
    readTime: '4 min read',
    excerpt:
      'ကွန်ပျူတာလက်ကွက် လေ့ကျင့်မယ့်သူတွေ အရင်လိုမျိုး ဆော့ဖ်ဝဲတွေ သွင်းစရာ မလိုတော့ပါဘူး။ ဒီ Website ကနေပြီးတော့ မြန်မာစာ (Unicode) လက်ကွက်အပြင် English, Japanese, Korean လက်ကွက်တွေကိုပါ Level အလိုက် Interactive Lessons တွေ၊ Typing Game တွေနဲ့ အခမဲ့ အလွယ်တကူ လေ့ကျင့်လို့ရပါပြီ။',
    visual: {
      image: IMG_BLOG_LEARNTYPE_MM,
      imageFit: 'cover',
      monogram: 'MM',
      tagline: 'Myanmar Typing Practice',
      palette: 'cyan',
      iconKey: 'book',
    },
    sections: [
      {
        heading: 'ဆော့ဖ်ဝဲ သွင်းစရာမလိုဘဲ Browser ကနေ တိုက်ရိုက်လေ့ကျင့်နိုင်ခြင်း',
        body: `ကွန်ပျူတာလက်ကွက်လေ့ကျင့်မယ့်သူတွေ အရင်လိုမျိုး Typing ဆော့ဖ်ဝဲတွေကို လိုက်ရှာပြီး ဒေါင်းလုဒ်ဆွဲ သွင်းစရာ မလိုတော့ပါဘူး။ အရင်ကဆိုရင် Windows မှာပဲ သုံးလို့ရတဲ့ ဆော့ဖ်ဝဲအဟောင်းတွေ၊ Font မကိုက်တာတွေနဲ့ ကြုံတွေ့ရတတ်ပေမယ့် အခုတော့ Browser တစ်ခုရှိရုံနဲ့ Windows, MacBook နဲ့ Linux ဘယ်ကွန်ပျူတာမှာမဆို အင်တာနက်ဖွင့်ပြီး ချက်ချင်း ဝင်ရောက်လေ့ကျင့်လို့ရနေပါပြီ။

ဒီ Website (LearnType Myanmar) ကနေပြီးတော့ မြန်မာစာ Unicode လက်ကွက်ကို စနစ်တကျ မှတ်မိလွယ်အောင်နဲ့ လက်ချောင်းနေရာချထားမှု မှန်ကန်အောင် အလွယ်တကူ လေ့ကျင့်လို့ရပါတယ်။`,
      },
      {
        heading: 'မြန်မာအပြင် English, Japanese, Korean လက်ကွက် (၄) မျိုးလုံး ပါဝင်ခြင်း',
        body: `သူက မြန်မာစာလက်ကွက် တစ်မျိုးတည်းတင်မဟုတ်ဘဲ English, Japanese နဲ့ Korean လက်ကွက်တွေကိုပါ တစ်နေရာတည်းမှာ ပြောင်းလဲလေ့ကျင့်လို့ရမှာ ဖြစ်ပါတယ်။

ရုံးဝန်ထမ်းတွေ၊ ကျောင်းသား/ကျောင်းသူတွေ၊ Data Entry လုပ်ကိုင်သူတွေနဲ့ ဂျပန်စာ၊ ကိုရီးယားစာ၊ အင်္ဂလိပ်စာ လေ့လာနေသူတွေအတွက် ဘာသာစကားအလိုက် လက်ကွက်မြန်နှုန်းနဲ့ တိကျမှုကို တိုးတက်စေဖို့ အလွန်ပဲ အသုံးဝင်ပါတယ်။`,
      },
      {
        heading: 'Beginner, Intermediate, Advanced Level များနှင့် Typing Speed Test',
        body: `လက်ကွက် စတင်လေ့လာသူဖြစ်စေ၊ အခြေခံတတ်ပြီးသားဖြစ်စေ မိမိနဲ့ကိုက်ညီတဲ့ Beginner, Intermediate, Advanced စတဲ့ Level တွေကို ရွေးချယ်လေ့ကျင့်နိုင်ပါတယ်။

• Beginner — လက်ချောင်းနေရာချထားမှုနှင့် အခြေခံအက္ခရာများကို Muscle Memory စွဲမြဲအောင် Interactive Lessons များဖြင့် စတင်လေ့ကျင့်နိုင်ခြင်း
• Intermediate — စကားလုံးများနှင့် ဝါကျတိုများကို မမှားဘဲ ချောမွေ့စွာ ရိုက်နိုင်အောင် လေ့ကျင့်နိုင်ခြင်း
• Advanced & Speed Test — မိမိရဲ့ စာရိုက်မြန်နှုန်း (WPM) နှင့် မှန်ကန်မှုရာခိုင်နှုန်း (Accuracy) ကို နေ့စဉ် Daily Practice Challenge များဖြင့် စစ်ဆေးတိုင်းတာနိုင်ခြင်း`,
      },
      {
        heading: 'Game တွေ ဆော့ရင်းနဲ့လည်း Typing လေ့ကျင့်လို့ရခြင်း',
        body: `လက်ကွက်လေ့ကျင့်တဲ့အခါ စာသားတွေချည်းပဲ ထပ်တလဲလဲ ရိုက်နေရရင် ငြီးငွေ့လွယ်တတ်ပါတယ်။ ဒီ Website မှာတော့ Game တွေ ဆော့ရင်းနဲ့လည်း Typing လေ့ကျင့်လို့ ရတာကြောင့် ပျင်းစရာမကောင်းဘဲ ပျော်ပျော်ရွှင်ရွှင်နဲ့ စာရိုက်မြန်နှုန်း ပိုကောင်းလာစေမှာ ဖြစ်ပါတယ်။

တစ်နေ့ကို ၁၀ မိနစ်၊ ၁၅ မိနစ်လောက် ပုံမှန်လေ့ကျင့်ပေးရုံနဲ့ Keyboard ကို မကြည့်ဘဲ ကျွမ်းကျွမ်းကျင်ကျင် မြန်မြန်ဆန်ဆန် ရိုက်နိုင်လာမှာ သေချာပါတယ်။`,
      },
      {
        heading: 'အောက်က လင့်မှာ ဝင်ကြည့်ပြီး စတင်လေ့ကျင့်လိုက်ပါ',
        body: `အခုပဲ အောက်ပါ Website လင့်ခ်ကို နှိပ်ပြီး မိမိလေ့ကျင့်ချင်တဲ့ ဘာသာစကားနဲ့ Level ကို ရွေးချယ်ကာ အခမဲ့ စတင်လေ့ကျင့်နိုင်ပါပြီ။

Website Link: https://learntypemm.com/en`,
      },
    ],
    externalLink: {
      label: 'LearnType Myanmar ဝဘ်ဆိုဒ်သို့ ဝင်ရောက်ရန်',
      url: 'https://learntypemm.com/en',
      description: 'အောက်က လင့်မှာ ဝင်ကြည့်ပြီး ဆော့ဖ်ဝဲသွင်းစရာမလိုဘဲ ချက်ချင်း Typing လေ့ကျင့်နိုင်ပါတယ်။',
    },
    keyTakeaways: [
      'ဆော့ဖ်ဝဲ သွင်းစရာမလိုဘဲ Browser ကနေ Windows, Mac, Linux အားလုံးမှာ အခမဲ့ လေ့ကျင့်နိုင်သည်။',
      'မြန်မာစာ (Unicode) အပြင် English, Japanese နှင့် Korean လက်ကွက် (၄) မျိုးလုံး ပါဝင်သည်။',
      'Beginner, Intermediate, Advanced Level များအပြင် Speed Test နှင့် Typing Game များ ဆော့ရင်း လေ့ကျင့်နိုင်သည်။',
    ],
  },
  {
    id: 'blog-windows-10-home-to-pro',
    slug: 'how-to-upgrade-windows-10-home-to-pro-officially',
    title: 'Windows 10 Home ကနေ Pro ကို ပြောင်းနည်း',
    category: 'Activation Guides',
    author: 'KS Tech Team',
    authorRole: 'License & Tech Advisor',
    publishedAt: 'Dec 10, 2026',
    readTime: '3 min read',
    excerpt:
      'Windows 10 Home ဖြစ်နေတဲ့သူတွေ Pro ကို ပြောင်းချင်တဲ့အခါ Windows အသစ် ပြန်တင်စရာ မလိုပါဘူး။ စက်ထဲက Data တွေလည်း တစ်ခုမှ မပျက်ဘဲ Microsoft ရဲ့ တရားဝင် Activation Settings ကနေ Official Windows 10 Pro Product Key ထည့်သွင်းပြီး အလွယ်တကူ Upgrade ပြုလုပ်နိုင်ပါတယ်။',
    visual: {
      image: IMG_BLOG_WIN10_HOME_TO_PRO,
      imageFit: 'contain',
      monogram: 'W10',
      tagline: 'Home to Pro Upgrade',
      palette: 'cobalt',
      iconKey: 'book',
    },
    sections: [
      {
        heading: 'Windows အသစ်ပြန်တင်စရာမလိုဘဲ Pro သို့ ပြောင်းလဲခြင်း',
        body: 'မိမိကွန်ပျူတာတွင် မူလက Windows 10 Home Edition ပါရှိနေပြီး Group Policy, BitLocker, Remote Desktop သို့မဟုတ် Domain စသည့် Pro Feature များကို အသုံးပြုလိုပါက Windows ကို Format ချပြီး အသစ်ပြန်တင်စရာ လုံးဝမလိုအပ်ပါ။ တရားဝင် Official Windows 10 Pro Product Key တစ်ခုရှိရုံဖြင့် စက်ထဲရှိ ဖိုင်များနှင့် Data များ မပျက်စီးဘဲ မိနစ်ပိုင်းအတွင်း Pro Edition သို့ အဆင့်မြှင့်တင်နိုင်ပါသည်။',
      },
      {
        heading: 'အဆင့် (၁) — အင်တာနက် ချိတ်ဆက်ထားပြီး Data များ စစ်ဆေးပါ',
        body: 'Upgrade မပြုလုပ်မီ မိမိကွန်ပျူတာတွင် အင်တာနက်လိုင်း တည်ငြိမ်စွာ ချိတ်ဆက်ထားရန် လိုအပ်ပါသည်။ ထို့အပြင် Windows Update များ ပုံမှန် Run ထားပြီး Official Windows 10 Pro Retail သို့မဟုတ် Upgrade Product Key ကို အသင့်ပြင်ဆင်ထားပါ။',
      },
      {
        heading: 'အဆင့် (၂) — Activation Settings ကို ဖွင့်ပါ',
        body: `Start Menu မှ Settings (သို့မဟုတ် Windows Key + I) ကို နှိပ်၍ ဖွင့်ပါ။

Settings → Update & Security → Activation အဆင့်ဆင့်သို့ ဝင်ရောက်ပါ။ ထိုနေရာတွင် လက်ရှိ Edition (Windows 10 Home) နှင့် Activation Status ကို မြင်တွေ့ရမည် ဖြစ်ပါသည်။`,
      },
      {
        heading: 'အဆင့် (၃) — Change product key တွင် Official Key ထည့်သွင်းပါ',
        body: `Activation စာမျက်နှာအတွင်းရှိ “Change product key” ကို နှိပ်ပါ။

ပေါ်လာသော Box ထဲတွင် ဝယ်ယူထားသော Official Windows 10 Pro Product Key (စာလုံး ၂၅ လုံး) ကို မှန်ကန်စွာ ရိုက်ထည့် (သို့မဟုတ် Copy/Paste လုပ်) ပြီး Next ကို နှိပ်ပါ။ ထို့နောက် “Start” ကို နှိပ်လိုက်ပါက Windows သည် Pro Edition Feature များကို အလိုအလျောက် Upgrade ပြုလုပ်ပေးမည် ဖြစ်ပါသည်။`,
      },
      {
        heading: 'အဆင့် (၄) — စက် Restart ချပြီး Pro Edition ကို စစ်ဆေးပါ',
        body: `Upgrade Process ပြီးဆုံးပါက ကွန်ပျူတာသည် အလိုအလျောက် Restart ကျသွားပါမည် (သို့မဟုတ် Restart ချပေးပါ)။

စက်ပြန်တက်လာသောအခါ Settings → System → About သို့မဟုတ် Activation တွင် Edition နေရာ၌ “Windows 10 Pro” နှင့် “Windows is activated” ဖြစ်သွားကြောင်း စစ်ဆေးအသုံးပြုနိုင်ပါပြီ။`,
      },
      {
        heading: 'အခမဲ့ ကူညီပြောင်းလဲပေးခြင်း နှင့် Official Key ဝယ်ယူခြင်း',
        body: 'မိမိကိုယ်တိုင် ပြောင်းလဲရန် အခက်အခဲရှိပါက KS Tech Digital Store မှ Official Windows 10 Pro Product Key ဝယ်ယူရုံဖြင့် Remote Support မှတစ်ဆင့် Data မပျက်ဘဲ အခမဲ့ ကူညီပြောင်းလဲ Activate လုပ်ပေးနေပါသည်။',
      },
    ],
    keyTakeaways: [
      'Windows အသစ်ပြန်တင်စရာမလိုဘဲ စက်ထဲက Data များ လုံးဝမပျက်ဘဲ Pro သို့ ပြောင်းလဲနိုင်သည်။',
      'Settings → Update & Security → Activation → Change product key မှတစ်ဆင့် Official Key ဖြင့် အလွယ်တကူ Upgrade လုပ်နိုင်သည်။',
      'KS Tech Digital Store တွင် Official Windows 10 Pro Key ဝယ်ယူပါက အခမဲ့ ကူညီပြောင်းလဲ Activate ပေးပါသည်။',
    ],
  },
  {
    id: 'blog-windows-home-vs-pro',
    slug: 'windows-home-vs-pro-differences',
    title: 'Windows Home နဲ့ Pro ဘာကွာလဲ',
    category: 'Tech Tips',
    author: 'KS Tech Team',
    authorRole: 'License & Tech Advisor',
    publishedAt: 'Dec 09, 2026',
    readTime: '4 min read',
    excerpt:
      'Windows Home နဲ့ Pro က ကွာပါတယ်၊ ဒါပေမယ့် Normal User တစ်ယောက်အနေနဲ့ သုံးတဲ့အခါ Home နဲ့ Pro ရဲ့ ကွာခြားမှုကို တွေ့ရမှာ မဟုတ်ပါဘူး။ တစ်ချို့ Feature တွေမှာ Pro မှာပဲ ရပြီး Home မှာ မရတာတွေ ရှိပါတယ်။ အသေးစိတ်ကို အောက်မှာ ဆက်ဖတ်ပေးပါ။',
    visual: {
      image: IMG_BLOG_WIN_HOME_VS_PRO,
      imageFit: 'contain',
      monogram: 'WIN',
      tagline: 'Windows Home vs Pro',
      palette: 'sky',
      iconKey: 'book',
    },
    sections: [
      {
        heading: 'Windows Edition များအကြောင်း',
        body: `Home နဲ့ Pro ဆိုတာ Edition ကို ဆိုလိုတာပါ၊ Windows မှာ Editions တွေ အများကြီးရှိပါတယ်။ စိတ်ဝင်စားစရာကောင်းတဲ့ Windows Edition များအကြောင်းကို ဖော်ပြပေးလိုက်ပါတယ်။

• Windows Home
• Windows Pro
• Windows Mobile
• Windows Enterprise
• Windows Pro Enterprise
• Windows Enterprise LTSB
• Windows Mobile Enterprise
• Windows Education
• Windows Pro Education
• Window IoT Core

တို့ ဖြစ်ကြပါတယ်၊ အဲဒီထဲကမှာ အသုံးများဆုံး Edition (4) မျိုးကို အသေးစိတ် ဖော်ပြပေးလိုက်ပါတယ်၊`,
      },
      {
        heading: '(1) Windows 10/11 Home',
        body: 'စက်တစ်လုံးကို ဝယ်ယူလိုက်တဲ့အခါမှာ တစ်ခါတည်းပါလာတဲ့ License Windows သည် Home Edition အမျိုးအစားဖြစ်ပါတယ်၊ သူက တကိုယ်ရည်သုံးဖို့အတွက်နဲ့ အိမ်သုံးအတွက် ရည်ရွယ်ပြီးထုတ်ထားတဲ့ Edition ပဲ ဖြစ်ပါတယ်၊ ဒီ Edition မှာဆိုရင် Windows ရဲ့ Feature တွေ အားလုံးပါဝင်ပြီးတော့ Group Policy Management, BitLocker, Remote Desktop, Client Hyper-V စတဲ့ Feature တွေတော့ ပါဝင်ခြင်း မရှိပါဘူး။ License မှာဆိုရင် OEM နဲ့ Retail ဆိုပြီးတော့ (၂) မျိုးအသုံးပြုလို့ရပါတယ်။',
      },
      {
        heading: '(2) Windows 10/11 Pro',
        body: 'ရုံးသုံးအတွက် သင့်လျော်ပြီး လက်ရှိမှာ အသုံးအများဆုံး ဖြစ်နေတဲ့ Edition ပဲ ဖြစ်ပါတယ်၊ Pro Edition မှာဆိုရင် Home Edition မှာ မပါဝင်ခဲ့တဲ့ Group Policy Management, BitLocker, Remote Desktop, Client Hyper-V, Domain စတဲ့ Feature တွေအကုန်လုံး ပါဝင်ပါတယ်၊ License မှာဆိုရင် OEM, Retail, Volume ဆိုပြီးတော့ (၃) မျိုး အသုံးပြုလို့ရပါတယ်။',
      },
      {
        heading: '(3) Windows 10/11 Enterprise',
        body: 'Enterprise Edition သည် Pro ထက် ပိုစုံတဲ့ Feature တွေ ပါဝင်လာပါတယ်၊ Pro မှာ မပါခဲ့တဲ့ Windows To Go Creator, AppLocker, Direct Access, Credential Guard, Device Guard, operating system deployment and comprehensive device and app management. စတဲ့ Feature တွေ ပါဝင်လာပါတယ်၊ ဒါပေမယ့် Enterprise Edition ကို ကွန်ပျူတာတိုင်းမှာ အသုံးမပြုကြပါဘူး၊ စီးပွားရေးလုပ်ငန်းကြီးတွေမှာသာ အသုံးပြုကြပါတယ်၊ License မှာဆိုရင်လည်း Volume License (၁) မျိုးတည်းကိုသာ အသုံးပြုလို့ရပါတယ်။',
      },
      {
        heading: '(4) Windows 10/11 Education',
        body: 'ဒီ Edition ကတော့ ပညာရေး၊ ကျောင်းနဲ့ တက္ကသိုလ်တွေမှာ ဆရာ/မ နဲ့ ကျောင်းသားတွေ အသုံးပြုဖို့ ရည်ရွယ်ပြီး ထုတ်ထားတာဖြစ်ပါတယ်၊ သူ့ရဲ့ Feature တွေကတော့ Enterprise Edition နဲ့ အတူတူပဲ ဖြစ်ပါတယ်။ License မှာ Volume License (၁) မျိုးတည်းကိုသာ အသုံးပြုလို့ရပါတယ်။',
      },
      {
        heading: 'Home မှ Pro သို့မဟုတ် Enterprise သို့ Edition ပြောင်းလဲခြင်း',
        body: `ဒီလောက်ဆိုရင် Windows Edition တွေနဲ့ ပတ်သက်ပြီး နားလည်သဘောပေါက်သွားကြလိမ့်မယ် လို့ မျှော်လင့်ပါတယ်။

ကိုယ့်ရဲ့စက်မှာ Windows Home ဖြစ်နေတယ်၊ အဲဒါကို Pro ဖြစ်ဖြစ်, Enterprise ဖြစ်ဖြစ် ပြောင်းချင်တယ်ဆိုရင်လည်း ရပါတယ်၊ ကျနော်တို့ အခမဲ့ ပြောင်းပေးမှာပါ၊ Windows အသစ်ပြန်တင်စရာမလိုသလို, Data လည်း မပျက်ပါဘူး။ မိမိပြောင်းချင်တဲ့ Edition ရဲ့ Product Key ကိုတော့ ဝယ်ယူဖို့ လိုအပ်ပါတယ်။

Key ဝယ်ယူချင်တယ် ဆိုရင် ကျနော်တို့ကို ဆက်သွယ်လို့ရပါတယ်။

ကျေးဇူးတင်ပါတယ်၊`,
      },
    ],
    keyTakeaways: [
      'Windows Home သည် တကိုယ်ရည်နှင့် အိမ်သုံးအတွက်ဖြစ်ပြီး OEM နှင့် Retail License (၂) မျိုး အသုံးပြုနိုင်သည်။',
      'Windows Pro တွင် Group Policy Management, BitLocker, Remote Desktop, Client Hyper-V နှင့် Domain Feature များ ပါဝင်သည်။',
      'Windows Home မှ Pro သို့မဟုတ် Enterprise သို့ Windows အသစ်ပြန်တင်စရာမလိုဘဲ Data မပျက်ဘဲ အခမဲ့ပြောင်းပေးပါသည် (Product Key ဝယ်ယူရန်သာ လိုအပ်ပါသည်)။',
    ],
  },
  {
    id: 'blog-adobe-activate',
    slug: 'activate-adobe-creative-cloud-safely-two-devices',
    title: 'How to Activate Adobe Creative Cloud Official Safely on 2 Devices',
    category: 'Activation Guides',
    author: 'Kyaw Zin Htet',
    authorRole: 'License Specialist',
    publishedAt: 'Dec 05, 2026',
    readTime: '4 min read',
    excerpt:
      'Step-by-step guide to switching from trial or legacy profiles to an official Adobe email invite without losing your Photoshop actions, presets, or Premiere workspaces.',
    visual: {
      image: IMG_BLOG_WORKSPACE,
      monogram: '01',
      tagline: 'Activation Guide',
      palette: 'indigo',
      iconKey: 'book',
    },
    sections: [
      {
        heading: '1. Back Up Your Local Presets Before Switching Profiles',
        body: 'Before accepting a new official Adobe Team invitation, export your custom Photoshop actions (.ATN) and Lightroom user presets. While Adobe keeps local files untouched on your disk, taking two minutes to back up your creative preferences ensures zero workflow disruption.',
      },
      {
        heading: '2. Accept the Invitation Directly on Your Own Email',
        body: 'Once KS Tech sends your official Adobe invitation, open the email from Adobe and sign in using your existing Adobe ID password. You will immediately see your active profile appear inside the Creative Cloud Desktop top-right avatar menu.',
      },
      {
        heading: '3. Using Up to 2 Devices Seamlessly',
        body: 'Your official license lets you stay signed in on two active workstations simultaneously — for example, your studio Windows PC and your MacBook Pro for on-location shoots. If you ever log in on a third machine, Adobe simply prompts you to sign out one previous device in one click.',
      },
    ],
    keyTakeaways: [
      'Always uninstall modified/cracked Adobe patch files before installing official Creative Cloud.',
      'Enable World-Ready Layout in Photoshop Preferences for crisp Myanmar Unicode text.',
      'Your Generative Fill AI credits refresh automatically every month on official plans.',
    ],
  },
  {
    id: 'blog-evoto-workflow',
    slug: 'evoto-ai-vs-traditional-retouching-wedding-workflow',
    title: 'Evoto AI vs Traditional Retouching: Cutting Wedding Delivery Time by 70%',
    category: 'AI Workflows',
    author: 'Su Myat Noe',
    authorRole: 'Senior Retoucher',
    publishedAt: 'Dec 02, 2026',
    readTime: '5 min read',
    excerpt:
      'How Yangon wedding studios combine Evoto AI batch presets with Retouch4Me plugins to deliver 400+ polished bridal portraits in a single afternoon.',
    visual: {
      image: IMG_AI_RETOUCH,
      monogram: '02',
      tagline: 'AI Studio Workflow',
      palette: 'sky',
      iconKey: 'sparkles',
    },
    sections: [
      {
        heading: 'Why Export-Based Credits Beat Hourly Fatigue',
        body: 'With Evoto AI, every adjustment you test — skin frequency separation, stray hair cleanup, teeth brightening, and dress de-wrinkling — is completely free to preview. Credits are only deducted when you export the final high-resolution JPG or TIFF.',
      },
      {
        heading: 'Building a Reusable Bridal Skin Preset',
        body: 'Keep Frequency Separation around 45–55% rather than maxing out sliders. Over-smoothing strips natural pores; pairing subtle blemish removal with 20% facial contour keeps portraits magazine-grade and authentic under studio flash.',
      },
      {
        heading: 'Batch Syncing Across 300+ Reception Photos',
        body: 'Once your hero frame looks balanced, save it as a Studio Preset and sync across the entire ceremony set. Review group shots quickly to ensure children and elders keep natural expressions before running batch export.',
      },
    ],
    keyTakeaways: [
      'Preview unlimited adjustments in Evoto AI — pay only when exporting.',
      'Keep Frequency Separation under 60% to preserve realistic skin texture.',
      'Combine with Retouch4Me Dodge & Burn for hero album cover spreads.',
    ],
  },
  {
    id: 'blog-retouch4me-m-series',
    slug: 'installing-retouch4me-plugins-apple-silicon-photoshop',
    title: 'Setting Up Retouch4Me Plugins on Apple Silicon Mac & Windows RTX',
    category: 'Photography',
    author: 'Min Khant',
    authorRole: 'Technical Support',
    publishedAt: 'Nov 28, 2026',
    readTime: '4 min read',
    excerpt:
      'Optimize GPU acceleration and build one-click Photoshop Actions using Retouch4Me Heal, SkinMask, and Dodge & Burn for rapid studio processing.',
    visual: {
      monogram: '03',
      tagline: 'Plugin Mastery',
      palette: 'violet',
      iconKey: 'wand',
    },
    sections: [
      {
        heading: 'Native Apple Silicon Speed Without Rosetta',
        body: 'Modern Retouch4Me installers run natively on M1, M2, M3, and M4 Macs. Verify inside macOS Activity Monitor that Photoshop is not checked for "Open using Rosetta" so Neural Engine & Metal GPU acceleration run at full speed.',
      },
      {
        heading: 'Chaining Heal + Dodge & Burn Into One Action',
        body: 'Create a Photoshop Action that duplicates your background layer, runs Retouch4Me Heal on a Soft Light layer, then triggers Dodge & Burn at 95% blend. Assign it to Function Key F2 to retouch entire portrait batches in seconds.',
      },
    ],
    keyTakeaways: [
      'Run Photoshop natively on Apple Silicon for 2.5x faster plugin processing.',
      'Always enable "Make Soft Light Layer" inside Retouch4Me settings for non-destructive edits.',
    ],
  },
  {
    id: 'blog-cloud-storage',
    slug: 'choosing-cloud-storage-google-one-vs-adobe-cloud',
    title: 'Google One 2TB vs Adobe Cloud: Which Backup Strategy Fits Creators?',
    category: 'Tech Tips',
    author: 'Htet Aung',
    authorRole: 'Systems Advisor',
    publishedAt: 'Nov 24, 2026',
    readTime: '3 min read',
    excerpt:
      'Compare sync speeds, client gallery sharing, and annual MMK cost per terabyte to build a rock-solid 3-2-1 backup system for your creative projects.',
    visual: {
      monogram: '04',
      tagline: 'Cloud Architecture',
      palette: 'cobalt',
      iconKey: 'cloud',
    },
    sections: [
      {
        heading: 'Understanding Active Sync vs Archive Storage',
        body: 'Adobe Creative Cloud shines for live Photoshop PSDs, Lightroom smart previews, and synced fonts across your desktop and iPad. Google One 2TB, however, gives you far more breathing room for client JPG delivery folders, phone photo libraries, and long-term project archives.',
      },
      {
        heading: 'The Ideal Hybrid Studio Stack',
        body: 'Keep active editing files on an external USB-C drive and Adobe Cloud, then mirror delivered client galleries to Google One 2TB. That way clients can download seamlessly from Drive links on any device in Myanmar.',
      },
    ],
    keyTakeaways: [
      'Use Adobe Cloud for live project libraries and cross-device Lightroom edits.',
      'Use Google One 2TB for client delivery links and full-resolution phone backups.',
    ],
  },
  {
    id: 'blog-capcut-pro-guide',
    slug: 'capcut-pro-ai-subtitles-color-grading-guide',
    title: 'CapCut Pro AI Subtitles & Cinematic Color Grading Workflow',
    category: 'AI Workflows',
    author: 'May Thandar',
    authorRole: 'Video Producer',
    publishedAt: 'Nov 19, 2026',
    readTime: '5 min read',
    excerpt:
      'Turn raw smartphone and mirrorless clips into crisp 4K vertical reels using CapCut Pro’s Vocal Isolation, Custom .CUBE LUTs, and keyframe easing.',
    visual: {
      monogram: '05',
      tagline: 'Video Editing',
      palette: 'cyan',
      iconKey: 'video',
    },
    sections: [
      {
        heading: 'Clean Audio First With AI Vocal Isolation',
        body: 'Viewers forgive slight camera shake long before harsh café background noise. Turn on CapCut Pro Voice Isolation at 80% strength and apply Loudness Normalization to -14 LUFS so your voice cuts through cleanly on phone speakers.',
      },
      {
        heading: 'Applying Custom .CUBE LUTs Without Crushing Shadows',
        body: 'Import KS Tech’s free Cinematic Portrait LUT pack under Adjustment → LUT. Keep intensity near 55%, then lift Shadows +8 and add a subtle +6 Sharpen pass for crisp social compression.',
      },
    ],
    keyTakeaways: [
      'Normalize dialogue to -14 LUFS for consistent playback across TikTok and Reels.',
      'Pair custom .CUBE LUTs with 4K 60fps export even for 1080p social uploads to get higher bitrate.',
    ],
  },
  {
    id: 'blog-ipad-creative',
    slug: 'ipad-pro-creative-setup-procreate-dreams-tips',
    title: 'iPad Pro Creative Setup: Procreate, Lightroom & Apple Pencil Pro Tips',
    category: 'Photography',
    author: 'Su Myat Noe',
    authorRole: 'Senior Retoucher',
    publishedAt: 'Nov 14, 2026',
    readTime: '4 min read',
    excerpt:
      'Configure your iPad as a true portable studio for culling RAW shoots on-location and creating fluid 2D motion titles in Procreate Dreams.',
    visual: {
      monogram: '06',
      tagline: 'iPad Studio',
      palette: 'lavender',
      iconKey: 'tablet',
    },
    sections: [
      {
        heading: 'Direct USB-C RAW Import Into Lightroom Mobile',
        body: 'Plug your camera SD reader or SanDisk Dual Drive directly into your iPad’s USB-C port. Import picks straight into Lightroom Mobile, apply your signature preset, and show clients polished proofs before leaving the venue.',
      },
      {
        heading: 'Animating Handwritten Titles in Procreate Dreams',
        body: 'Draw custom Myanmar or English brush lettering in Procreate, drag the layered artwork straight into Procreate Dreams, and record live Performing keyframes for effortless organic reveal animations.',
      },
    ],
    keyTakeaways: [
      'Enable Reference Mode on OLED iPad Pro displays for accurate print colors.',
      'Use QuickMenu gestures on Apple Pencil to cut illustration time in half.',
    ],
  },
  {
    id: 'blog-official-vs-crack',
    slug: 'avoiding-cracked-software-risks-official-licenses',
    title: 'Why Official Licenses Save Studios Time, Data & Client Trust',
    category: 'Tech Tips',
    author: 'Kyaw Zin Htet',
    authorRole: 'License Specialist',
    publishedAt: 'Nov 09, 2026',
    readTime: '4 min read',
    excerpt:
      'Hidden info-stealer malware, mid-render crashes, and locked cloud AI tools cost far more than an official monthly license. Here is what studio owners should know.',
    visual: {
      image: IMG_CREATIVE_SUITE,
      monogram: '07',
      tagline: 'Security & Trust',
      palette: 'indigo',
      iconKey: 'layers',
    },
    sections: [
      {
        heading: 'The Real Cost of Mid-Deadline Crashes',
        body: 'Modified installers routinely disable GPU acceleration libraries and break whenever macOS or Windows ships a security update. Losing an afternoon of wedding video exports or corrupting a client project file quickly costs more than a full year of genuine software.',
      },
      {
        heading: 'Unlocking Cloud AI Features That Never Work Offline',
        body: 'Modern flagship tools — Adobe Generative Fill, AI Denoise, ChatGPT Plus, and Canva Magic Studio — run on secure cloud GPUs that require an authenticated official account.',
      },
    ],
    keyTakeaways: [
      'Official licenses protect your studio bank accounts and client drives from trojanized patches.',
      'Cloud AI tools cut repetitive editing hours in half, paying for themselves on the first project.',
    ],
  },
  {
    id: 'blog-meitu-credits',
    slug: 'meitu-yunxiu-credit-management-high-volume-studios',
    title: 'Meitu YunXiu Credit Management Tips for High-Volume Photo Studios',
    category: 'AI Workflows',
    author: 'Su Myat Noe',
    authorRole: 'Senior Retoucher',
    publishedAt: 'Nov 04, 2026',
    readTime: '3 min read',
    excerpt:
      'Smart culling habits and preset templates that stretch every 600-image Meitu YunXiu studio package across dozens of profitable portrait sessions.',
    visual: {
      monogram: '08',
      tagline: 'Studio Efficiency',
      palette: 'violet',
      iconKey: 'sparkles',
    },
    sections: [
      {
        heading: 'Cull Before Exporting to Protect Your Quota',
        body: 'Always cull blinks and duplicates in Photo Mechanic or Lightroom before importing selects into Meitu YunXiu. Only send client-approved keeper shots to final export so every single image credit generates revenue.',
      },
      {
        heading: 'Saving Separate Presets for Indoor Flash vs Outdoor Sunlight',
        body: 'Studio strobes need lighter skin contrast correction than harsh afternoon sun. Maintaining two dedicated Meitu presets prevents re-exporting photos twice.',
      },
    ],
    keyTakeaways: [
      'Cull strictly first — never waste credits on unapproved test shots.',
      'Re-exporting the exact same unchanged photo within a session avoids unnecessary waste when organized properly.',
    ],
  },
  {
    id: 'blog-usbc-storage',
    slug: 'fast-media-offloading-usbc-flash-drives-vs-ssd',
    title: 'Fast Media Offloading: Choosing Between USB-C Dual Drives & NVMe SSDs',
    category: 'Tech Tips',
    author: 'Htet Aung',
    authorRole: 'Systems Advisor',
    publishedAt: 'Oct 29, 2026',
    readTime: '4 min read',
    excerpt:
      'Understand sustained write speeds, exFAT formatting, and thermal throttling so your 4K ProRes clips and RAW photos transfer safely between iPhone, Mac, and PC.',
    visual: {
      image: IMG_STORAGE_GADGET,
      monogram: '09',
      tagline: 'Storage Hardware',
      palette: 'sky',
      iconKey: 'harddrive',
    },
    sections: [
      {
        heading: 'When a Dual USB-C / USB-A Drive Wins',
        body: 'For daily handoffs between iPhone 16 Pro, iPad, MacBook, and older Windows studio desktops without hunting for dongles, an all-metal 400MB/s SanDisk Dual Ultra Drive Luxe is unbeatable in pocketability and durability.',
      },
      {
        heading: 'Format as exFAT for Effortless Mac & Windows Sharing',
        body: 'Formatting your drive in exFAT with 128KB allocation units allows seamless read/write compatibility across macOS, Windows 11, and iPadOS without 4GB single-file limits.',
      },
    ],
    keyTakeaways: [
      'Always eject drives safely before unplugging to prevent exFAT directory corruption.',
      'Verify genuine SanDisk serials to avoid slow counterfeit flash memory.',
    ],
  },
  {
    id: 'blog-canva-brandkit',
    slug: 'canva-pro-brand-kit-workflow-myanmar-designers',
    title: 'Canva Pro Brand Kit Workflow for Myanmar Freelance Designers',
    category: 'Activation Guides',
    author: 'May Thandar',
    authorRole: 'Video Producer',
    publishedAt: 'Oct 22, 2026',
    readTime: '4 min read',
    excerpt:
      'Set up custom Myanmar Unicode fonts, reusable client color palettes, and Magic Resize templates in Canva Pro to triple your weekly social media output.',
    visual: {
      image: IMG_AUDIO_DESIGN,
      monogram: '10',
      tagline: 'Design Systems',
      palette: 'cobalt',
      iconKey: 'palette',
    },
    sections: [
      {
        heading: 'Uploading Custom Myanmar Fonts Into Brand Kit',
        body: 'Inside Canva Pro Brand Hub, upload clean Unicode .OTF or .TTF fonts (such as our free KS Tech Myanmar Creator Font Pack). Once uploaded, every team member can apply consistent brand typography across Facebook carousels and Instagram Stories in one click.',
      },
      {
        heading: 'Turning One Master Poster Into 5 Platforms Instantly',
        body: 'Design your master campaign key visual in 4:5 portrait first, then use Magic Switch to generate Facebook Covers, Story 9:16 cuts, and YouTube thumbnails automatically while locking logo margins.',
      },
    ],
    keyTakeaways: [
      'Upload Unicode-compliant .TTF fonts to avoid broken Myanmar vowels on mobile.',
      'Organize client logos, hex palettes, and templates inside separate Brand Kits.',
    ],
  },
];

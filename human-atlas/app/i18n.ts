// Persian (fa) dictionary for every user-visible string in the interface.
// Anatomical term translations live in anatomy-fa.ts; this file holds UI copy.
export const fa = {
  siteTitle: 'اطلس انسان',
  siteSubtitle: 'مدل سه‌بعدی',
  eyebrow: 'آناتومی تعاملی',
  statsStructures: 'ساختار',
  statsSystems: 'دستگاه بدن',
  statsTriangles: 'مثلث',
  // Top actions
  about: 'درباره',
  aboutTitle: 'درباره اطلس انسان',
  // Search
  searchTitle: 'یافتن ساختار',
  searchPlaceholder: 'جست‌وجو… (مثلاً قلب یا Heart)',
  searchHint: 'با نام فارسی یا انگلیسی هر ساختار بدن جست‌وجو کنید؛ سپس نتیجه را برگزینید تا در مدل سه‌بعدی نمایان شود.',
  searchNoResults: 'نتیجه‌ای یافت نشد',
  // Systems panel
  systemsPanelTitle: 'دستگاه‌های بدن',
  systemsPanelCount: (n: number) => `${n} ساختار`,
  presetAll: 'همه',
  presetSkeleton: 'اسکلت',
  presetOrgans: 'اندام‌ها',
  presetNone: 'هیچ',
  showAll: 'نمایش همه',
  hideAll: 'پنهان‌کردن همه',
  // View controls
  viewFront: 'نما از جلو',
  viewBack: 'نما از پشت',
  viewSide: 'نما از پهلو',
  zoomIn: 'بزرگ‌نمایی',
  zoomOut: 'کوچک‌نمایی',
  resetView: 'بازنشانی نما',
  // Bottom dock
  explode: 'انفکاک اجزا',
  explodeLabel: 'انفکاک اجزای بدن',
  darkMode: 'تم تاریک',
  lightMode: 'تم روشن',
  explodePercent: 'درصد',
  explodeMin: 'مونتاژشده',
  explodeMax: 'تک‌تک اجزا',
  reset: 'بازنشانی',
  // Scene caption / footer
  sceneLabel: 'آناتومی تعاملی انسان. برای چرخش بکشید، با دو انگشت یا اسکرول بزرگ‌نمایی کنید و برای بررسی روی یک ساختار ضربه بزنید.',
  sceneCaption: 'بچرخانید • بزرگ‌نمایی کنید • ساختاری را لمس کنید',
  footerSource: 'منبع داده',
  footerLicense: 'پروانه CC BY',
  // Detail sheet
  detailSystem: 'دستگاه',
  detailPieces: 'بخش‌ها',
  detailPiecesUnit: (n: number) => `${n} بخش`,
  isolate: 'جداسازی',
  isolateActive: 'پایان جداسازی',
  focus: 'نمایش در مدل',
  closeDetails: 'بستن',
  detailLatinName: 'نام لاتین',
  detailNotDescribed: 'توضیح تخصصی برای این ساختار ثبت نشده است.',
  // About sheet
  aboutIntro: 'یک اطلس تعاملی از بدن انسان. ساختارهای نام‌دار را بررسی کنید، دستگاه‌های بدن را آشکار یا پنهان کنید و هر بخش را در سه بعد واکاوی کنید.',
  aboutHowTitle: 'راهنمای استفاده',
  aboutHowOrbit: 'چرخش: با کشیدن ماوس یا انگشت روی صحنه، مدل می‌چرخد.',
  aboutHowZoom: 'بزرگ‌نمایی: با چرخ ماوس یا حرکت دو انگشتی (Pinch).',
  aboutHowPan: 'جابه‌جایی: با کشیدن با دو انگشت یا کلید راست ماوس.',
  aboutHowSelect: 'انتخاب: روی هر ساختار در مدل کلیک یا ضربه بزنید تا جزئیات آن نمایش داده شود.',
  aboutHowSearch: 'جست‌وجو: با نام فارسی یا انگلیسی ساختارها (مثلاً «استخوان ران» یا Femur).',
  aboutDataTitle: 'داده‌های آناتومی',
  aboutDataBody: 'مدل سه‌بعدی و نام‌گذاری ساختارها بر پایه واژه‌نامه FMA (Foundational Model of Anatomy) است. نام لاتین هر ساختار در پنل جزئیات حفظ شده است.',
  aboutAttribution: 'ساخته‌شده با Three.js و React',
  // Loading / errors
  loadingTitle: 'در حال بارگذاری مدل سه‌بعدی…',
  loadingPercent: (n: number) => `${n}٪`,
  errorGeneric: 'بارگذاری آناتومی ممکن نشد. اتصال اینترنت خود را بررسی کنید و دوباره تلاش کنید.',
  errorViewer: 'مرورگر شما نتوانست نمای سه‌بعدی را اجرا کند. لطفاً از مرورگر به‌روزتر استفاده کنید یا صفحه را دوباره بارگذاری کنید.',
  errorContextLost: 'نشست سه‌بعدی توسط دستگاه شما متوقف شد. برای ادامه صفحه را دوباره بارگذاری کنید.',
  errorIncomplete: 'فایل آناتومی به‌طور کامل بارگذاری نشد. لطفاً صفحه را دوباره بارگذاری کنید.',
  retry: 'تلاش دوباره',
  // Hover tooltip
  hoverTooltipLabel: 'برای جزئیات کلیک کنید',
} as const;

export type FaKey = keyof typeof fa;
export const t = fa;

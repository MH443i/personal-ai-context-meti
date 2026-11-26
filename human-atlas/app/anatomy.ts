import {translateAnatomy} from './anatomy-fa.ts';
export type SystemId = 'skeletal'|'muscular'|'arterial'|'venous'|'nervous'|'digestive'|'respiratory'|'urinary'|'reproductive'|'lymphatic'|'endocrine'|'integumentary'|'connective'|'sensory'|'cardiac';
// `name` is the Persian display name; `latin` keeps the scientific term visible
// next to it in the systems panel.
export const SYSTEMS: {id:SystemId;name:string;latin:string;color:string;description:string}[] = [
 {id:'skeletal',name:'دستگاه اسکلتی',latin:'Skeletal system',color:'#e2d9ba',description:'استخوان‌ها اسکلت نگهدارنده بدن را می‌سازند، اندام‌ها را محافظت می‌کنند و نقطه اتصال عضلات هستند. بافت داخلی آن‌ها نیز مواد معدنی را ذخیره و گلبول‌سازی می‌کند.'},
 {id:'muscular',name:'دستگاه عضلانی',latin:'Muscular system',color:'#a85b50',description:'عضلات اسکلتی با کشیدن نقطه اتصال‌های خود حرکت ایجاد می‌کنند. آن‌ها همراه با تاندون‌ها مفاصل را جابه‌جا می‌کنند، وضعیت بدن را پایدار نگه می‌دارند و گرما تولید می‌کنند.'},
 {id:'cardiac',name:'دستگاه قلبی‌عروقی',latin:'Cardiovascular system',color:'#b96760',description:'قلب پمپ عضلانی با چهار حفره است. دریچه‌های آن خون را در مسیرهای ریوی و بزرگ (سیستمیک) به جلو هدایت می‌کنند.'},
 {id:'sensory',name:'دستگاه حسی',latin:'Sensory organs',color:'#b0c8ce',description:'این ساختارها حواس ویژه مانند بینایی، شنوایی و تعادل را ممکن می‌کنند. بافت‌های تخصصی آن‌ها محرک‌ها را دریافت و همراه دستگاه عصبی اطلاعات را منتقل می‌کنند.'},
 {id:'arterial',name:'شریان‌ها',latin:'Arteries',color:'#c05245',description:'قلب خون را در گردش خون به حرکت درمی‌آورد. شریان‌ها خون را از قلب به سمت بافت‌ها و در مسیر ریوی به سمت ریه‌ها می‌برند.'},
 {id:'venous',name:'وریدها',latin:'Veins',color:'#527c9f',description:'وریدها خون را به قلب بازمی‌گردانند. شبکه‌های سطحی و عمقی خون را از بافت‌ها جمع می‌کنند و وریدهای ریوی خون اکسیژن‌دار را از ریه‌ها برمی‌گردانند.'},
 {id:'nervous',name:'دستگاه عصبی',latin:'Nervous system',color:'#d8b565',description:'مغز، نخاع و اعصاب محیطی سیگنال‌ها را حمل و پردازش می‌کنند. این دستگاه حسی، حرکت، هماهنگی و تنظیم خودکار کارکردهای بدن را پشتیبانی می‌کند.'},
 {id:'respiratory',name:'دستگاه تنفسی',latin:'Respiratory system',color:'#b98991',description:'مجراهای هوایی هوا را به ریه‌ها هدایت می‌کنند؛ جایی که اکسیژن و دی‌اکسیدکربن میان هوا و خون جابه‌جا می‌شود. تنفس به تغییر فشار حاصل از عضلات تنفسی وابسته است.'},
 {id:'digestive',name:'دستگاه گوارش',latin:'Digestive system',color:'#b8916b',description:'لوله گوارش غذا را تجزیه، مواد مغذی و آب را جذب و پسماند را به جلو می‌راند. اندام‌های جنبی صفرا و آنزیم‌های گوارشی ترشح می‌کنند.'},
 {id:'urinary',name:'دستگاه ادراری',latin:'Urinary system',color:'#b47961',description:'کلیه‌ها خون را تصفیه و تعادل مایعات، الکترولیت‌ها و اسید و باز بدن را تنظیم می‌کنند. ادرار از طریق میزنای‌ها به مثانه می‌رود و از پیشابراه دفع می‌شود.'},
 {id:'lymphatic',name:'دستگاه لنفاوی',latin:'Lymphatic system',color:'#879f7c',description:'عروق لنفاوی مایع اضافی بافت را به گردش خون بازمی‌گردانند. گره‌های لنفاوی و اندام‌های لنفاوی دیگر از پاسخ‌های ایمنی پشتیبانی می‌کنند.'},
 {id:'endocrine',name:'دستگاه درون‌ریز',latin:'Endocrine system',color:'#c5a09a',description:'اندام‌های درون‌ریز هورمون‌ها را به خون ترشح می‌کنند تا فرایندهایی مانند متابولیسم، رشد، پاسخ به استرس و تولیدمثل را هماهنگ کنند.'},
 {id:'reproductive',name:'دستگاه تولیدمثل',latin:'Reproductive system',color:'#bda098',description:'ساختارهای تولیدمثل نر نمایان‌شده در این مدل در تولید، بلوغ و انتقال اسپرم و ترشح هورمون‌های جنسی نقش دارند.'},
 {id:'integumentary',name:'دستگاه پوششی',latin:'Integumentary system',color:'#ba9b7d',description:'سطح بدن مرجع کالبدشکافی بیرونی است. دستگاه پوششی سد محافظ می‌سازد و در حواس و تنظیم دما نقش دارد.'},
 {id:'connective',name:'بافت همبند',latin:'Connective tissue',color:'#aec3bb',description:'غضروف‌ها، رباط‌ها و سایر بافت‌های همبند ساختارها را پشتیبانی، اتصال و جدا می‌کنند. نقش آن‌ها شامل پایدارسازی مفاصل و توزیع بارهای مکانیکی است.'},
];
export interface Part {id:string;name:string;conceptId:string;system:SystemId;chunk:number;positions:number;normals:number;indices:number;vertexCount:number;indexCount:number;bounds:[number[],number[]]}
export interface Concept {id:string;name:string;elements:string[]}
export interface Atlas {version:string;sex?:'male';source?:string;scope?:string;parts:Part[];concepts:Concept[];chunks:{url:string;bytes:number;gzip?:string;gzipBytes?:number}[];triangles:number}
export type View = 'three-quarter'|'front'|'back'|'side';
export interface SceneState {inspectorOpen?:boolean;explode:number;visible:SystemId[];selected:string[];isolate:boolean;view:View;rotate:boolean;reset:number;dark?:boolean}
export const DEFAULT_VISIBLE:SystemId[] = ['cardiac','sensory','skeletal','muscular','arterial','venous','nervous','respiratory','digestive','urinary','lymphatic','endocrine','reproductive','connective'];
// Persian explanations for the major organs, keyed by the original Latin name.
// The Latin key set is unchanged; callers keep using the same keys.
export const EXPLANATIONS:Record<string,string> = {
 'heart':'قلب پمپ عضلانی قفسه سینه است. سمت راست آن خون را به ریه‌ها می‌فرستد و سمت چپ آن خون را در گردش بزرگ بدن جریان می‌دهد.',
 'liver':'کبد اندامی بزرگ در زیر سمت راست پرده دیافراگم است. مواد مغذی جذب‌شده را پردازش، صفرا را تولید و بسیاری از پروتئین‌های خون را می‌سازد.',
 'brain':'مغز اندام مرکزی دستگاه عصبی است. نواحی به‌هم‌پیوسته آن ادراک، حرکت، حافظه، زبان و تنظیم کارکردهای بدن را ممکن می‌کنند.',
 'stomach':'معده حفره عضلانی میان مری و روده باریک است. غذا را با اسید و آنزیم‌ها ذخیره و مخلوط می‌کند و سپس به دوازدهه می‌فرستد.',
 'spleen':'طحال اندامی لنفاوی در بالای سمت چپ شکم است. خون را تصفیه می‌کند، گلبول‌های پیر را حذف و در پاسخ‌های ایمنی شرکت می‌کند.',
 'pancreas':'لوزالمعده اندامی شکمی با نقش گوارشی و درون‌ریز است. آنزیم‌های گوارشی به روده باریک می‌فرستد و هورمون‌هایی مانند انسولین و گلوکاگون ترشح می‌کند.',
 'urinary bladder':'مثانه مخزنی عضلانی در لگن است که ادرار رسیده از کلیه‌ها را از طریق میزنای‌ها ذخیره می‌کند.',
 'trachea':'نای مجرای اصلی هوایی میان حنجره و نایژه‌ها است. حلقه‌های غضروفی آن راه تنفسی را هنگام تنفس باز نگه می‌دارند.',
 'diaphragm':'پرده دیافراگم عضله پهناوری است که سینه و شکم را از هم جدا می‌کند. با انقباض خود حجم قفسه سینه را افزایش می‌دهد و به ورود هوا به ریه‌ها کمک می‌کند.',
};
export function explanation(name:string,system:SystemId){return EXPLANATIONS[name.toLowerCase()] ?? SYSTEMS.find(s=>s.id===system)?.description ?? '';}
// Persian display name for any original Latin part/concept name. The original
// name always stays available (callers show it as the scientific label).
export function faName(original:string):string{return translateAnatomy(original);}

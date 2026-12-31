// Shared wording for the Arabic section at /ar/. These pages are written for readers in
// Saudi Arabia and are not translations of the English pages.
import { pageMeta, whatsappLink } from "@/lib/site";

export const arNav = [
  { name: "الرئيسية", href: "/ar/" },
  { name: "دكتوراه إدارة الأعمال", href: "/ar/dba/" },
  { name: "للمؤسسات", href: "/ar/institutions/" },
  { name: "الأسئلة وقواعد المملكة", href: "/ar/questions/" },
  { name: "تواصل معنا", href: "/ar/contact/" },
];

/** WhatsApp link with an Arabic message. The English line tells BIPE staff what it is about. */
export const askInArabic = (topic: string, english: string) =>
  `${whatsappLink}?text=${encodeURIComponent(`السلام عليكم، أرغب في معرفة المزيد عن ${topic}.\n\n(Arabic website: ${english})`)}`;

export function arMeta(title: string, description: string, path: string) {
  const meta = pageMeta(title, description, path);
  return { ...meta, openGraph: { ...meta.openGraph, locale: "ar_SA" } };
}

// Official sources for the Saudi rules. Checked in December 2026. Check them again
// before changing the wording, and update `rulesChecked`.
export const rulesChecked = "ديسمبر 2026";
export const saudiSources = [
  { name: "وزارة التعليم: ملخص شروط وضوابط معادلة الشهادات الجامعية", href: "https://eqs.moe.gov.sa/app/content/docs/RulesAndRegulationsSummary.pdf" },
  { name: "وزارة التعليم: لائحة لجنة معادلة الشهادات الجامعية وقواعدها التنفيذية", href: "https://departments.moe.gov.sa/EducationAffairsAgency/RelatedDepartments/offsetcertificates/System-Equation/Pages/default.aspx" },
  { name: "مجلس شؤون الجامعات: لائحة فروع الجامعات الأجنبية (بالإنجليزية)", href: "https://cua.gov.sa/wp-content/uploads/2024/06/Statute-Regulating-Foreign-Universities-Branches.pdf" },
  { name: "هيئة الخبراء: تنظيم المركز الوطني للتعليم الإلكتروني", href: "https://laws.boe.gov.sa/BoeLaws/Laws/LawDetails/8ed6aa8c-707c-4987-9c56-a9eb013b8d6f/1" },
];

export const saudiRules = [
  {
    title: "من يقرر المعادلة؟",
    text: "معادلة الشهادات الصادرة من خارج المملكة قرار يعود إلى وزارة التعليم. ولا يمكن لـ BIPE أو للجهة المانحة أو لأي جهة تعليمية أخرى أن تضمنها لك.",
  },
  {
    title: "الدراسة عن بُعد",
    text: "يذكر الملخص المنشور من الوزارة «الدراسة بواسطة التعليم عن بعد» ضمن أنماط الدراسة التي لا تُعادل شهاداتها. وهذا البرنامج يُدرَّس حالياً عبر الإنترنت بالكامل، فلا تلتحق به على أساس أن شهادته ستُعادل في المملكة.",
  },
  {
    title: "الدراسة الحضورية داخل المملكة",
    text: "يذكر الملخص نفسه الدراسة في مراكز أو فروع تقع خارج بلد الجامعة الأم، والدراسة عن طريق اتفاقيات مع مراكز ومعاهد التدريب. لذلك فإن تقديم البرنامج حضورياً في المملكة، إن حدث مستقبلاً، لا يعني تلقائياً معادلة الشهادة.",
  },
  {
    title: "الانتظام والإقامة",
    text: "الأصل لدى الوزارة أن تكون الدراسة بالانتظام والتفرغ والإقامة في بلد الدراسة. ويُشترط لمرحلة الدكتوراه ما لا يقل عن عام دراسي واحد بعد الماجستير.",
  },
  {
    title: "الجامعات الموصى بها والموافقة المسبقة",
    text: "تنظر الوزارة في وجود المؤسسة والبرنامج ضمن قائمتها الموصى بها. ويحتاج من يدرس على حسابه الخاص إلى موافقة مسبقة منها، ولا تُعد هذه الموافقة التزاماً بالمعادلة بعد التخرج.",
  },
  {
    title: "الترخيص داخل المملكة",
    text: "لا يجوز لفرع جامعة أجنبية أن يبدأ عمله في المملكة قبل صدور ترخيصه. ويمنح المركز الوطني للتعليم الإلكتروني التراخيص للجهات التي تقدم برامج تعليم إلكتروني بشهادات معتمدة.",
  },
];

export const studyMode = "الدراسة المتاحة حالياً هي عبر الإنترنت فقط، وباللغة الإنجليزية. ولا يُقدَّم البرنامج حضورياً في المملكة.";

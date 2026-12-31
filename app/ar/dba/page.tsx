import Link from "next/link";
import type { ReactNode } from "react";
import ArNextStep from "@/components/ar/NextStep";
import { arMeta, askInArabic, studyMode } from "@/lib/ar";

export const metadata = arMeta(
  "دكتوراه إدارة الأعمال (DBA) عبر الإنترنت | BIPE",
  "شروط القبول والمدة والمقررات ومجالات البحث في برنامج دكتوراه إدارة الأعمال، الممنوح من Euro American Institute في مالطا والمُدرَّس بالإنجليزية.",
  "/ar/dba/",
);

// Programme facts come from lib/programmes/dba.ts. Change both together.
const facts = [
  ["المستوى", "الثامن (EQF/MQF)، دكتوراه"],
  ["المدة", "3 إلى 3.5 سنوات بدوام كامل، أو 6 إلى 7 سنوات بدوام جزئي"],
  ["نمط الدراسة", "عبر الإنترنت بالكامل"],
  ["لغة الدراسة", "الإنجليزية"],
];

const modules = [
  ["Strategic Financial Management", "الإدارة المالية الاستراتيجية", "10"],
  ["Entrepreneurship and Innovation", "ريادة الأعمال والابتكار", "10"],
  ["Strategic Marketing", "التسويق الاستراتيجي", "10"],
  ["Globalisation and Corporate Governance", "العولمة وحوكمة الشركات", "10"],
  ["Developing Strategic Management and Leadership Potential", "تطوير الإدارة الاستراتيجية والقدرات القيادية", "10"],
  ["Developing Research Capability", "بناء القدرة البحثية", "10"],
  ["Advanced Research Design and Methodologies", "تصميم البحث ومناهجه المتقدمة", "10"],
  ["Research and Dissertation", "البحث والأطروحة", "110"],
];

const list = (items: string[], className = "ticks") => <ul className={className}>{items.map((t) => <li key={t}>{t}</li>)}</ul>;

const sections: [string, string, ReactNode][] = [
  ["overview", "نبذة عن البرنامج", <>
    <p>يجمع البرنامج بين مقررات في الاستراتيجية والمالية والتسويق والحوكمة والقيادة، وأطروحة تعالج قضية حقيقية في مؤسسة قائمة.</p>
    <p>يقع الـ DBA في مستوى الـ PhD نفسه ضمن الإطار الأوروبي للمؤهلات. والفرق في التركيز: تدرس هنا مشكلة من واقع الأعمال، وتصل إلى أدلة تُحسّن الممارسة المهنية.</p>
    <p className="aside">
      تمنح الدرجةَ مؤسسة <bdi lang="en">Euro American Institute (EAI)</bdi> في مالطا، المرخصة من هيئة التعليم الإضافي والعالي في مالطا (MFHEA) برقم <bdi>2024-032</bdi>.
      وتتخذ EAI جميع قرارات القبول والقرارات الأكاديمية، وتتولى BIPE إرشاد المتقدمين ودعم الدارسين. وهذا الترخيص مالطي، وليس ترخيصاً أو اعترافاً سعودياً.
    </p>
  </>],
  ["language", "لغة الدراسة", <p key="l">هذا القسم من الموقع بالعربية للتعريف بالبرنامج فقط. أما المقررات والإشراف والأطروحة والتقييم، وكذلك بقية دورات BIPE وبرامجها، فجميعها باللغة الإنجليزية.</p>],
  ["audience", "لمن هذا البرنامج؟", <>
    {list([
      "كبار المديرين والتنفيذيين",
      "رواد الأعمال وأصحاب الشركات والمنشآت العائلية",
      "المستشارون الإداريون",
      "العاملون في القطاع الحكومي والقطاع غير الربحي",
      "حملة الماجستير الراغبون في إجراء بحث أصيل",
    ])}
    <p>يناسبك البرنامج أكثر إذا كان هدفك التطوير المهني والبحث التطبيقي، ولا تتوقف خطتك على شهادة معادلة من وزارة التعليم.</p>
  </>],
  ["topics", "مجالات بحث تهم سوق المملكة", <>
    <p>هذه أمثلة للتفكير. موضوعك يعتمد على خبرتك، ويخضع لموافقة EAI.</p>
    {list([
      "الحوكمة وانتقال القيادة في الشركات العائلية",
      "تطوير الكفاءات الوطنية والاحتفاظ بها",
      "التحول الرقمي في الجهات الحكومية والخاصة",
      "تمويل المنشآت الصغيرة والمتوسطة ونموها",
      "التمويل الإسلامي وأخلاقيات الأعمال",
      "إدارة المشاريع الكبرى والتغيير المؤسسي",
      "السياحة والضيافة وتجربة العميل",
      "الاستدامة وسلاسل الإمداد",
    ], "ticks columns")}
  </>],
  ["structure", "مراحل البرنامج", <ol key="s" className="stages three">
    <li><strong><bdi>60 ECTS</bdi></strong><h3>السنة الأولى: التأسيس</h3><p>ستة مقررات دراسية.</p></li>
    <li><strong><bdi>10 ECTS</bdi></strong><h3>تصميم البحث</h3><p>خطة البحث والمنهجية وتحليل البيانات.</p></li>
    <li><strong><bdi>110 ECTS</bdi></strong><h3>الأطروحة</h3><p>بحث أصيل بإشراف فردي.</p></li>
  </ol>],
  ["modules", "المقررات", <>
    <p>تُدرَّس المقررات بالإنجليزية، والأسماء العربية هنا للتوضيح.</p>
    <ul className="modules">{modules.map(([en, ar, credits]) => <li key={en}><h3>{ar}</h3><span dir="ltr">{credits} ECTS</span><p><bdi lang="en">{en}</bdi></p></li>)}</ul>
  </>],
  ["entry", "شروط القبول", <>
    <p>تراجع EAI كل طلب وتتخذ قرار القبول. وتحتاج إلى:</p>
    {list([
      "درجة ماجستير معترف بها، أو مؤهل كامل في المستوى السابع من الإطار الأوروبي للمؤهلات",
      "إثبات إجادة اللغة الإنجليزية، ما لم تكن قد درست بها أو انطبق عليك إعفاء آخر",
      "مهارات رقمية أساسية للدراسة عبر الإنترنت",
    ])}
    <p>تحدد EAI كذلك حداً أدنى للمعدل ولدرجة اختبار اللغة. اسألنا عن الأرقام الحالية. ولا يُطلب اختبار GMAT أو GRE.</p>
  </>],
  ["assessment", "التقييم", <p key="a">تُقيَّم الأطروحة على أصالتها وإسهامها المعرفي، وتصميم البحث، ومراجعة الدراسات السابقة، وطريقة العرض. ثم تدافع عنها في مناقشة شفهية باللغة الإنجليزية.</p>],
  ["fees", "الرسوم والمواعيد", <p key="f">تواصل معنا لمعرفة الرسوم الحالية وموعد الدفعة القادمة. قد يتاح التقسيط، وتُؤكَّد رسومك في وثائق EAI الرسمية.</p>],
  ["saudi", "البرنامج وقواعد المملكة", <>
    <div className="notice">
      <h3>المعادلة ليست مضمونة</h3>
      <p>تذكر وزارة التعليم الدراسة عن بُعد ضمن الأنماط التي لا تُعادل شهاداتها. اطلب جواباً مكتوباً من الوزارة ومن جهة عملك قبل أن تسجّل أو تدفع أي رسوم.</p>
      <Link href="/ar/questions/#rules" className="text-link">اقرأ القواعد ومصادرها الرسمية</Link>
    </div>
    <div className="notice">
      <h3>الدراسة الحضورية في المملكة</h3>
      <p>{studyMode}</p>
    </div>
  </>],
];

export default function Page() {
  return (
    <>
      <section className="wrap page-hero">
        <div>
          <h1>دكتوراه إدارة الأعمال (DBA)</h1>
          <p className="lead">بحث تطبيقي على مستوى الدكتوراه لأصحاب الخبرة، تدرسه عبر الإنترنت إلى جانب عملك.</p>
          <div className="actions">
            <Link href="/ar/contact/" className="button">استفسر عن البرنامج</Link>
            <a href={askInArabic("برنامج دكتوراه إدارة الأعمال", "DBA")} className="button outline">اسأل عبر واتساب</a>
          </div>
        </div>
        <div className="badge"><strong>180</strong>نقطة معتمدة (ECTS)</div>
      </section>
      <dl className="wrap facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <div className="wrap programme">
        <nav className="contents" aria-label="في هذه الصفحة">
          <ul>{sections.map(([id, title]) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}</ul>
          <Link href="/ar/contact/" className="button">استفسر الآن</Link>
        </nav>
        <div>
          {sections.map(([id, title, body]) => <section key={id} id={id} className="programme-section"><h2>{title}</h2>{body}</section>)}
        </div>
      </div>
      <ArNextStep title="ناقش فكرتك البحثية معنا" text="اسألنا عن أهليتك للقبول والرسوم وموعد الدفعة القادمة." />
    </>
  );
}

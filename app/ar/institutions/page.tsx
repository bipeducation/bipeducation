import Image from "next/image";
import Link from "next/link";
import ArNextStep from "@/components/ar/NextStep";
import { arMeta, askInArabic } from "@/lib/ar";
import { asset } from "@/lib/site";

export const metadata = arMeta(
  "للمؤسسات التعليمية في السعودية | BIPE",
  "كيف يمكن للجامعات والمعاهد والجهات الحكومية في المملكة التعاون مع BIPE لدعم دارسي دكتوراه إدارة الأعمال، وما التراخيص المطلوبة أولاً.",
  "/ar/institutions/",
);

const roles = [
  ["منح الدرجة", "مؤسسة EAI في مالطا"],
  ["القبول والقرارات الأكاديمية", "مؤسسة EAI في مالطا"],
  ["إرشاد المتقدمين ودعم الدارسين", "BIPE"],
  ["المساندة داخل المملكة", "المؤسسة السعودية، وفق ما يُتفق عليه وما تسمح به التراخيص"],
];

export default function Page() {
  return (
    <>
      <section className="wrap page-hero">
        <div>
          <h1>للمؤسسات التعليمية في المملكة</h1>
          <p className="lead">نرحب بالجامعات والكليات والمعاهد والجهات الحكومية التي ترغب في مساندة قياداتها أو دارسيها خلال دكتوراه إدارة الأعمال.</p>
          <div className="actions">
            <Link href="/ar/contact/" className="button">ابدأ المحادثة</Link>
            <a href={askInArabic("التعاون بين مؤسستنا وBIPE", "institutional partnership")} className="button outline">اسأل عبر واتساب</a>
          </div>
        </div>
        <div className="badge"><Image src={asset("/images/boardroom.webp")} alt="قيادات في قاعة اجتماعات تطل على مدينة" width={1800} height={1005} sizes="340px" loading="eager" /></div>
      </section>

      <section className="white">
        <div className="wrap section">
          <div className="heading">
            <h2>نموذجان للتعاون</h2>
            <p className="lead">لا يعمل أي منهما في المملكة اليوم. وكلاهما يحتاج إلى اتفاق مكتوب وموافقة EAI بوصفها الجهة المانحة.</p>
          </div>
          <ul className="service-list">
            <li>
              <h3>دعم محلي للدراسة عبر الإنترنت</h3>
              <p>يدرس الملتحق عبر الإنترنت بالإنجليزية، وتقدم المؤسسة مساندة داخل المملكة، مثل مكان للدراسة واللقاءات البحثية، ومنسق يتابع مع الدارسين، وترشيح القيادات المناسبة للتقديم.</p>
            </li>
            <li>
              <h3>تقديم حضوري في المستقبل</h3>
              <p>لقاءات أو مقررات حضورية بالإنجليزية في مقر المؤسسة. هذا خيار مستقبلي وليس عرضاً متاحاً الآن، ولا يبدأ قبل الحصول على الموافقات والتراخيص السعودية اللازمة.</p>
            </li>
          </ul>
        </div>
      </section>

      <section>
        <div className="wrap section">
          <h2>من يفعل ماذا؟</h2>
          <div className="table-scroll">
            <table className="roles">
              <thead><tr><th scope="col">المهمة</th><th scope="col">الجهة المسؤولة</th></tr></thead>
              <tbody>{roles.map(([task, who]) => <tr key={task}><th scope="row">{task}</th><td>{who}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="white"><div className="wrap section split">
        <h2>ما يجب حسمه أولاً</h2>
        <div>
          <ul className="ticks">
            <li><strong>الترخيص:</strong> لا يجوز لفرع جامعة أجنبية أن يبدأ عمله في المملكة قبل صدور ترخيصه. وعلى الطرفين تحديد الترخيص المناسب للنموذج المقترح.</li>
            <li><strong>التعليم الإلكتروني:</strong> يمنح المركز الوطني للتعليم الإلكتروني التراخيص للجهات التي تقدم برامج إلكترونية بشهادات معتمدة. اسألوا المركز عما ينطبق على مؤسستكم.</li>
            <li><strong>المعادلة:</strong> تذكر وزارة التعليم الدراسة عن بُعد، والدراسة في مراكز خارج بلد الجامعة الأم، والدراسة عبر اتفاقيات مع مراكز ومعاهد التدريب، ضمن الأنماط التي لا تُعادل شهاداتها. ونقترح طلب رأي مكتوب من الوزارة قبل أي إعلان.</li>
            <li><strong>الإعلان:</strong> لا يُستخدم اسم أي طرف أو شعاره قبل توقيع الاتفاق.</li>
          </ul>
          <Link href="/ar/questions/#rules" className="text-link">القواعد ومصادرها الرسمية</Link>
        </div>
      </div></section>

      <section>
        <div className="wrap section">
          <h2>خطوات التعاون</h2>
          <ol className="stages four">
            <li><h3>محادثة أولى</h3><p>نتعرف على احتياج مؤسستكم والفئة المستهدفة.</p></li>
            <li><h3>مراجعة الأنظمة</h3><p>نحدد التراخيص والموافقات المطلوبة، ومن يتقدم بطلبها.</p></li>
            <li><h3>اتفاق مكتوب</h3><p>نوثق الأدوار والرسوم وحماية الدارسين بمشاركة EAI.</p></li>
            <li><h3>الإطلاق</h3><p>يبدأ الإعلان والتسجيل بعد اكتمال الموافقات فقط.</p></li>
          </ol>
        </div>
      </section>

      <section className="white"><div className="wrap section split">
        <h2>برامج أخرى لمؤسستكم</h2>
        <div>
          <p>تقدم BIPE أيضاً التدريب المؤسسي وتطوير القيادات والمالية لغير الماليين. جميع البرامج باللغة الإنجليزية.</p>
          <p><Link href="/corporate-training/" className="text-link">خدمات المؤسسات (صفحة بالإنجليزية)</Link></p>
        </div>
      </div></section>

      <ArNextStep title="لنبدأ بمحادثة" text="أخبرنا عن مؤسستكم ومدينتكم وما ترغبون في تقديمه." />
    </>
  );
}

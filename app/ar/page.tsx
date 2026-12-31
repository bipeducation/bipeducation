import Image from "next/image";
import Link from "next/link";
import ArNextStep from "@/components/ar/NextStep";
import { arMeta, studyMode } from "@/lib/ar";
import { asset } from "@/lib/site";

export const metadata = arMeta(
  "BIPE في السعودية | دكتوراه إدارة الأعمال (DBA) عبر الإنترنت",
  "دكتوراه أوروبية تطبيقية في إدارة الأعمال لقيادات الأعمال في المملكة العربية السعودية، تُدرَّس باللغة الإنجليزية عبر الإنترنت.",
  "/ar/",
);

export default function Page() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>دكتوراه في إدارة الأعمال تبدأ من تحديات مؤسستك</h1>
            <p className="lead">
              برنامج DBA أوروبي لقيادات الأعمال في المملكة، تدرسه عبر الإنترنت دون أن تترك عملك.
              الدراسة والبحث والتقييم باللغة الإنجليزية.
            </p>
            <div className="actions">
              <Link href="/ar/dba/" className="button gold">تعرّف على البرنامج</Link>
              <Link href="/ar/institutions/" className="button ghost">للمؤسسات التعليمية</Link>
            </div>
          </div>
          <Image className="hero-image" src={asset("/images/boardroom.webp")} alt="قيادات في قاعة اجتماعات تطل على مدينة" width={1800} height={1005} sizes="(max-width: 860px) 100vw, 60vw" preload />
        </div>
      </section>

      <section className="wrap section split">
        <h2>ما الذي يميّز الـ DBA؟</h2>
        <dl className="reasons">
          <div><dt>بحث من واقع عملك</dt><dd>تختار مشكلة حقيقية في مؤسستك أو قطاعك، وتبني حولها بحثاً أصيلاً.</dd></div>
          <div><dt>مستوى الدكتوراه</dt><dd>المستوى الثامن في الإطارين الأوروبي والمالطي للمؤهلات، بواقع 180 نقطة معتمدة (ECTS).</dd></div>
          <div><dt>دراسة تناسب عملك</dt><dd>من 3 إلى 3.5 سنوات بدوام كامل، أو من 6 إلى 7 سنوات بدوام جزئي.</dd></div>
          <div><dt>إشراف فردي</dt><dd>مشرف يرافقك في الأطروحة حتى المناقشة الشفهية.</dd></div>
        </dl>
      </section>

      <section className="white">
        <div className="wrap section intro">
          <Image src={asset("/images/dr-asif-zaman.jpg")} alt="صورة الدكتور آصف زمان" width={896} height={1152} sizes="(max-width: 860px) 70vw, 360px" />
          <div>
            <h2>من نحن؟</h2>
            <p className="lead">
              تساعد BIPE، ومقرها كارديف في المملكة المتحدة، أصحاب الخبرة على
              الانتقال إلى دراسة الماجستير والدكتوراه مع الاستمرار في عملهم.
            </p>
            <p>
              يقودها الدكتور آصف زمان، أستاذ مشارك ورئيس قسم المحاسبة والاقتصاد والمالية في
              جامعة كارديف متروبوليتان.
            </p>
            <p>
              تمنح الدرجةَ مؤسسة <bdi lang="en">Euro American Institute (EAI)</bdi> في مالطا، وهي مرخصة من هيئة
              التعليم الإضافي والعالي في مالطا (MFHEA). أما دور BIPE فهو إرشاد المتقدمين ودعم الدارسين.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap section split">
        <h2>اقرأ هذا قبل التقديم</h2>
        <div>
          <div className="notice">
            <h3>معادلة الشهادة في المملكة</h3>
            <p>
              قرار المعادلة لوزارة التعليم. ووفق ما تنشره الوزارة، فإن الدراسة عن بُعد من الأنماط التي لا تُعادل
              شهاداتها. إذا كانت وظيفتك أو خطتك تتطلب شهادة معادلة، فاسأل الوزارة وجهة عملك قبل أن تسجّل.
            </p>
            <Link href="/ar/questions/#rules" className="text-link">اقرأ قواعد المملكة كاملة</Link>
          </div>
          <div className="notice">
            <h3>نمط الدراسة</h3>
            <p>{studyMode}</p>
          </div>
        </div>
      </section>

      <section className="feature">
        <Image src={asset("/images/executive-session.webp")} alt="جلسة تنفيذية حول طاولة اجتماعات" width={1200} height={894} sizes="(max-width: 860px) 100vw, 50vw" />
        <div>
          <h2>هل تمثّل جهة تعليمية أو حكومية؟</h2>
          <p className="lead">نرحب بالحديث مع الجامعات والكليات والمعاهد وجهات تطوير القيادات عن دعم الدارسين في المملكة.</p>
          <Link href="/ar/institutions/" className="text-link">كيف يمكن أن نتعاون</Link>
        </div>
      </section>

      <ArNextStep title="هل لديك فكرة بحثية؟" text="أخبرنا عن مؤهلك وخبرتك والمشكلة التي تود دراستها، وسنوضح لك الخطوة التالية." />
    </>
  );
}

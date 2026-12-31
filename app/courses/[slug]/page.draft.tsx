import Link from "next/link";
import { CourseDetail } from "@/components/lms/CourseViews";
import { starterCourses } from "@/lib/courses";
import { pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => starterCourses.map(({ slug }) => ({ slug }));
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return starterCourses.find((c) => c.slug === slug)!;
};

export async function generateMetadata({ params }: Props) {
  const c = await find(params);
  return pageMeta(`${c.title} | BIPE online courses`, c.summary, `/courses/${c.slug}/`);
}

export default async function Page({ params }: Props) {
  return <CourseDetail course={await find(params)} action={<Link href="/contact-us/" className="button">Enquire about this course</Link>} />;
}

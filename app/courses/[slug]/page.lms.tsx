import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { CourseDetail } from "@/components/lms/CourseViews";
import { Submit } from "@/components/lms/Forms";
import { buyCourse } from "@/lib/lms/actions/learn";
import { currentUser } from "@/lib/lms/auth";
import { isEnrolled, publicCourse } from "@/lib/lms/courses";
import { payOn } from "@/lib/lms/pay";
import { pounds } from "@/lib/lms/rules";
import { pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const find = cache(publicCourse);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connection();
  const c = await find((await params).slug);
  return c ? pageMeta(`${c.title} | BIPE online courses`, c.summary, `/courses/${c.slug}/`) : {};
}

export default async function Page({ params }: Props) {
  await connection();
  const course = await find((await params).slug);
  if (!course) notFound();
  const user = await currentUser();
  const action =
    user && (await isEnrolled(user.id, course.id)) ? (
      <Link href={`/learn/${course.slug}/`} className="button">Continue learning</Link>
    ) : course.price !== null && payOn() ? (
      <form action={buyCourse.bind(null, course.id)}><Submit>{`Enrol for ${pounds(course.price)}`}</Submit></form>
    ) : (
      <Link href="/contact-us/" className="button">Enquire about this course</Link>
    );
  return <CourseDetail course={course} action={action} />;
}

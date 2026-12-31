import { connection } from "next/server";
import { CourseList } from "@/components/lms/CourseViews";
import { coursesMeta } from "@/lib/courses/meta";
import { publicCourses } from "@/lib/lms/courses";

export const metadata = coursesMeta;

export default async function Page() {
  await connection();
  return <CourseList courses={await publicCourses()} />;
}

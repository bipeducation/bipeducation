import { CourseList } from "@/components/lms/CourseViews";
import { starterCourses } from "@/lib/courses";
import { coursesMeta } from "@/lib/courses/meta";

export const metadata = coursesMeta;

export default function Page() {
  return <CourseList courses={starterCourses} />;
}

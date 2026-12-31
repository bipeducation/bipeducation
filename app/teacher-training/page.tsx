import ProgrammePage from "@/components/ProgrammePage";
import { teacherTraining } from "@/lib/programmes/teacher-training";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Teacher Training and CPD for educators | BIPE",
  "CPD courses in teaching and learning, educational leadership and curriculum design for teachers, lecturers and schools.",
  "/teacher-training/",
);

export default function Page() {
  return <ProgrammePage programme={teacherTraining} />;
}

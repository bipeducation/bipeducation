import type { Programme } from "@/components/ProgrammePage";

// Source: the Education and Training area of bipeducation.com/cpd-accredited-courses.
export const teacherTraining: Programme = {
  title: "Teacher Training",
  lead: "Short CPD courses for teachers, lecturers and education managers who want to improve their practice.",
  topic: "Teacher Training",
  badge: { figure: "CPD", label: "certificate" },
  facts: [
    ["Type", "Professional development"],
    ["Certificate", "CPD accredited, issued by BIPE"],
    ["Study", "Many online or blended"],
    ["For", "Teachers and education managers"],
  ],
  overview: [
    "Continuing Professional Development, or CPD, is structured learning that keeps your professional skills current. Our education courses focus on the classroom, the curriculum and the people who lead them.",
    "BIPE is a member of The CPD Certification Service.",
  ],
  optionsTitle: "Choose your course",
  options: [
    { id: "teaching", name: "Teaching and Learning Development", text: "For teachers and lecturers who want to develop their classroom practice." },
    { id: "leadership", name: "Educational Leadership", text: "For people who lead departments, schools and colleges, or plan to." },
    { id: "curriculum", name: "Curriculum Design", text: "For educators who plan courses and programmes." },
  ],
  audience: ["School and college teachers", "University lecturers", "Department heads and education managers", "Schools that want training for a whole team"],
  delivery: ["Many courses online or blended", "Taught by experienced academics and specialists", "A certificate that can count towards your annual CPD hours"],
  related: { text: "Want a full degree?", label: "See the European Master of Education", href: "/european-masters-programmes/#education" },
  next: { title: "Training for yourself or your school", text: "Tell us what you teach and what you want to improve, and we will suggest a course." },
};

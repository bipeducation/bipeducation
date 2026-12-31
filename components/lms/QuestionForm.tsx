import { AdminForm } from "@/components/lms/Forms";
import { saveQuestion } from "@/lib/lms/actions/admin";
import type { Question } from "@/lib/lms/courses";

export default function QuestionForm({ lessonId, question: q }: { lessonId: number; question?: Question }) {
  const id = q?.id ?? "new";
  return (
    <AdminForm action={saveQuestion.bind(null, lessonId, q?.id ?? null)} button={q ? "Save question" : "Add question"} reset={!q}>
      <label htmlFor={`text-${id}`}>Question</label>
      <textarea id={`text-${id}`} name="text" rows={2} required maxLength={2000} defaultValue={q?.text} />
      <fieldset>
        <legend>Answers <span>(select the circle beside the right one)</span></legend>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="option">
            <input type="radio" name="answer" value={i} defaultChecked={q?.answer === i} aria-label={`Answer ${i + 1} is right`} />
            <input name={`option${i}`} maxLength={500} defaultValue={q?.options[i]} aria-label={`Answer ${i + 1}`} />
          </div>
        ))}
      </fieldset>
      <label htmlFor={`why-${id}`}>Explanation <span>(optional, shown after marking)</span></label>
      <textarea id={`why-${id}`} name="explanation" rows={2} maxLength={2000} defaultValue={q?.explanation} />
    </AdminForm>
  );
}

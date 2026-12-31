"use client";

import { useState, useTransition } from "react";
import { markQuiz, type QuizResult } from "@/lib/lms/actions/learn";

type Props = { lessonId: number; passMark: number; questions: { id: number; text: string; options: string[] }[] };

// The right answers stay on the server. Only the marking comes back.
export default function Quiz({ lessonId, passMark, questions }: Props) {
  const [result, setResult] = useState<QuizResult>(null);
  const [failed, setFailed] = useState(false);
  const [pending, start] = useTransition();
  const [attempt, setAttempt] = useState(0);
  return (
    <form
      key={attempt}
      className="quiz"
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        start(async () => {
          try {
            const marked = await markQuiz(lessonId, null, form);
            setFailed(!marked);
            setResult(marked);
          } catch {
            setFailed(true);
          }
        });
      }}
    >
      {questions.map((q, i) => {
        const mark = result?.answers[i];
        return (
          <fieldset key={q.id} disabled={Boolean(result)}>
            <legend>{i + 1}. {q.text}</legend>
            {q.options.map((o, j) => <label key={j}><input type="radio" name={`q${q.id}`} value={j} required />{o}</label>)}
            {mark && <p className={mark.right ? "mark right" : "mark wrong"}><strong>{mark.right ? "Correct." : "Not correct."}</strong> {mark.explanation}</p>}
          </fieldset>
        );
      })}
      <div role="status">
        {result && <p className="score"><strong>You scored {result.score}%.</strong> {result.passed ? "You passed this quiz." : `You need ${passMark}% to pass. Review the lesson and try again.`}</p>}
        {failed && <p className="message error">Your answers couldn’t be marked. Check your connection and try again.</p>}
      </div>
      {result ? (
        <button key="again" type="button" className="button outline" onClick={() => { setResult(null); setAttempt(attempt + 1); }}>Try again</button>
      ) : (
        <button key="submit" className="button" disabled={pending}>{pending ? "Marking…" : "Check my answers"}</button>
      )}
    </form>
  );
}

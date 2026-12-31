import { move } from "@/lib/lms/actions/admin";

export default function MoveButtons({ what, id, name, first, last }: { what: "topics" | "lessons"; id: number; name: string; first: boolean; last: boolean }) {
  return (
    <form className="move">
      <button formAction={move.bind(null, what, id, -1)} disabled={first} aria-label={`Move ${name} up`}>↑</button>
      <button formAction={move.bind(null, what, id, 1)} disabled={last} aria-label={`Move ${name} down`}>↓</button>
    </form>
  );
}

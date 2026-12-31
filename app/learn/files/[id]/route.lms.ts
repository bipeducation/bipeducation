import { currentUser } from "@/lib/lms/auth";
import { lessonFor } from "@/lib/lms/courses";
import { row } from "@/lib/lms/db";

/** Sends a handout, only to students of its course and administrators. */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await currentUser();
  const file = user && /^\d{1,9}$/.test(id) ? await row<{ lesson_id: number }>("SELECT lesson_id FROM files WHERE id = ?", [Number(id)]) : undefined;
  if (!user || !file || !(await lessonFor(user, file.lesson_id))) return new Response("Not found", { status: 404 });
  const { name, data } = (await row<{ name: string; data: Buffer }>("SELECT name, data FROM files WHERE id = ?", [Number(id)]))!;
  const safeName = encodeURIComponent(name).replace(/['()*]/g, (c) => `%${c.charCodeAt(0).toString(16)}`);
  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename*=UTF-8''${safeName}`,
      "Cache-Control": "private, no-store",
    },
  });
}

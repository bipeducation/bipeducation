import { currentUser } from "@/lib/lms/auth";
import { lessonFor } from "@/lib/lms/courses";
import { row } from "@/lib/lms/db";

const pictures: Record<string, string> = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif" };

/** Sends a handout, or with ?view=1 a picture inside a lesson, only to students of its course and administrators. */
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await currentUser();
  const file = user && /^\d{1,9}$/.test(id) ? await row<{ lesson_id: number }>("SELECT lesson_id FROM files WHERE id = ?", [Number(id)]) : undefined;
  if (!user || !file || !(await lessonFor(user, file.lesson_id))) return new Response("Not found", { status: 404 });
  const { name, data } = (await row<{ name: string; data: Buffer }>("SELECT name, data FROM files WHERE id = ?", [Number(id)]))!;
  const safeName = encodeURIComponent(name).replace(/['()*]/g, (c) => `%${c.charCodeAt(0).toString(16)}`);
  const picture = new URL(request.url).searchParams.has("view") ? pictures[name.split(".").at(-1)!.toLowerCase()] : undefined;
  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": picture ?? "application/octet-stream",
      "Content-Disposition": `${picture ? "inline" : "attachment"}; filename*=UTF-8''${safeName}`,
      "Cache-Control": "private, no-store",
    },
  });
}

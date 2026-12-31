import { requireAdmin } from "@/lib/lms/auth";
import { row, run } from "@/lib/lms/db";

const LIMIT = 20 * 1024 * 1024;

/** Receives the upload form on the lesson page. Files are stored in the database, never in a public folder. */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = Number((await params).id) || 0;
  if (!(await row("SELECT id FROM lessons WHERE id = ? AND kind = 'lesson'", [id]))) return new Response("Not found", { status: 404 });
  const back = (problem = "") => new Response(null, { status: 303, headers: { Location: `/admin/lessons/${id}/${problem && `?upload=${problem}`}` } });

  if (Number(request.headers.get("content-length") ?? Infinity) > LIMIT + 10_000) return back("large");
  try {
    const file = (await request.formData()).get("file");
    if (!(file instanceof File) || !file.size) return back("none");
    if (file.size > LIMIT) return back("large");
    const name = file.name.replace(/[\u0000-\u001f\\/]/g, "").slice(-200) || "handout";
    await run("INSERT INTO files (lesson_id, name, size, data) VALUES (?, ?, ?, ?)", [id, name, file.size, Buffer.from(await file.arrayBuffer())]);
    return back();
  } catch (e) {
    console.error("Upload failed", e);
    return back("failed");
  }
}

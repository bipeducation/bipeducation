import { requireAdmin } from "@/lib/lms/auth";
import { addContent, readContent } from "@/lib/lms/content";
import { row } from "@/lib/lms/db";

const LIMIT = 30 * 1024 * 1024;

/** Receives the content file form on the course page. */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = Number((await params).id) || 0;
  if (!(await row("SELECT id FROM courses WHERE id = ?", [id]))) return new Response("Not found", { status: 404 });
  const back = (result: string) => new Response(null, { status: 303, headers: { Location: `/admin/courses/${id}/?content=${result}#content` } });

  if (Number(request.headers.get("content-length") ?? Infinity) > LIMIT) return back("bad");
  try {
    const file = (await request.formData()).get("file");
    const content = file instanceof File ? readContent(await file.text()) : null;
    if (!content) return back("bad");
    const missing = await addContent(id, content);
    return back(missing.length ? "some" : "added");
  } catch (e) {
    console.error("Content import failed", e);
    return back("failed");
  }
}

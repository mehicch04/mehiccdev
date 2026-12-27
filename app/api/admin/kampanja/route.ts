import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { isAdmin } from "@/lib/adminAuth";
import { dbReady } from "@/lib/db";
import { clean } from "@/lib/kampanja";
import { TAG, getKampanjaFresh, saveKampanja } from "@/lib/kampanjaDb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const deny = () => NextResponse.json({ error: "unauthorized" }, { status: 401 });

export async function GET(req: Request) {
  if (!(await isAdmin(req))) return deny();
  try {
    return NextResponse.json({ kampanja: await getKampanjaFresh() }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[admin] Čitanje kampanje nije uspjelo:", err);
    return NextResponse.json({ error: "db_error" }, { status: 503 });
  }
}

export async function PUT(req: Request) {
  if (!(await isAdmin(req))) return deny();
  if (!dbReady()) return NextResponse.json({ error: "db_not_configured" }, { status: 503 });
  const c = clean(await req.json().catch(() => null));
  if ("error" in c) return NextResponse.json({ error: c.error }, { status: 422 });
  try {
    await saveKampanja(c.value);
  } catch (err) {
    console.error("[admin] Upis kampanje nije uspio:", err);
    return NextResponse.json({ error: "db_error" }, { status: 503 });
  }
  revalidateTag(TAG);
  revalidatePath("/", "layout");
  return NextResponse.json({ kampanja: c.value });
}

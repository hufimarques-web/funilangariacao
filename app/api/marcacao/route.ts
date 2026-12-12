import { NextResponse } from "next/server";
import { estaLivre, isoDia } from "@/lib/agenda";
import { crm, crmOn } from "@/lib/crm";

// Marca a avaliação na agenda do CRM.
export async function POST(req: Request) {
  let b: { data?: unknown; hora?: unknown; ref?: unknown };
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "json" }, { status: 400 });
  }
  const data = typeof b.data === "string" ? b.data : "";
  const hora = typeof b.hora === "string" ? b.hora : "";
  const ref = typeof b.ref === "string" ? b.ref.slice(0, 120) : "";
  if (!isoDia.test(data) || !/^\d{2}:\d{2}$/.test(hora)) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  if (!crmOn()) {
    if (!estaLivre(data, hora)) return NextResponse.json({ ok: false, error: "ocupado" }, { status: 409 });
    return NextResponse.json({ ok: true, exemplo: true });
  }

  if (!ref) return NextResponse.json({ ok: false, error: "ref" }, { status: 422 });
  try {
    const r = await crm("", { method: "POST", body: JSON.stringify({ action: "marcacao", ref, data, hora }) });
    if (r.status === 409) return NextResponse.json({ ok: false, error: "ocupado" }, { status: 409 });
    if (!r.ok) throw new Error();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "crm" }, { status: 502 });
  }
}

import { NextResponse } from "next/server";
import { type Answers, STEPS, validateAll } from "@/lib/form";
import { crm, crmOn, respostas } from "@/lib/crm";

// Recebe a candidatura, valida com as regras do formulário e envia-a para o CRM.
export async function POST(req: Request) {
  let b: unknown;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "json" }, { status: 400 });
  }
  if (!b || typeof b !== "object") return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });

  // Só os campos que o formulário pergunta.
  const keys = STEPS.flatMap((s) => s.fields.map((f) => f.k));
  const lead: Answers = {};
  for (const k of keys) {
    const v = (b as Record<string, unknown>)[k];
    if (typeof v === "string") lead[k] = v.trim().slice(0, 200);
    else if (Array.isArray(v)) lead[k] = v.filter((x): x is string => typeof x === "string").slice(0, 20);
  }
  if (!validateAll(lead)) return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });

  if (!crmOn()) return NextResponse.json({ ok: true, ref: null, exemplo: true });

  try {
    const r = await crm("", { method: "POST", body: JSON.stringify({ action: "candidatura", lead, respostas: respostas(lead) }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.ref) return NextResponse.json({ ok: false, error: "crm" }, { status: 502 });
    return NextResponse.json({ ok: true, ref: j.ref });
  } catch {
    return NextResponse.json({ ok: false, error: "crm" }, { status: 502 });
  }
}

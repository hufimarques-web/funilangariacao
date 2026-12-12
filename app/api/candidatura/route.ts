import { NextResponse } from "next/server";
import { type Answers, STEPS, validateAll } from "@/lib/form";

// Recebe a candidatura. Ainda não guarda nem envia nada:
// ligue aqui o CRM, o e-mail ou a folha de cálculo da equipa.
export async function POST(req: Request) {
  let b: unknown;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "json" }, { status: 400 });
  }
  if (!b || typeof b !== "object") return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });

  // Só guardamos os campos que o formulário pergunta.
  const keys = STEPS.flatMap((s) => s.fields.map((f) => f.k));
  const lead: Answers = {};
  for (const k of keys) {
    const v = (b as Record<string, unknown>)[k];
    if (typeof v === "string") lead[k] = v.trim().slice(0, 200);
    else if (Array.isArray(v)) lead[k] = v.filter((x): x is string => typeof x === "string").slice(0, 20);
  }

  if (!validateAll(lead)) return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });

  // TODO: enviar `lead` para o CRM da Qamar.
  return NextResponse.json({ ok: true });
}

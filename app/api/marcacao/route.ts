import { NextResponse } from "next/server";
import { estaLivre, isoDia } from "@/lib/agenda";

// Reserva uma hora. Ainda não grava: ligue aqui a agenda da equipa.
export async function POST(req: Request) {
  let b: { data?: unknown; hora?: unknown };
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "json" }, { status: 400 });
  }
  const data = typeof b.data === "string" ? b.data : "";
  const hora = typeof b.hora === "string" ? b.hora : "";
  if (!isoDia.test(data) || !/^\d{2}:\d{2}$/.test(hora)) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });
  }
  if (!estaLivre(data, hora)) return NextResponse.json({ ok: false, error: "ocupado" }, { status: 409 });

  // TODO: criar o evento na agenda da equipa e enviar a confirmação por WhatsApp.
  return NextResponse.json({ ok: true });
}

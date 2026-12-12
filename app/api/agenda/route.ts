import { NextResponse } from "next/server";
import { disponibilidade, isoDia } from "@/lib/agenda";

// Horas livres da equipa. ?desde=AAAA-MM-DD (o dia seguinte, no fuso do visitante)
export async function GET(req: Request) {
  const desde = new URL(req.url).searchParams.get("desde") ?? "";
  if (!isoDia.test(desde)) return NextResponse.json({ ok: false, error: "desde" }, { status: 400 });

  // Não deixamos pedir datas muito antigas nem muito à frente.
  const diff = (Date.parse(desde) - Date.now()) / 864e5;
  if (diff < -2 || diff > 60) return NextResponse.json({ ok: false, error: "desde" }, { status: 400 });

  return NextResponse.json(
    { ok: true, exemplo: true, dias: disponibilidade(desde) },
    { headers: { "Cache-Control": "no-store" } },
  );
}

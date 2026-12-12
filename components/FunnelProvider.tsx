"use client";

import type { Answers } from "@/lib/form";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

// Todas as respostas da candidatura (ver lib/form.ts), com os campos que as páginas seguintes usam.
export type Lead = Answers & { nome: string; tel: string; concelho: string };

export type Booking = { kind: "visita"; when: string } | { kind: "chamada" } | null;

// Segundos de vídeo que o proprietário tem de ver antes de se candidatar.
export const UNLOCK_AT = 30;
const KEY = "qamar-vsl-visto";

type Funnel = {
  lead: Lead | null;
  setLead: (l: Lead) => void;
  booking: Booking;
  setBooking: (b: Booking) => void;
  watched: number;
  addWatched: (s: number) => void;
  unlocked: boolean;
  ready: boolean;
};

const Ctx = createContext<Funnel | null>(null);

// Guarda as respostas entre passos. O tempo de vídeo visto fica na sessão do browser.
export function FunnelProvider({ children }: { children: React.ReactNode }) {
  const [lead, setLead] = useState<Lead | null>(null);
  const [booking, setBooking] = useState<Booking>(null);
  const [watched, setWatched] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = Number(sessionStorage.getItem(KEY) || 0);
    if (v) setWatched(v);
    setReady(true);
  }, []);

  const addWatched = useCallback((s: number) => {
    setWatched((w) => {
      const n = Math.min(UNLOCK_AT, w + s);
      try { sessionStorage.setItem(KEY, String(n)); } catch {}
      return n;
    });
  }, []);

  return (
    <Ctx.Provider value={{ lead, setLead, booking, setBooking, watched, addWatched, unlocked: watched >= UNLOCK_AT, ready }}>
      {children}
    </Ctx.Provider>
  );
}

export function useFunnel() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useFunnel fora do FunnelProvider");
  return c;
}

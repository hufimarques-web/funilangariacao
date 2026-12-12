"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Onde aparece a onda ao tocar.
const TAP = ".cta, .opt, .wnav, .cd.ok, .hs, .soon, .calnav, .chip, .day, .alt, .ghost, .video, .q > summary";

// O que aparece ao fazer scroll: blocos das secções, cartões e a caixa final.
const REVEAL = ".s > *:not(.bento):not(.cards), .bento > *, .cards > *, .close";

/** Fundo em movimento, entrada dos blocos ao fazer scroll e animação ao tocar. */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL)).filter((el) => !el.classList.contains("in"));
    if (!("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    for (const el of els) {
      const i = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
      el.style.setProperty("--d", `${Math.min(i, 5) * 70}ms`);
      el.classList.add("rv");
      io.observe(el);
    }
    return () => io.disconnect();
  }, [pathname]);

  // Toque: onda a partir do dedo; botão bloqueado abana.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onDown = (ev: PointerEvent) => {
      const el = (ev.target as Element | null)?.closest<HTMLElement>(TAP);
      if (!el || reduce) return;

      if (el.matches(".cta.locked")) {
        el.classList.remove("nudge");
        void el.offsetWidth; // reinicia a animação
        el.classList.add("nudge");
        return;
      }

      const r = el.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2.2;
      const dot = document.createElement("span");
      dot.className = "ripple";
      dot.style.width = dot.style.height = `${size}px`;
      dot.style.left = `${ev.clientX - r.left - size / 2}px`;
      dot.style.top = `${ev.clientY - r.top - size / 2}px`;
      el.appendChild(dot);
      dot.addEventListener("animationend", () => dot.remove(), { once: true });
      if (el.matches(".cta") && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(8);
    };
    document.addEventListener("pointerdown", onDown, { passive: true });
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  return (
    <div className="aurora" aria-hidden="true">
      <i className="a1" />
      <i className="a2" />
      <i className="a3" />
      <i className="a4" />
    </div>
  );
}

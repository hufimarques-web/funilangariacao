"use client";

import { useEffect, useRef, useState } from "react";
import { UNLOCK_AT, useFunnel } from "./FunnelProvider";

// Quando o VSL estiver gravado, ponha o ficheiro em public/vsl.mp4
// (e a capa em public/vsl-capa.jpg) e mude VIDEO_SRC.
const VIDEO_SRC: string | null = null; // ex.: "/vsl.mp4"

export default function Video() {
  const { addWatched, watched, unlocked } = useFunnel();
  const [started, setStarted] = useState(false);
  const [demoPlaying, setDemoPlaying] = useState(false);
  const last = useRef<number | null>(null);

  // Vídeo real: conta só o tempo que corre de facto (saltar para a frente não conta).
  function onTime(e: React.SyntheticEvent<HTMLVideoElement>) {
    const t = e.currentTarget.currentTime;
    if (last.current != null) {
      const d = t - last.current;
      if (d > 0 && d < 1.5) addWatched(d);
    }
    last.current = t;
  }

  // Sem vídeo ainda: simula a reprodução para se poder testar o bloqueio.
  useEffect(() => {
    if (VIDEO_SRC || !demoPlaying) return;
    const id = setInterval(() => addWatched(0.25), 250);
    return () => clearInterval(id);
  }, [demoPlaying, addWatched]);

  if (started && VIDEO_SRC) {
    return (
      <div className="video">
        <video
          src={VIDEO_SRC}
          controls
          autoPlay
          playsInline
          poster="/vsl-capa.jpg"
          onTimeUpdate={onTime}
          onSeeking={() => (last.current = null)}
        />
      </div>
    );
  }

  const demo = started && !VIDEO_SRC;
  const pct = Math.round((watched / UNLOCK_AT) * 100);

  return (
    <button
      className="video"
      type="button"
      onClick={() => {
        setStarted(true);
        setDemoPlaying((p) => !p);
      }}
      aria-label={demoPlaying ? "Pausar o vídeo" : "Ver o vídeo da oferta com som"}
    >
      <svg className="plus3" viewBox="0 0 450 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F9F7F2" stopOpacity=".6" />
            <stop offset="1" stopColor="#F9F7F2" stopOpacity=".15" />
          </linearGradient>
        </defs>
        <text x="225" y="500" textAnchor="middle" fontFamily="Georgia, serif" fontSize="300" fill="none" stroke="url(#lg)" strokeWidth="1.2">
          +3
        </text>
      </svg>
      <span className="note">{demo ? "Pré-visualização · o VSL entra aqui" : "Vídeo a gravar · 3 min"}</span>
      <span className="play" aria-hidden="true">
        {demoPlaying ? (
          <svg width="20" height="22" viewBox="0 0 20 22"><path d="M5 2v18M15 2v18" stroke="#F9F7F2" strokeWidth="1.6" /></svg>
        ) : (
          <svg width="22" height="24" viewBox="0 0 22 24"><path d="M2 1.5 20 12 2 22.5Z" fill="none" stroke="#F9F7F2" strokeWidth="1.4" /></svg>
        )}
      </span>
      {demo ? (
        <span className="vbar" aria-hidden="true"><i style={{ width: `${unlocked ? 100 : pct}%` }} /></span>
      ) : (
        <span className="cap">Toque para ver com som</span>
      )}
    </button>
  );
}

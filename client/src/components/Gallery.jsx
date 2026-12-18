import { useEffect, useMemo, useState } from "react";
import Fireworks from "./Fireworks.jsx";

function heartCells(total = 100) {
  for (let n = 12; n < 40; n++) {
    const cells = [];
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const x = ((c + 0.5) / n) * 3 - 1.5;
        const y = 1.4 - ((r + 0.5) / n) * 3;
        if ((x * x + y * y - 1) ** 3 - x * x * y ** 3 <= 0) cells.push({ r, c });
      }
    }
    if (cells.length >= total) {
      const step = cells.length / total;
      return { n, cells: Array.from({ length: total }, (_, i) => cells[Math.floor(i * step)]) };
    }
  }
}

export default function Gallery({ onBack }) {
  const [media, setMedia] = useState([]);
  const [active, setActive] = useState(null);
  const { n, cells } = useMemo(() => heartCells(100), []);

  useEffect(() => {
    fetch("/media.json").then((r) => r.json()).then((d) => setMedia(d.media || [])).catch(() => {});
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActive(null);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Fireworks />
      <button className="btn back" onClick={onBack}>← กลับไปหน้าอวยพร</button>
      <section className="gallery">
        <h1 className="script">Happy Birthday❤</h1>
        <div className="heart" style={{ "--n": n }}>
          {cells.map((cell, i) => {
            const m = media[i];
            return (
              <div
                key={i}
                className={`tile${m ? " clickable" : ""}`}
                onClick={() => m && setActive(m)}
                style={{ gridRow: cell.r + 1, gridColumn: cell.c + 1, animationDelay: `${i * 35}ms`, "--h": (i * 3.6) % 360 }}
              >
                {m?.type === "image" && <img src={m.url} alt="" loading="lazy" />}
                {m?.type === "video" && (
                  <video src={m.url} poster={m.poster} muted loop autoPlay playsInline preload="metadata" />
                )}
              </div>
            );
          })}
        </div>
        <button className="btn back" onClick={onBack}>← กลับไปหน้าอวยพร</button>
      </section>

      {active && (
        <div className="lightbox" onClick={() => setActive(null)}>
          {active.type === "image" ? (
            <img src={active.full || active.url} alt="" />
          ) : (
            <video src={active.full || active.url} poster={active.poster} autoPlay loop muted playsInline controls />
          )}
          <button className="lightbox-close" aria-label="ปิด">✕</button>
        </div>
      )}
    </>
  );
}
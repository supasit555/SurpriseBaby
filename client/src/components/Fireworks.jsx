import { useEffect, useRef } from "react";

export default function Fireworks() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w, h, raf;
    const resize = () => { w = canvas.width = innerWidth; h = canvas.height = innerHeight; };
    resize();
    addEventListener("resize", resize);

    const rockets = [], sparks = [];
    const colors = [350, 20, 45, 300, 200];

    const launch = () => {
      rockets.push({ x: Math.random() * w, y: h, vy: -(7 + Math.random() * 4), ty: h * (0.15 + Math.random() * 0.35), hue: colors[(Math.random() * colors.length) | 0] });
    };
    const burst = (x, y, hue) => {
      for (let i = 0; i < 70; i++) {
        const a = Math.random() * Math.PI * 2, s = 1 + Math.random() * 4.5;
        sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, hue });
      }
    };

    const timer = setInterval(launch, 650);
    const loop = () => {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(20, 8, 28, 0.22)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy;
        ctx.fillStyle = `hsl(${r.hue} 100% 75%)`;
        ctx.fillRect(r.x, r.y, 2, 6);
        if (r.y <= r.ty) { burst(r.x, r.y, r.hue); rockets.splice(i, 1); }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.045; p.vx *= 0.985; p.life -= 0.012;
        if (p.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.fillStyle = `hsl(${p.hue} 100% 65% / ${p.life})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    };
    launch(); loop();

    return () => { clearInterval(timer); cancelAnimationFrame(raf); removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} className="fireworks" />;
}

import { useState } from "react";

export default function Wish({ onBlow }) {
  const [blown, setBlown] = useState(false);

  const blow = () => {
    if (blown) return;
    setBlown(true);
    setTimeout(onBlow, 1800);
  };

  return (
    <section className="wish">
      <h1 className="script">สุขสันต์วันเกิดนะครับอ้วน 🎂</h1>
      <p className="msg">
        ขอให้วันนี้เป็นวันที่เต็มไปด้วยรอยยิ้ม เต็มไปด้วยความสุข และเต็มไปด้วยความรักจากเค้า ถึงเค้าจะดื้อมากแต่ก็รักอ้วนมากนะครับ
        และก็ใกล้จะปีใหม่แล้วขอให้ปีใหม่นี้มีแต่เรื่องดี ๆ เข้ามาในชีวิตของอ้วนนะครับ สุขสันต์วันเกิดนะครับ<br/>เบบี๋ตัวใหญ่ของเค้า 🎆
      </p>
      <button className="cake-btn" onClick={blow} aria-label="เป่าเค้ก">
        <svg viewBox="0 0 220 220" width="260" height="260">
          {/* จาน */}
          <ellipse cx="110" cy="200" rx="95" ry="12" fill="#3b1d3a" />
          {/* ชั้นล่าง */}
          <rect x="30" y="130" width="160" height="65" rx="10" fill="#f7c6d0" />
          <path d="M30 140 q13 18 26 0 t26 0 t26 0 t26 0 t26 0 t26 0 v-10 h-160z" fill="#fff4f0" />
          {/* ชั้นบน */}
          <rect x="55" y="85" width="110" height="50" rx="9" fill="#e9889f" />
          <path d="M55 95 q11 15 22 0 t22 0 t22 0 t22 0 t22 0 v-10 h-110z" fill="#fff4f0" />
          {/* เทียน */}
          {[80, 110, 140].map((x, i) => (
            <g key={x}>
              <rect x={x - 4} y="52" width="8" height="34" rx="2" fill={i % 2 ? "#ffd9a0" : "#ffffff"} />
              {!blown ? (
                <ellipse className="flame" cx={x} cy="44" rx="6" ry="11" fill="#ffb347" style={{ animationDelay: `${i * 0.2}s` }} />
              ) : (
                <path className="smoke" d={`M${x} 48 q-6 -10 0 -18 q6 -8 0 -16`} stroke="#cdbfd0" strokeWidth="2" fill="none" />
              )}
            </g>
          ))}
        </svg>
      </button>
      <p className="hint">{blown ? "ขอพรให้เป็นจริงนะ ✨" : "แตะที่เค้กเพื่อเป่าเทียน"}</p>
    </section>
  );
}

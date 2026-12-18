import { useState } from "react";

const BIRTHDAY = "2000-12-23"; // 23/12/2000

export default function DateGate({ onPass }) {
  const [value, setValue] = useState("");
  const [popup, setPopup] = useState(false);

  const check = () => (value === BIRTHDAY ? onPass() : setPopup(true));

  return (
    <section className="card gate">
      <h1>มีเซอร์ไพรส์จ๊ะ 🎁</h1>
      <p>ใส่วันเดือนปีเกิดของเบบี๋ตัวใหญ่ เพื่อเปิดของขวัญ</p>
      <input type="date" value={value} onChange={(e) => setValue(e.target.value)} aria-label="วันเดือนปีเกิด" />
      <button className="btn" onClick={check} disabled={!value}>ตกลง</button>

      {popup && (
        <div className="overlay" role="alertdialog" aria-modal="true">
          <div className="card popup">
            <p>ใส่วันเกิดผิดจ๊ะ!!!</p>
            <button className="btn" onClick={() => setPopup(false)}>ลองอีกครั้ง</button>
          </div>
        </div>
      )}
    </section>
  );
}

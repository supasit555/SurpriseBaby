import { useState } from "react";
import DateGate from "./components/DateGate.jsx";
import Wish from "./components/Wish.jsx";
import Gallery from "./components/Gallery.jsx";
import SpotifyPlayer from "./components/SpotifyPlayer.jsx";

export default function App() {
  const [page, setPage] = useState("gate"); // gate -> wish -> gallery

  return (
    <main className="stage">
      {page === "gate" && <DateGate onPass={() => setPage("wish")} />}
        {/* mount หลังผ่านหน้าแรก เพื่อให้เล่นต่อเนื่องข้ามหน้า */}
      {page !== "gate" && <SpotifyPlayer />}
      {page === "wish" && <Wish onBlow={() => setPage("gallery")} />}
      {page === "gallery" && <Gallery onBack={() => setPage("wish")} />}
      
    </main>
  );
}
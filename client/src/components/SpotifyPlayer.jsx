import { useEffect, useRef } from "react";

// ใส่ ID ของเพลง: เปิดเพลงใน Spotify → Share → Copy link
// https://open.spotify.com/track/XXXXXXXX?si=...  → เอาเฉพาะ XXXXXXXX  https://open.spotify.com/track/4PTIM7bDzag5dQ8MHoqAxl?si=e2f23e2a07f24400
const TRACK_ID = "4PTIM7bDzag5dQ8MHoqAxl?si=e2f23e2a07f24400";

export default function SpotifyPlayer() {
  const holderRef = useRef(null);

  useEffect(() => {
    let controller;
    let lastPos = 0;
    let lastDur = 0;

    const init = (IFrameAPI) => {
      IFrameAPI.createController(
        holderRef.current,
        { uri: `spotify:track:${TRACK_ID}`, width: "100%", height: 80, theme: 0 },
        (ctrl) => {
          controller = ctrl;
          ctrl.addListener("ready", () => ctrl.play());
          ctrl.addListener("playback_update", (e) => {
            const { position, duration, isPaused } = e.data;
            // เพลงจบ (หยุดใกล้ท้ายเพลง) → เล่นซ้ำ
            if (isPaused && lastDur > 0 && lastDur - lastPos < 2500 && position < lastPos) {
              ctrl.restart();
            }
            lastPos = position;
            lastDur = duration;
          });
        }
      );
    };

    if (window.SpotifyIframeApi) {
      init(window.SpotifyIframeApi);
    } else {
      window.onSpotifyIframeApiReady = (api) => {
        window.SpotifyIframeApi = api;
        init(api);
      };
      if (!document.getElementById("spotify-iframe-api")) {
        const s = document.createElement("script");
        s.id = "spotify-iframe-api";
        s.src = "https://open.spotify.com/embed/iframe-api/v1";
        s.async = true;
        document.body.appendChild(s);
      }
    }

    return () => controller?.destroy?.();
  }, []);

  return (
    <div className="spotify">
      <div ref={holderRef} />
    </div>
  );
}
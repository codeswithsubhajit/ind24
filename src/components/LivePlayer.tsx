import { useEffect, useRef } from "react";
import Hls from "hls.js";

export default function LivePlayer() {
  // ✅ Add proper type to fix TS errors
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      if (Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource("https://stream.ind24.tv/liveTv/tv.m3u8");
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, function () {
          video.play().catch(err => console.error("Playback error", err));
        });
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = "https://stream.ind24.tv/liveTv/tv.m3u8";
        video.addEventListener("loadedmetadata", () => {
          video.play().catch(err => console.error("Playback error", err));
        });
      }
    }
  }, []);

  return (
    <div className="live-stream-container">
      <div className="stream-header">
        <span className="live-badge">LIVE</span>
        <h4>IND24 TV Live Stream</h4>
        <div className="stream-controls">
          <button className="quality-btn">Quality</button>
          <button className="fullscreen-btn">
            <i className="fas fa-expand"></i>
          </button>
        </div>
      </div>

      <div className="video-js-container">
        <video
          ref={videoRef}
          className="video-js vjs-default-skin"
          poster="https://img.ind24.tv/logo/thumbnail.png"
          playsInline
          autoPlay
          muted
          preload="auto"
          style={{ width: "100%", height: "100%" }}
          controls
        >
          <p className="vjs-no-js">
            To view this live stream, please enable JavaScript or try a different browser.
          </p>
        </video>
        <div className="stream-status"></div>
      </div>
    </div>
  );
}

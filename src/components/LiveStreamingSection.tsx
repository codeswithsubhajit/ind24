

import { useState, useEffect } from "react";
import LivePlayer from "./LivePlayer";
import YouTubeFallback from "./YouTubeFallback";
import AdSection from "../components/AdSection";
import type { JSX } from "react";

export default function LiveStreamingSection(): JSX.Element {
  const [showYouTube, setShowYouTube] = useState(false);

  useEffect(() => {
    const displayYouTube = () => {
      setShowYouTube(true);
      // Hide after 30 seconds (adjust as needed)
      setTimeout(() => setShowYouTube(false), 30_000);
    };

    // Show immediately on mount
    displayYouTube();

    // Repeat every 5 minutes (5 * 60 * 1000 ms)
    const intervalId = setInterval(displayYouTube, 1 * 60_000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <section className="space-top firstSection">
      <div className="container">
        <div className="row">
          {/* Left side: Live & YouTube */}
          <div className="col-xl-9 mt-4 mt-xl-0" id="videoSec">
            <div className="dark-theme img-overlay2 liveNews">
              <LivePlayer />
            </div>
            {showYouTube && <YouTubeFallback />}
          </div>

          {/* Right side: Ads */}
          <div className="col-xl-3 mt-35 mt-xl-0">
            <AdSection />
          </div>
        </div>
      </div>
    </section>
  );
}


"use client";

import { useEffect, useState, type RefObject } from "react";

const fmt = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Live "00:07 / 00:29" readout for a playing video: the site's signature tag. */
export default function Timecode({ videoRef }: { videoRef: RefObject<HTMLVideoElement | null> }) {
  const [time, setTime] = useState({ now: 0, total: 0 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const update = () => setTime({ now: video.currentTime, total: video.duration || 0 });
    video.addEventListener("timeupdate", update);
    video.addEventListener("loadedmetadata", update);
    return () => {
      video.removeEventListener("timeupdate", update);
      video.removeEventListener("loadedmetadata", update);
    };
  }, [videoRef]);

  return (
    <span className="tabular-nums">
      {fmt(time.now)} / {fmt(time.total)}
    </span>
  );
}

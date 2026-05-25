"use client"
import { useEffect } from "react";

export function useVideoObserver(
  ref: React.RefObject<HTMLVideoElement | null>
) {
  useEffect(() => {
    const video = ref.current;

    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play();
        } else {
          video.pause();
        }
      },
      {
        threshold: 0.7,
      }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, [ref]);
}
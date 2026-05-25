Cơ chế sẽ là lấy video hiện tại bằng useRef sau đó dùng useEffect để kiểm tra sự thay đổi nếu video chiếm 70% màn hình thì play ngược lại video sẽ bị pause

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

Cơ chế sẽ là lấy video hiện tại bằng useRef sau đó dùng useEffect để kiểm tra sự thay đổi nếu video chiếm 70% màn hình thì play ngược lại video sẽ bị pause

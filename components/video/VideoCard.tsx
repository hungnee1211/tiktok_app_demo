"use client"
import { useRef, useState } from "react";
import { VideoMockData } from "@/mockdata/video";
import VideoActions from "./VideoActions";
import VideoInfo from "./VideoInfo";
import { useVideoObserver } from "@/hook/useVideoObserver";

interface Props {
  video: VideoMockData;
}

export default function VideoCard({ video }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);

  useVideoObserver(videoRef);

  const handleToggleVideo = () => {
    const videoElement = videoRef.current;

    if (!videoElement) return;

    if (videoElement.paused) {
      videoElement.play();
      setIsPlaying(true);
    } else {
      videoElement.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div
      className="
        h-screen
        w-full
        flex
        justify-center
        items-center
        snap-start
        bg-black
      "
    >
      <div
        className="
          relative
          h-full
          w-full
          max-w-[420px]
          overflow-hidden
        "
      >
        <video
          ref={videoRef}
          src={video.videoUrl}
          className="w-full h-full object-cover"
          loop
          playsInline
          muted
          onClick={handleToggleVideo}
        />

        <div
          className="
            absolute
            bottom-6
            left-4
            right-4
            flex
            justify-between
            items-end
          "
        >
          <VideoInfo
            authorName={video.authorName}
            description={video.description}
          />

          <VideoActions
            likesCount={video.likesCount}
          />
        </div>
      </div>
    </div>
  );
}
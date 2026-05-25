import { MOCK_VIDEOS } from "@/mockdata/video";
import VideoCard from "./VideoCard";

export default function VideoFeed() {
  return (
    <div
      className="
        h-screen
        overflow-y-scroll
        snap-y
        snap-mandatory
      "
    >
      {MOCK_VIDEOS.map((video) => (
        <VideoCard
          key={video.id}
          video={video}
        />
      ))}
    </div>
  );
}
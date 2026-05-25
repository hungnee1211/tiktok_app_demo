import BottomNav from "@/components/layout/BottomNav";
import Sidebar from "@/components/layout/SideBar";
import VideoFeed from "@/components/video/VideoFeed";

export default function Home() {
  return (
    <main className="bg-black">
      <Sidebar />

      <BottomNav />

      <VideoFeed />
    </main>
  );
}
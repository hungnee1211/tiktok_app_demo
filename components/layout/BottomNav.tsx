import {
  Home,
  Compass,
  User,
} from "lucide-react";

export default function BottomNav() {
  return (
    <nav
      className="
        md:hidden
        fixed
        bottom-0
        left-0
        right-0
        h-16
        bg-black
        text-white
        flex
        items-center
        justify-around
        z-50
      "
    >
      <Home />

      <Compass />

      <User />
    </nav>
  );
}
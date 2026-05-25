import {
    Home,
    Compass,
    User,
} from "lucide-react";

export default function Sidebar() {
    return (
        <aside
            className="
        hidden
        md:flex
        fixed
        left-0
        top-0
        h-screen
        w-20
        bg-black
        text-white
        flex-col
        items-center
        justify-center
        gap-10
        z-50
      "
        >
            <Home />

            <Compass />

            <User />
        </aside>
    );
}
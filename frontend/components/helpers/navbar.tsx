import Link from "next/link";
import { Button } from "../ui/button";
import { SidebarTrigger } from "../ui/sidebar";
import { User } from "lucide-react";

const Navbar = () => {
  return (
    <header className="w-full sticky top-4 z-50 flex h-16 shrink-0 items-center justify-between rounded-full bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-800/50 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] px-6 transition-all duration-500 hover:shadow-[0_8px_32px_0_rgba(31,38,135,0.15)]">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div className="h-4 w-px bg-gray-300/50 dark:bg-gray-700/50" />
        <Link
          href="/"
          className="flex items-center gap-2 group/logo hover:opacity-90 transition-all duration-300"
        >
          <div className="relative w-8 h-8 flex items-center justify-center overflow-hidden rounded-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-600 transition-transform duration-500 group-hover/logo:scale-110" />
            <span className="relative text-white font-bold text-xs tracking-tighter">
              SG
            </span>
          </div>
          <span className="text-sm font-bold tracking-tight text-gray-800 dark:text-gray-200 group-hover/logo:translate-x-0.5 transition-transform duration-300">
            StudyGate
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-3">
        {/* TODO: User menu */}
        <Button size={"sm"}>
          <User />
        </Button>
      </div>
    </header>
  );
};

export default Navbar;

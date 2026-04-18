import { useTheme } from "@/context/theme-provider";
import { Link } from "react-router-dom";
import { Sun, Moon } from "lucide-react";

const Header = () => {
  // Toggle theme
  const {theme, setTheme} = useTheme();
  const isDark = theme === "dark";
  
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur py-2 supports-backdrop-filter:bg-background/40">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to={"/"}>
          <div className={`bg-white rounded-full p-1 h-15 w-30 flex items-center justify-center flex-col ${isDark ? "border-0" : "border-4"}`}>
            <img src="/logo.png" alt="Aether Logo" className="h-10 w-10" />
            <p className="text-[10px] text-black font-bold">Aether Weather</p>
          </div>
        </Link>

        <div>
          {/* Search */}
          {/* Theme toggle */}
          <div onClick={() => setTheme(isDark ? "light" : "dark")} className="cursor-pointer">
            <div className="relative group">
                <div className="absolute left-5 top-10 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 dark:bg-gray-100 text-white dark:text-black text-[12px] rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {isDark ? "Enable light mode" : "Enable dark mode"}
                </div>
            {/* Icon */}
            {isDark ? (
              <Sun className="h-6 w-6 text-yellow-500 rotate-0 transition-all"/>
            ) : (
              <Moon className="h-6 w-6 text-blue-500 rotate-0 transition-all"/>
            )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

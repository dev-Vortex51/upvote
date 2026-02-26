import { memo, FC } from "react";
import { ChevronUp, Plus, LogIn, Search } from "lucide-react";

interface HeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  onSubmitClick: () => void;
  isMobile: boolean;
}

/**
 * Header Component
 * Top navigation bar with logo, search, and auth buttons
 */
const Header: FC<HeaderProps> = memo(
  ({ search, onSearchChange, onSubmitClick, isMobile }) => {
    return (
      <header className="sticky top-0 z-40 bg-[#f8f7f4]/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-2xl mx-auto px-3 sm:px-4">
          {/* Top row */}
          <div className="h-14 sm:h-16 flex items-center justify-between gap-3">
            {/* Logo */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="w-7 h-7 bg-amber-400 rounded-lg flex items-center justify-center shadow-sm">
                <ChevronUp
                  size={15}
                  strokeWidth={3}
                  className="text-stone-900"
                />
              </div>
              <span className="text-base sm:text-lg font-black text-stone-900 tracking-tight">
                Up<span className="text-amber-400">Vote</span>
              </span>
            </div>

            {/* Search — inline on md+ */}
            <div className="hidden md:flex flex-1 max-w-xs relative">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"
              />
              <input
                type="search"
                aria-label="Search ideas"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search ideas…"
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-stone-200 bg-white text-sm text-stone-800 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-300 transition-all"
              />
            </div>

            {/* Auth */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
                <LogIn size={14} />
                Log In
              </button>
              <button className="hidden sm:block px-3.5 py-1.5 rounded-lg bg-stone-900 text-white text-sm font-medium hover:bg-amber-400 hover:text-stone-900 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
                Sign Up
              </button>
              {/* Mobile: icon only */}
              <button
                aria-label="Log in"
                className="sm:hidden p-2 rounded-xl text-stone-500 hover:bg-stone-100 transition-colors"
              >
                <LogIn size={18} />
              </button>
            </div>
          </div>

          {/* Mobile search row */}
          <div className="md:hidden pb-2.5">
            <div className="relative">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"
              />
              <input
                type="search"
                aria-label="Search ideas"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search ideas…"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-stone-200 bg-white text-sm text-stone-800 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-300 transition-all"
              />
            </div>
          </div>
        </div>
      </header>
    );
  },
);

Header.displayName = "Header";

export default Header;

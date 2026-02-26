import { memo, FC } from "react";
import { TrendingUp, Clock } from "lucide-react";

interface SortToggleProps {
  sort: "top" | "recent";
  onChange: (sort: "top" | "recent") => void;
}

/**
 * SortToggle Component
 * Provides a toggle between "Top" and "Recent" sorting options
 */
const SortToggle: FC<SortToggleProps> = memo(({ sort, onChange }) => {
  const sortOptions = [
    { value: "top" as const, label: "Top", Icon: TrendingUp },
    { value: "recent" as const, label: "Recent", Icon: Clock },
  ];

  return (
    <div
      role="radiogroup"
      aria-label="Sort ideas"
      className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl"
    >
      {sortOptions.map(({ value, label, Icon }) => (
        <button
          key={value}
          role="radio"
          aria-checked={sort === value}
          onClick={() => onChange(value)}
          className={[
            "flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium",
            "transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400",
            sort === value
              ? "bg-white text-stone-900 shadow-sm"
              : "text-stone-500 hover:text-stone-700",
          ].join(" ")}
        >
          <Icon size={13} strokeWidth={2} />
          {label}
        </button>
      ))}
    </div>
  );
});

SortToggle.displayName = "SortToggle";

export default SortToggle;

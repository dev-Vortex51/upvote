import { memo, FC } from "react";
import { ChevronUp } from "lucide-react";

/**
 * EmptyState Component
 * Displayed when no ideas match the current filters
 */
const EmptyState: FC = memo(() => {
  return (
    <div className="text-center py-14 sm:py-20">
      <ChevronUp size={32} className="mx-auto mb-3 text-stone-200" />
      <p className="font-semibold text-stone-400 text-sm">No ideas found.</p>
      <p className="text-xs text-stone-300 mt-1">
        Try a different search term.
      </p>
    </div>
  );
});

EmptyState.displayName = "EmptyState";

export default EmptyState;

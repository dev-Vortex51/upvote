import { memo, FC } from "react";
import { ChevronUp } from "lucide-react";

interface UpvoteButtonProps {
  votes: number;
  voted: boolean;
  onVote: (ideaId: number) => void;
  ideaId: number;
  size?: "sm" | "md";
}

/**
 * UpvoteButton Component
 * Displays a vote count with an upvote button
 */
const UpvoteButton: FC<UpvoteButtonProps> = memo(
  ({ votes, voted, onVote, ideaId, size = "md" }) => {
    const isSmall = size === "sm";

    return (
      <button
        aria-label={
          voted ? `Remove upvote, ${votes} votes` : `Upvote, ${votes} votes`
        }
        aria-pressed={voted}
        onClick={(e) => {
          e.stopPropagation();
          onVote(ideaId);
        }}
        className={[
          "group flex flex-col items-center justify-center gap-0.5 shrink-0 rounded-xl border-2",
          "transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-amber-400",
          isSmall ? "w-11 min-h-[52px]" : "w-14 min-h-[64px]",
          voted
            ? "border-amber-400 bg-amber-400 text-stone-900 shadow-[0_0_16px_rgba(251,191,36,0.35)]"
            : "border-stone-200 bg-white text-stone-400 hover:border-amber-300 hover:text-amber-500 hover:bg-amber-50 hover:shadow-[0_2px_12px_rgba(251,191,36,0.18)]",
        ].join(" ")}
      >
        <ChevronUp
          size={isSmall ? 14 : 18}
          strokeWidth={2.5}
          className={`transition-transform duration-200 ${
            !voted ? "group-hover:-translate-y-0.5" : ""
          }`}
        />
        <span
          className={`font-bold tabular-nums leading-none ${
            isSmall ? "text-xs" : "text-sm"
          }`}
        >
          {votes}
        </span>
      </button>
    );
  },
);

UpvoteButton.displayName = "UpvoteButton";

export default UpvoteButton;

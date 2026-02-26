import { memo, type FC } from "react";
import type { Idea } from "../types/index";

interface StatsBarProps {
  ideas: Idea[];
}

/**
 * StatsBar Component
 * Displays aggregate statistics about ideas and votes
 */
const StatsBar: FC<StatsBarProps> = memo(({ ideas }) => {
  const totalVotes = ideas.reduce((sum, idea) => sum + idea.votes, 0);
  const votedCount = ideas.filter((idea) => idea.voted).length;

  const stats = [
    { label: "Ideas", value: ideas.length },
    { label: "Total Votes", value: totalVotes.toLocaleString() },
    { label: "You Voted", value: votedCount },
  ];

  return (
    <div className="grid grid-cols-3 gap-2 bg-white border border-stone-200 rounded-2xl p-3 sm:p-4 mb-4 sm:mb-6">
      {stats.map(({ label, value }) => (
        <div key={label} className="text-center">
          <div className="text-base sm:text-2xl font-black text-stone-900 tabular-nums">
            {value}
          </div>
          <div className="text-[10px] sm:text-xs text-stone-400 font-medium mt-0.5 leading-tight">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
});

StatsBar.displayName = "StatsBar";

export default StatsBar;

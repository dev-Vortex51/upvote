import { memo, type FC } from "react";
import { timeAgo, truncate } from "../utils/formatters";
import UpvoteButton from "./UpvoteButton";
import type { Idea } from "../types/index";

interface IdeaCardProps {
  idea: Idea;
  onVote: (ideaId: number) => void;
  voteSize: "sm" | "md";
  descLen: number;
}

/**
 * IdeaCard Component
 * Displays a single feature idea with vote button, title, description, and metadata
 */
const IdeaCard: FC<IdeaCardProps> = memo(
  ({ idea, onVote, voteSize, descLen }) => (
    <article className="flex gap-3 items-start bg-white border border-stone-200 rounded-2xl p-4 sm:p-5 hover:border-stone-300 hover:shadow-[0_4px_24px_rgba(0,0,0,0.07)] transition-all duration-200 group">
      <UpvoteButton
        votes={idea.votes}
        voted={idea.voted}
        onVote={onVote}
        ideaId={idea.id}
        size={voteSize}
      />
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-stone-900 text-sm sm:text-[15px] leading-snug mb-1.5 group-hover:text-stone-700 transition-colors">
          {idea.title}
        </h3>
        <p className="text-stone-400 text-xs sm:text-sm leading-relaxed mb-2.5">
          {truncate(idea.description, descLen)}
        </p>
        <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-stone-400">
          <span className="inline-flex items-center bg-stone-100 text-stone-500 px-2 py-0.5 rounded-full font-medium truncate max-w-[120px]">
            @{idea.author}
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={idea.createdAt.toISOString()}>
            {timeAgo(idea.createdAt)}
          </time>
        </div>
      </div>
    </article>
  ),
);

IdeaCard.displayName = "IdeaCard";

export default IdeaCard;

import type { FC } from "react";
import { useIdeas } from "../hooks/useIdeas";
import { useIdeaFilters } from "../hooks/useIdeaFilters";
import { useResponsive } from "../hooks/useResponsive";
import { useModal } from "../hooks/useModal";
import Header from "../components/Header";
import Hero from "../components/Hero";
import StatsBar from "../components/StatsBar";
import SortToggle from "../components/SortToggle";
import IdeaCard from "../components/IdeaCard";
import EmptyState from "../components/EmptyState";
import Footer from "../components/Footer";
import MobileBottomBar from "../components/MobileBottomBar";

const UpVoteBoard: FC = () => {
  const { ideas, handleVote } = useIdeas();
  const { sortedIdeas, sort, setSort, search, setSearch } =
    useIdeaFilters(ideas);
  const { open: openModal } = useModal();
  const { isMobile, voteSize, descLen } = useResponsive();

  return (
    <div
      className="min-h-screen bg-[#f8f7f4] font-sans"
      style={{ paddingBottom: isMobile ? "88px" : "0" }}
    >
      <Header
        search={search}
        onSearchChange={setSearch}
        onSubmitClick={openModal}
        isMobile={isMobile}
      />

      <main className="max-w-2xl mx-auto px-3 sm:px-4 py-5 sm:py-10">
        <Hero onSubmitClick={openModal} isMobile={isMobile} />

        <StatsBar ideas={ideas} />

        {/* Controls */}
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <SortToggle sort={sort} onChange={setSort} />
          <span className="text-xs text-stone-400 font-medium tabular-nums">
            {sortedIdeas.length} {sortedIdeas.length === 1 ? "idea" : "ideas"}
          </span>
        </div>

        <div className="h-px bg-stone-200 mb-3 sm:mb-5" />

        {/* Feed */}
        <section aria-label="Feature ideas" className="space-y-2 sm:space-y-3">
          {sortedIdeas.map((idea) => (
            <IdeaCard
              key={idea.id}
              idea={idea}
              onVote={handleVote}
              voteSize={voteSize}
              descLen={descLen}
            />
          ))}
        </section>

        {/* Empty state */}
        {sortedIdeas.length === 0 && <EmptyState />}
      </main>

      <Footer />

      <MobileBottomBar onSubmitClick={openModal} />
    </div>
  );
};

export default UpVoteBoard;

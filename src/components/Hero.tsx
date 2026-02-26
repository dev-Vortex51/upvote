import { memo, type FC } from "react";
import { Plus } from "lucide-react";
import { Modal } from "./Modal";
import SubmitModal from "./SubmitModal";

interface HeroProps {
  onSubmitClick: () => void;
  isMobile: boolean;
}

/**
 * Hero Component
 * Page title and submit button section
 */
const Hero: FC<HeroProps> = memo(({ isMobile }) => {
  return (
    <div className="mb-4 sm:mb-6">
      <span className="text-[10px] sm:text-xs font-semibold text-amber-500 uppercase tracking-widest">
        Feature Board
      </span>
      <div className="flex items-center justify-between gap-3 mt-1">
        <h1 className="text-lg sm:text-2xl font-black text-stone-900 tracking-tight leading-tight">
          {isMobile ? "What do we build next?" : "What should we build next?"}
        </h1>
        {/* Desktop CTA */}
        <Modal>
          <Modal.Open opens="submit-idea">
            <button className="hidden sm:flex shrink-0 items-center gap-2 px-4 py-2.5 rounded-xl bg-stone-900 text-white text-sm font-semibold hover:bg-amber-400 hover:text-stone-900 transition-all duration-200 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2">
              <Plus size={15} strokeWidth={2.5} />
              Submit Idea
            </button>
          </Modal.Open>
          <SubmitModal onSubmit={() => {}} name="submit-idea" />
        </Modal>
      </div>
      <p className="text-stone-400 text-xs sm:text-sm mt-1">
        Vote on ideas or submit your own.
      </p>
    </div>
  );
});

Hero.displayName = "Hero";

export default Hero;

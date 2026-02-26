import { memo, type FC } from "react";
import { Plus } from "lucide-react";
import { Modal } from "./Modal";
import SubmitModal from "./SubmitModal";

interface MobileBottomBarProps {
  onSubmitClick: () => void;
}

/**
 * MobileBottomBar Component
 * Fixed bottom bar for mobile with submit button
 */
const MobileBottomBar: FC<MobileBottomBarProps> = memo(() => {
  return (
    <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 px-4 py-3">
      <Modal>
        <Modal.Open opens="submit-idea">
          <button className="w-full flex items-center justify-center gap-2 bg-stone-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-amber-400 hover:text-stone-900 transition-all duration-200 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
            <Plus size={16} strokeWidth={2.5} />
            Submit Idea
          </button>
        </Modal.Open>
        <SubmitModal onSubmit={() => {}} name="submit-idea" />
      </Modal>
    </div>
  );
});

MobileBottomBar.displayName = "MobileBottomBar";

export default MobileBottomBar;

import { FC, memo } from "react";
import { Zap } from "lucide-react";
import { Modal, useModalContext } from "./Modal"; // Import context to access the close function
import { useSubmitForm } from "../hooks/useSubmitForm";

interface SubmitModalProps {
  onSubmit: (data: { title: string; description: string }) => void;
  name?: string; // Added so you can link this window to a specific trigger
  onClose?: () => void; // Optional: in case parent still needs to know it closed
}

/**
 * SubmitModal Component
 * Now fully integrated with the compound Modal pattern
 */
const SubmitModal: FC<SubmitModalProps> = memo(
  ({ onSubmit, name = "submit-idea", onClose }) => {
    // Grab the internal close function from our new Modal context
    const { close } = useModalContext();

    // Combine context close with the optional parent onClose prop
    const handleClose = () => {
      close();
      if (onClose) onClose();
    };

    const {
      title,
      description,
      error,
      inputRef,
      setTitle,
      setDescription,
      setError,
      handleSubmit,
      handleKeyDown,
    } = useSubmitForm(onSubmit, handleClose);

    return (
      <Modal.Window name={name}>
        <div onKeyDown={handleKeyDown} className="w-full">
          {/* Mobile drag handle */}
          <div
            className="flex justify-center pt-3 pb-1 sm:hidden"
            aria-hidden="true"
          >
            <div className="w-10 h-1 rounded-full bg-stone-200" />
          </div>

          {/* Desktop accent bar */}
          <div className="hidden sm:block h-1 bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400" />

          <Modal.Header
            title="Suggest a Feature"
            subtitle="New Idea"
            icon={<Zap size={13} fill="currentColor" />}
          />

          <Modal.Body className="space-y-4">
            <div>
              <label
                htmlFor="idea-title"
                className="block text-sm font-semibold text-stone-700 mb-1.5"
              >
                Title <span className="text-red-400">*</span>
              </label>
              <input
                id="idea-title"
                ref={inputRef}
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setError("");
                }}
                placeholder="Short, descriptive title..."
                aria-required="true"
                className={`w-full px-4 py-3 rounded-xl border text-sm text-stone-900 placeholder:text-stone-300 bg-stone-50 focus:outline-none focus:ring-2 focus:bg-white transition-all ${
                  error
                    ? "border-red-300 focus:ring-red-200"
                    : "border-stone-200 focus:ring-amber-200 focus:border-amber-300"
                }`}
              />
              {error && (
                <p
                  role="alert"
                  className="mt-1.5 text-xs text-red-500 font-medium"
                >
                  {error}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="idea-desc"
                className="block text-sm font-semibold text-stone-700 mb-1.5"
              >
                Description{" "}
                <span className="text-stone-400 font-normal">(optional)</span>
              </label>
              <textarea
                id="idea-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Provide more details about your idea..."
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm text-stone-900 placeholder:text-stone-300 bg-stone-50 resize-none focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-300 focus:bg-white transition-all"
              />
            </div>
          </Modal.Body>

          <Modal.Footer hint="⌘ Enter to submit">
            {/* Use the new cloneElement pattern: wrap an actual button */}
            <Modal.Close>
              <button
                type="button"
                className="text-sm text-stone-500 font-medium hover:text-stone-800 transition-colors focus:outline-none focus-visible:underline"
              >
                Cancel
              </button>
            </Modal.Close>

            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-stone-900 text-white text-sm font-semibold hover:bg-amber-400 hover:text-stone-900 transition-all duration-200 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
            >
              <Zap size={14} />
              Post Idea
            </button>
          </Modal.Footer>
        </div>
      </Modal.Window>
    );
  },
);

SubmitModal.displayName = "SubmitModal";

export default SubmitModal;

{
  /* <Modal>
  <Modal.Open opens="submit-idea">
    <button className="bg-amber-400 px-4 py-2 rounded-lg">Suggest Feature</button>
  </Modal.Open>


  <SubmitModal onSubmit={handleIdeaSubmit} name="submit-idea" />
</Modal> */
}

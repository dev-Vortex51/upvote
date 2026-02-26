import { memo, FC } from "react";

/**
 * Footer Component
 * Page footer with attribution (desktop only)
 */
const Footer: FC = memo(() => {
  return (
    <footer className="hidden sm:block text-center py-8 text-xs text-stone-300">
      Built with UpVote ·{" "}
      <span className="text-amber-400">Your voice shapes the product.</span>
    </footer>
  );
});

Footer.displayName = "Footer";

export default Footer;

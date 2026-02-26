import { useMemo } from "react";
import type { UseResponsiveReturn } from "../types/index";
import { useWindowSize } from "./useWindowSize";

/**
 * Custom hook for responsive breakpoints and responsive values
 * Returns computed values based on current viewport width
 *
 * @returns Responsive state and computed values
 */
export function useResponsive(): UseResponsiveReturn {
  const width = useWindowSize();

  const responsive = useMemo(() => {
    const isMobile = width < 640; // sm breakpoint
    const isTablet = width >= 640 && width < 768; // md breakpoint
    const isDesktop = width >= 768;
    const isXSmall = width < 400; // very small phones

    // Computed responsive values
    const voteSize = isXSmall ? ("sm" as const) : ("md" as const);
    const descLen = isXSmall ? 70 : isMobile ? 95 : 120;

    return {
      width,
      isMobile,
      isTablet,
      isDesktop,
      isXSmall,
      voteSize,
      descLen,
    };
  }, [width]);

  return responsive;
}

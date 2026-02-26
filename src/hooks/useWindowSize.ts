import { useState, useEffect } from "react";

/**
 * Custom hook to track window width
 * Returns the current window width and updates on resize
 * @returns Current window width in pixels
 */
export function useWindowSize(): number {
  const [width, setWidth] = useState<number>(
    typeof window !== "undefined" ? window.innerWidth : 768,
  );

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return width;
}

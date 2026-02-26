import { useState, useCallback } from "react";
import type { UseModalReturn } from "../types/index";

/**
 * Custom hook to manage modal open/close state
 *
 * @param initialState - Initial open state (default: false)
 * @returns Modal state and handlers
 */
export function useModal(initialState: boolean = false): UseModalReturn {
  const [isOpen, setIsOpen] = useState<boolean>(initialState);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((prev) => !prev), []);

  return {
    isOpen,
    open,
    close,
    toggle,
  };
}

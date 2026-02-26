import { useState, useCallback, useEffect, useRef } from "react";
import type { UseSubmitFormReturn } from "../types/index";

/**
 * Custom hook to manage form state and submission logic
 * Handles form validation, keyboard events, and focus management
 *
 * @param onSubmit - Callback when form is submitted
 * @param onClose - Callback when form should close
 * @returns Form state and handlers
 */
export function useSubmitForm(
  onSubmit: (data: { title: string; description: string }) => void,
  onClose: () => void,
): UseSubmitFormReturn {
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [error, setError] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);

  /**
   * Manage focus and body scroll on mount/unmount
   */
  useEffect(() => {
    // Small delay ensures the animation starts before focus
    const timeoutId = setTimeout(() => inputRef.current?.focus(), 50);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      clearTimeout(timeoutId);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  /**
   * Reset form to initial state
   */
  const resetForm = useCallback(() => {
    setTitle("");
    setDescription("");
    setError("");
  }, []);

  /**
   * Handle form submission with validation
   */
  const handleSubmit = useCallback(() => {
    if (!title.trim()) {
      setError("Title is required.");
      return;
    }
    onSubmit({ title: title.trim(), description: description.trim() });
    resetForm();
    onClose();
  }, [title, description, onSubmit, onClose]);

  /**
   * Handle keyboard events (Escape and Cmd/Ctrl+Enter)
   */
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Escape") {
        onClose();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        handleSubmit();
      }
    },
    [onClose, handleSubmit],
  );

  return {
    title,
    description,
    error,
    inputRef,
    setTitle,
    setDescription,
    setError,
    handleSubmit,
    handleKeyDown,
    resetForm,
  };
}

import { useState, useCallback } from "react";
import type { Idea, UseIdeasReturn } from "../types/index";
import { INITIAL_IDEAS } from "../data/initialIdeas";

/**
 * Custom hook to manage ideas state and operations
 * Handles voting and submitting new ideas
 *
 * @returns Ideas state and handlers
 */
export function useIdeas(): UseIdeasReturn {
  const [ideas, setIdeas] = useState<Idea[]>(INITIAL_IDEAS);

  /**
   * Toggle vote status for an idea
   * @param id - The ID of the idea to vote on
   */
  const handleVote = useCallback((id: number) => {
    setIdeas((prevIdeas) =>
      prevIdeas.map((idea) =>
        idea.id === id
          ? {
              ...idea,
              voted: !idea.voted,
              votes: idea.voted ? idea.votes - 1 : idea.votes + 1,
            }
          : idea,
      ),
    );
  }, []);

  /**
   * Add a new idea to the board
   * @param newIdea - The new idea object with title and description
   */
  const handleSubmit = useCallback(
    ({ title, description }: { title: string; description: string }) => {
      setIdeas((prevIdeas) => [
        {
          id: Date.now(),
          title,
          description: description || "No description provided.",
          author: "you",
          votes: 1,
          createdAt: new Date(),
          voted: true,
        },
        ...prevIdeas,
      ]);
    },
    [],
  );

  return {
    ideas,
    handleVote,
    handleSubmit,
  };
}

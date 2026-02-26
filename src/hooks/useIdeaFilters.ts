import { useState, useMemo } from "react";
import type { Idea, UseIdeaFiltersReturn } from "../types/index";

/**
 * Custom hook to manage idea filtering and sorting
 *
 * @param ideas - Array of idea objects to filter and sort
 * @returns Filter state and sorted ideas
 */
export function useIdeaFilters(ideas: Idea[]): UseIdeaFiltersReturn {
  const [sort, setSort] = useState<"top" | "recent">("top");
  const [search, setSearch] = useState<string>("");

  /**
   * Filter and sort ideas based on search query and sort order
   */
  const sortedIdeas = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = query
      ? ideas.filter(
          (idea) =>
            idea.title.toLowerCase().includes(query) ||
            idea.description.toLowerCase().includes(query),
        )
      : ideas;

    return [...filtered].sort((a, b) =>
      sort === "top"
        ? b.votes - a.votes
        : b.createdAt.getTime() - a.createdAt.getTime(),
    );
  }, [ideas, sort, search]);

  return {
    sortedIdeas,
    sort,
    setSort,
    search,
    setSearch,
  };
}

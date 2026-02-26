/**
 * Type definitions for the UpVote application
 */

export interface Idea {
  id: number;
  title: string;
  description: string;
  author: string;
  votes: number;
  createdAt: Date;
  voted: boolean;
}

export interface UseIdeasReturn {
  ideas: Idea[];
  handleVote: (id: number) => void;
  handleSubmit: (newIdea: { title: string; description: string }) => void;
}

export interface UseIdeaFiltersReturn {
  sortedIdeas: Idea[];
  sort: "top" | "recent";
  setSort: (sort: "top" | "recent") => void;
  search: string;
  setSearch: (search: string) => void;
}

export interface UseModalReturn {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

export interface UseResponsiveReturn {
  width: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isXSmall: boolean;
  voteSize: "sm" | "md";
  descLen: number;
}

export interface UseSubmitFormReturn {
  title: string;
  description: string;
  error: string;
  inputRef: React.RefObject<HTMLInputElement>;
  setTitle: (value: string) => void;
  setDescription: (value: string) => void;
  setError: (value: string) => void;
  handleSubmit: () => void;
  handleKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  resetForm: () => void;
}

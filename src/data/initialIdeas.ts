import { Idea } from "../types/index";

/**
 * Initial set of feature ideas with mock data
 * In a real application, this would come from an API or database
 */
export const INITIAL_IDEAS: Idea[] = [
  {
    id: 1,
    title: "Dark mode support across the entire dashboard",
    description:
      "Many of us work late nights and the bright white interface causes significant eye strain. A proper dark mode with system-level detection would be a huge quality-of-life improvement for power users.",
    author: "maya_dev",
    votes: 312,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3),
    voted: false,
  },
  {
    id: 2,
    title: "CSV export for all data tables",
    description:
      "We need the ability to export filtered data views as CSV files. This would allow our team to perform deeper analysis in spreadsheet tools without manual copy-pasting.",
    author: "data_jin",
    votes: 278,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8),
    voted: false,
  },
  {
    id: 3,
    title: "Keyboard shortcuts for common actions",
    description:
      "Power users would benefit enormously from keyboard shortcuts. At minimum: submit idea (Cmd+Enter), search (Cmd+K), and toggle sort.",
    author: "shortcuts_sam",
    votes: 194,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    voted: true,
  },
  {
    id: 4,
    title: "Email digest for new feature requests",
    description:
      "A weekly or daily digest email summarizing top voted ideas would help stakeholders stay informed without needing to visit the board constantly.",
    author: "pm_priya",
    votes: 156,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48),
    voted: false,
  },
  {
    id: 5,
    title: "Public API for reading board data",
    description:
      "Expose a read-only API so teams can embed vote counts or idea lists in their own internal dashboards and wikis.",
    author: "api_alex",
    votes: 134,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72),
    voted: false,
  },
  {
    id: 6,
    title: "Merge duplicate feature requests",
    description:
      "Admins should be able to merge duplicate ideas so votes consolidate. This keeps the board clean and ensures popular ideas get proper visibility.",
    author: "ops_oliver",
    votes: 98,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 96),
    voted: false,
  },
  {
    id: 7,
    title: "Customizable notification preferences per idea",
    description:
      "Let users subscribe to specific ideas to receive notifications when the status changes or when comments are added.",
    author: "notif_nina",
    votes: 74,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 120),
    voted: false,
  },
  {
    id: 8,
    title: "Rich text editor for idea descriptions",
    description:
      "Support markdown or a basic rich text editor so submitters can format their ideas with bullet points, links, and code blocks for technical requests.",
    author: "rich_ravi",
    votes: 51,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 144),
    voted: false,
  },
];

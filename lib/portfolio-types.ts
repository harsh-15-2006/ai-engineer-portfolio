// Types for all portfolio content. The content itself lives in lib/portfolio-data.ts,
// so updating a project, link or achievement never needs a component change.

export type LinkItem = {
  label: string;
  href: string;
};

/** How a project was made. Shown on every card so team work is never presented as solo work. */
export type ProjectContext =
  | "Hackathon prototype"
  | "Team project"
  | "Academic project"
  | "Individual project"
  | "Work in progress";

export type ProjectStatus = "Completed prototype" | "Work in progress" | "Concept prototype";

export type Project = {
  slug: string;
  title: string;
  category: string;
  context: ProjectContext[];
  status: ProjectStatus;
  /** Event or period, only when a source confirms it. */
  when?: string;
  recognition?: string;
  /** Short poster label, taken only from recognition or status. */
  badge?: string;
  summary: string;
  problem: string;
  objective: string;
  /** What Harshini personally did. Left as a confirmation note when no source says. */
  role: string[];
  architecture: string[];
  implementation: string[];
  technologies: { name: string; usage: string }[];
  decisions: string[];
  challenges: { challenge: string; solution: string }[];
  /** Only outcomes with evidence. */
  outcomes: string[];
  learned: string[];
  future: string[];
  /** Features that are planned or mocked, listed so they are never mistaken for working ones. */
  notYetImplemented?: string[];
  images?: { src: string; alt: string }[];
  repo?: string;
  demo?: string;
  /** Items Harshini still needs to confirm; shown on the page as a visible note. */
  needsConfirmation?: string[];
  featured: boolean;
};

export type Experience = {
  organization: string;
  location: string;
  designation: string;
  period: string;
  duration: string;
  summary: string;
  responsibilities: string[];
  tools: string[];
  workCompleted: string[];
  skills: string[];
  needsConfirmation?: string[];
};

export type Achievement = {
  title: string;
  award: string;
  date?: string;
  description: string;
  project?: { title: string; slug: string };
  evidence?: LinkItem;
  needsConfirmation?: string;
};

export type SkillGroup = {
  title: string;
  items: { name: string; level?: string; evidence?: string }[];
};

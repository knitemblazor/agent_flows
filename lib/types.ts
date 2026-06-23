export interface QuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface Lesson {
  slug: string;
  title: string;
  /** ~1 line shown in lists */
  summary: string;
  /** estimated minutes to complete */
  minutes: number;
  /** markdown body */
  content: string;
  quiz: QuizQuestion[];
}

export interface Module {
  title: string;
  lessons: Lesson[];
}

export interface Track {
  slug: string;
  title: string;
  /** short tagline */
  tagline: string;
  /** longer description */
  description: string;
  /** emoji icon */
  icon: string;
  /** tailwind gradient classes, e.g. "from-sky-500 to-indigo-600" */
  accent: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All levels";
  /** sample job roles this track maps to */
  roles: string[];
  modules: Module[];
}

export interface TrackProgress {
  trackSlug: string;
  completedLessons: string[]; // lesson slugs
}

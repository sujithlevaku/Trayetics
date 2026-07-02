export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  techStack: string[];
  metrics: { value: string; label: string }[];
}

export interface SectionScrollData {
  progress: number; // 0 to 1 overall scroll progress
  currentSection: number; // 0 to 3
  sectionProgress: number; // 0 to 1 within the current section
}

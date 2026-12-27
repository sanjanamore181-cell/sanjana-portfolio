export type SkillLevel = 1 | 2 | 3 | 4 | 5;

export interface Skill {
  name: string;
  /**
   * 1 = just starting, 2 = learning, 3 = comfortable,
   * 4 = strong, 5 = expert.
   * TODO: update each value to match your real experience.
   * The current value (3) is a neutral placeholder, not a claim.
   */
  level: SkillLevel;
}

export interface SkillCategory {
  title: string;
  description?: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    description: "Languages I write code in",
    skills: [
      { name: "Python", level: 3 },
      { name: "Java", level: 3 },
      { name: "JavaScript", level: 3 },
      { name: "TypeScript", level: 3 },
    ],
  },
  {
    title: "Frontend",
    description: "Interfaces I build",
    skills: [
      { name: "HTML", level: 3 },
      { name: "CSS", level: 3 },
      { name: "React", level: 3 },
      { name: "Next.js", level: 3 },
    ],
  },
  {
    title: "Backend",
    description: "APIs and servers",
    skills: [
      { name: "Flask", level: 3 },
      { name: "Spring Boot", level: 3 },
    ],
  },
  {
    title: "Database",
    description: "Data storage",
    skills: [
      { name: "MySQL", level: 3 },
      { name: "Firebase", level: 3 },
      { name: "Supabase", level: 3 },
    ],
  },
  {
    title: "Tools",
    description: "Daily workflow",
    skills: [
      { name: "VS Code", level: 3 },
      { name: "GitHub", level: 3 },
      { name: "Google Colab", level: 3 },
      { name: "Power BI", level: 3 },
      { name: "Tableau", level: 3 },
    ],
  },
  {
    title: "Additional",
    description: "Mobile and more",
    skills: [
      { name: "Flutter", level: 3 },
      { name: "Dart", level: 3 },
      { name: "Android Studio", level: 3 },
    ],
  },
];

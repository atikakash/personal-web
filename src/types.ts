export interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo?: string;
  highlight?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  description?: string;
}

export interface Skill {
  name: string;
  level: number;
  icon?: string;
}

export interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  link: string;
}

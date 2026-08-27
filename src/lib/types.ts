export type FieldItem = {
  slug: string;
  title: string;
  emoji: string;
  short: string;
  description: string;
  skills: string[];
  highlights: string[];
};

export type ToolItem = {
  id: string;
  name: string;
  icon: string;
};

export type EducationItem = {
  id: string;
  period: string;
  school: string;
  major: string;
  note: string;
};

export type ExperienceItem = {
  id: string;
  org: string;
  role: string;
  period: string;
  description: string;
};

export type InternshipItem = ExperienceItem;

export type ProjectItem = {
  id: string;
  title: string;
  description: string;
  image: string;
};

export type SiteData = {
  name: string;
  nickname: string;
  tagline: string;
  greeting: string;
  bio: string;
  about: string;
  email: string;
  instagram: string;
  tiktok: string;
  github: string;
  location: string;
  photo: string;
  cv: string;
  fields: FieldItem[];
  tools: ToolItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
  internships: InternshipItem[];
  projects: ProjectItem[];
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  read: boolean;
  emailed: boolean;
  emailError?: string;
};

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  image: string;
  description: string;
};
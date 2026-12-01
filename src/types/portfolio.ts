export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  ariaLabel: string;
}

export interface TechItem {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'devops' | 'design' | 'version control' | 'version ctrl';
  iconSvg?: string;
  description?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  logo: string;
  position: string;
  startDate: string;
  endDate: string;
  location?: string;
  description: string[];
  skills: string[];
  link?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline?: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  year?: string;
  role?: string;
  metrics?: { label: string; value: string }[];
  highlights?: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  badge: string;
  course: string;
  startDate: string;
  endDate: string;
  score: string;
  scoreLabel: string;
  highlights?: string[];
}

export interface PortfolioData {
  profile: {
    name: string;
    headline: string;
    bio: string;
    avatar: string;
    status: {
      available: boolean;
      text: string;
    };
    email: string;
    location: string;
    socials: SocialLink[];
  };
  techStack: TechItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  hobbies: string[];
}

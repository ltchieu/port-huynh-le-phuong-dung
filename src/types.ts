export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  badgeColor: 'pink' | 'tiffany' | 'green' | 'orange';
  description: string;
  highlights: string[];
  skills: string[];
}

export interface ProjectCollage {
  id?: string;
  title: string;
  badge?: string;
  description?: string;
  images: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  client: string;
  year: string;
  coverImage: string;
  galleryImages: string[];
  collages?: ProjectCollage[];
  badgeColor: 'pink' | 'tiffany' | 'green' | 'orange';
  summary: string;
  challenge?: string;
  concept?: string;
  results?: string[];
  tags: string[];
  featured?: boolean;
  projectType?: 'personal' | 'business';
  pdfUrl?: string;
  grade?: string;
  folderNote?: string;
  finalExecution?: string;
  rationale?: string;
  keyInsights?: string;
  showName?: string;
}

export interface StartupItem {
  id: string;
  name: string;
  tagline: string;
  role: string;
  period: string;
  coverImage: string;
  moodboardImages: string[];
  badgeColor: 'pink' | 'tiffany' | 'green' | 'orange';
  description: string;
  highlights: string[];
  websiteUrl?: string;
}

export interface PortfolioData {
  hero: {
    handwrittenGreeting: string;
    mainTitle: string; // e.g. "PORTFOLIO"
    subtitle: string;
    description: string;
    profileImage: string;
    badgeText: string;
  };
  about: {
    heading: string;
    subheading: string;
    handwrittenQuote: string;
    bioParagraphs: string[];
    education: {
      institution: string;
      degree: string;
    }[];
    hardSoftSkills: string[];
    softwareSkills: string[];
    stats: { label: string; value: string; color: 'pink' | 'tiffany' | 'green' | 'orange' }[];
    skills: { category: string; items: string[]; color: 'pink' | 'tiffany' | 'green' | 'orange' }[];
    polaroidImages: { url: string; caption: string; rotation: string }[];
  };
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  startups: StartupItem[];
  contact: {
    heading: string;
    noteTitle: string;
    noteBody: string;
    email: string;
    location: string;
    socials: {
      platform: string;
      handle: string;
      url: string;
      icon: string;
    }[];
  };
}

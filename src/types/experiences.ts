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
  logo?: string;
  link?: string;
}

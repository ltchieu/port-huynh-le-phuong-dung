export interface AboutEducation {
  institution: string;
  degree: string;
}

export interface AboutStat {
  label: string;
  value: string;
  color: 'pink' | 'tiffany' | 'green' | 'orange';
}

export interface AboutSkillCategory {
  category: string;
  items: string[];
  color: 'pink' | 'tiffany' | 'green' | 'orange';
}

export interface AboutPolaroidImage {
  url: string;
  caption: string;
  rotation: string;
}

export interface AboutData {
  heading: string;
  subheading: string;
  handwrittenQuote: string;
  bioParagraphs: string[];
  education: AboutEducation[];
  hardSoftSkills: string[];
  softwareSkills: string[];
  stats: AboutStat[];
  skills: AboutSkillCategory[];
  polaroidImages: AboutPolaroidImage[];
}

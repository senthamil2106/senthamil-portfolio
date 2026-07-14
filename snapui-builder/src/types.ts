export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  tags: string[];
  description: string;
  detailDescription?: string;
  image: string;
  span: 'large' | 'small';
  client?: string;
  role?: string;
  period?: string;
  challenge?: string;
  solution?: string;
  results?: string[];
  gallery?: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  details: string;
  isCurrent?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  iconName: string; // Lucide icon key
  description: string;
  capabilities: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarUrl?: string;
}

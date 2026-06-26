export interface Project {
  id: string;
  title: string;
  client: string;
  subtitle?: string;
  metric: string;
  description: string;
  imageUrl: string;
  category: 'paid-media' | 'tracking' | 'funnel' | 'all';
  instagramLink?: string;
  websiteLink?: string;
  imagePlaceholderComment: string;
}

export interface ExpertiseItem {
  title: string;
  iconName: string;
  description: string;
  skills: string[];
}

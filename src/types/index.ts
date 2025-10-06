export interface Project {
  id: string;
  title: string;
  description: string;
  image_url: string;
  client: string;
  category: 'CRM' | 'Automation' | 'Integration' | 'Analytics' | 'Custom Solution';
  technologies: string[];
  results: string;
  completed_date: string;
  created_at: string;
}

export interface Testimonial {
  id: string;
  client_name: string;
  company: string;
  content: string;
  rating: number;
  created_at: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  detailed_description: string;
  benefits: string[];
  process: string[];
  timeline: string;
  pricing: string;
  order_index: number;
  created_at: string;
}
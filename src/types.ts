/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId = 'home' | 'about' | 'services' | 'solutions' | 'impact' | 'contact' | 'blog';

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string; // Dynamic icon name matching Lucide icons
  details: string[];
}

export interface TradeSolution {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  type: 'import' | 'export' | 'compliance';
  icon: string;
  steps: string[];
  complianceRequirements: string[];
}

export interface ImpactInitiative {
  id: string;
  title: string;
  category: 'Environment' | 'Community' | 'Education' | 'Fair Trade';
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  stats: { label: string; value: string };
  timelineYear: number;
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Logistics' | 'CSR & Impact' | 'Global Compliance' | 'Trade Advisory';
  date: string;
  readTime: string;
  author: string;
  imageUrl: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  linkedIn?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatarUrl: string;
  rating: number;
}

export interface InquiryFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  type: 'import' | 'export' | 'consultancy' | 'csr' | 'general';
  origin: string;
  destination: string;
  commodity: string;
  volume: string;
  message: string;
}

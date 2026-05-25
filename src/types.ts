/**
 * Types and interfaces for the Creator Vault 2026 landing page
 */

export interface AssetCategory {
  id: string;
  name: string;
  iconName: string;
  description: string;
  count: string;
}

export interface Asset {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  fileFormat?: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  content: string;
  verified: boolean;
  tag: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProfessionMetric {
  id: string;
  name: string;
  hourlyRate: number;
  assetsNeeded: string;
  traditionalCost: number;
  hoursSpent: number;
}

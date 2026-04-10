
export type Language = 'en' | 'ar';

export interface MediaItem {
  id: string;
  name: string;
  type: 'image' | 'video' | 'pdf' | 'word' | 'excel' | 'powerpoint' | 'document';
  url: string;
  size: string;
  createdAt: string;
}

export interface Service {
  id: string;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
  price: number;
  icon: string;
  category: string;
  status: 'active' | 'disabled';
  mediaId?: string;
}

export interface Product {
  id: string;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
  price: number;
  image: string;
  showPrice?: boolean;
  videoUrl?: string;
}

export interface Ticket {
  id: string;
  category: 'technical' | 'financial' | 'training';
  status: 'open' | 'in_progress' | 'closed';
  priority: 'low' | 'medium' | 'high';
  date: string;
  subject?: string;
}

export interface Order {
  id: string;
  serviceName: string;
  date: string;
  amount: number;
  status: 'pending' | 'completed' | 'cancelled';
  customerName?: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  status: 'new' | 'contacted' | 'qualified' | 'lost';
  date: string;
}

export interface BlogPost {
  id: number;
  title_en: string;
  title_ar: string;
  excerpt_en: string;
  excerpt_ar: string;
  content_en?: string;
  content_ar?: string;
  video_url?: string;
  date: string;
  image: string;
}

export interface Course {
  id: number;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
  level_en: string;
  level_ar: string;
  duration: string;
  students: number;
  rating: number;
  image: string;
  video_url?: string;
}

export interface CMSContent {
  id: string;
  section: string;
  key: string;
  type: 'text' | 'textarea' | 'image' | 'video';
  value_en: string;
  value_ar: string;
  lastUpdated: string;
}

export interface VisitorLog {
  id: string;
  ip: string;
  location: string;
  device: string;
  browser: string;
  timestamp: string;
  threatLevel: 'low' | 'medium' | 'high';
}

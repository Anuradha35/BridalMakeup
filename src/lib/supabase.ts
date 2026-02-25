import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface HeroContent {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  cta_button_text: string;
  hero_image_url: string;
  updated_at: string;
}

export interface AboutContent {
  id: string;
  title: string;
  description: string;
  experience_years: number;
  clients_served: number;
  certifications: string;
  about_image_url: string;
  updated_at: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface PortfolioImage {
  id: string;
  title: string;
  description: string;
  image_url: string;
  category: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: string;
  client_name: string;
  content: string;
  rating: number;
  image_url: string;
  service_type: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ContactSettings {
  id: string;
  phone: string;
  email: string;
  address: string;
  business_hours: string;
  instagram_url?: string;
  whatsapp_number?: string;
  updated_at: string;
}

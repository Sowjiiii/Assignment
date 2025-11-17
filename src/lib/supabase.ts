import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Company {
  id: string;
  name: string;
  industry: string;
  location: string;
  country: string;
  employees: number;
  founded_year: number;
  revenue: string;
  website: string;
  description: string;
  logo_url: string;
  created_at: string;
}

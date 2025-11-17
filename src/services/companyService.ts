import { supabase, Company } from '../lib/supabase';

export interface CompanyFilters {
  search?: string;
  industry?: string;
  country?: string;
  minEmployees?: number;
  maxEmployees?: number;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
}

export interface SortParams {
  column: keyof Company;
  ascending: boolean;
}

export interface CompanyResponse {
  data: Company[];
  count: number;
  error: string | null;
}

export const fetchCompanies = async (
  filters: CompanyFilters = {},
  pagination: PaginationParams = { page: 1, pageSize: 9 },
  sort: SortParams = { column: 'name', ascending: true }
): Promise<CompanyResponse> => {
  try {
    let query = supabase
      .from('companies')
      .select('*', { count: 'exact' });

    if (filters.search) {
      query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
    }

    if (filters.industry) {
      query = query.eq('industry', filters.industry);
    }

    if (filters.country) {
      query = query.eq('country', filters.country);
    }

    if (filters.minEmployees !== undefined) {
      query = query.gte('employees', filters.minEmployees);
    }

    if (filters.maxEmployees !== undefined) {
      query = query.lte('employees', filters.maxEmployees);
    }

    query = query.order(sort.column, { ascending: sort.ascending });

    const from = (pagination.page - 1) * pagination.pageSize;
    const to = from + pagination.pageSize - 1;
    query = query.range(from, to);

    const { data, error, count } = await query;

    if (error) {
      return { data: [], count: 0, error: error.message };
    }

    return { data: data || [], count: count || 0, error: null };
  } catch (err) {
    return {
      data: [],
      count: 0,
      error: err instanceof Error ? err.message : 'An unknown error occurred'
    };
  }
};

export const fetchUniqueIndustries = async (): Promise<string[]> => {
  try {
    const { data, error } = await supabase
      .from('companies')
      .select('industry');

    if (error) throw error;

    const industries = [...new Set(data?.map(item => item.industry) || [])];
    return industries.sort();
  } catch {
    return [];
  }
};

export const fetchUniqueCountries = async (): Promise<string[]> => {
  try {
    const { data, error } = await supabase
      .from('companies')
      .select('country');

    if (error) throw error;

    const countries = [...new Set(data?.map(item => item.country) || [])];
    return countries.sort();
  } catch {
    return [];
  }
};

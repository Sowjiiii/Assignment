import { useState, useEffect } from 'react';
import { Building2 } from 'lucide-react';
import CompanyCard from './components/CompanyCard';
import FilterBar from './components/FilterBar';
import SortBar from './components/SortBar';
import Pagination from './components/Pagination';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';
import EmptyState from './components/EmptyState';
import {
  fetchCompanies,
  fetchUniqueIndustries,
  fetchUniqueCountries,
  CompanyFilters,
  SortParams
} from './services/companyService';
import { Company } from './lib/supabase';

function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<CompanyFilters>({});
  const [sort, setSort] = useState<SortParams>({ column: 'name', ascending: true });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [industries, setIndustries] = useState<string[]>([]);
  const [countries, setCountries] = useState<string[]>([]);
  const pageSize = 9;

  useEffect(() => {
    loadFilterOptions();
  }, []);

  useEffect(() => {
    loadCompanies();
  }, [filters, sort, currentPage]);

  const loadFilterOptions = async () => {
    const [industriesData, countriesData] = await Promise.all([
      fetchUniqueIndustries(),
      fetchUniqueCountries()
    ]);
    setIndustries(industriesData);
    setCountries(countriesData);
  };

  const loadCompanies = async () => {
    setLoading(true);
    setError(null);

    const { data, count, error: fetchError } = await fetchCompanies(
      filters,
      { page: currentPage, pageSize },
      sort
    );

    if (fetchError) {
      setError(fetchError);
    } else {
      setCompanies(data);
      setTotalCount(count);
    }

    setLoading(false);
  };

  const handleFilterChange = (newFilters: CompanyFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleSortChange = (newSort: SortParams) => {
    setSort(newSort);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2.5 rounded-xl">
              <Building2 className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Companies Directory</h1>
              <p className="text-gray-600 text-sm mt-0.5">
                Explore {totalCount.toLocaleString()} companies worldwide
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
          industries={industries}
          countries={countries}
        />

        <SortBar sort={sort} onSortChange={handleSortChange} />

        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={loadCompanies} />
        ) : companies.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {companies.map((company) => (
                <CompanyCard key={company.id} company={company} />
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalCount}
              itemsPerPage={pageSize}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-600 text-sm">
          <p>© 2024 Companies Directory. Built with React, TypeScript & Supabase.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

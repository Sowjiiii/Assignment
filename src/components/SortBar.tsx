import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { SortParams } from '../services/companyService';
import { Company } from '../lib/supabase';

interface SortBarProps {
  sort: SortParams;
  onSortChange: (sort: SortParams) => void;
}

export default function SortBar({ sort, onSortChange }: SortBarProps) {
  const sortOptions: { label: string; value: keyof Company }[] = [
    { label: 'Company Name', value: 'name' },
    { label: 'Employees', value: 'employees' },
    { label: 'Founded Year', value: 'founded_year' },
    { label: 'Location', value: 'location' }
  ];

  const handleSortColumnChange = (column: keyof Company) => {
    onSortChange({ ...sort, column });
  };

  const toggleSortOrder = () => {
    onSortChange({ ...sort, ascending: !sort.ascending });
  };

  return (
    <div className="flex items-center gap-3 mb-6">
      <ArrowUpDown className="w-5 h-5 text-gray-600" />
      <span className="text-sm font-medium text-gray-700">Sort by:</span>

      <div className="flex items-center gap-2">
        {sortOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => handleSortColumnChange(option.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              sort.column === option.value
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {option.label}
          </button>
        ))}

        <button
          onClick={toggleSortOrder}
          className="p-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 transition-colors"
          title={sort.ascending ? 'Ascending' : 'Descending'}
        >
          {sort.ascending ? (
            <ArrowUp className="w-5 h-5 text-gray-700" />
          ) : (
            <ArrowDown className="w-5 h-5 text-gray-700" />
          )}
        </button>
      </div>
    </div>
  );
}

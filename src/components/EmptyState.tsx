import { Search } from 'lucide-react';

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="bg-gray-50 rounded-full p-4 mb-4">
        <Search className="w-12 h-12 text-gray-400" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">No companies found</h3>
      <p className="text-gray-600 text-center max-w-md">
        Try adjusting your filters or search terms to find what you're looking for.
      </p>
    </div>
  );
}

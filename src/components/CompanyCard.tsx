import { Building2, MapPin, Users, Calendar, TrendingUp, Globe } from 'lucide-react';
import { Company } from '../lib/supabase';

interface CompanyCardProps {
  company: Company;
}

export default function CompanyCard({ company }: CompanyCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group">
      <div className="h-48 bg-gradient-to-br from-blue-50 to-gray-50 overflow-hidden relative">
        {company.logo_url ? (
          <img
            src={company.logo_url}
            alt={company.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Building2 className="w-16 h-16 text-gray-300" />
          </div>
        )}
        <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-xs font-medium text-blue-600 shadow-sm">
          {company.industry}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">
          {company.name}
        </h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2 min-h-[40px]">
          {company.description}
        </p>

        <div className="space-y-2.5">
          <div className="flex items-center text-sm text-gray-700">
            <MapPin className="w-4 h-4 mr-2.5 text-gray-400 flex-shrink-0" />
            <span className="line-clamp-1">{company.location}, {company.country}</span>
          </div>

          <div className="flex items-center text-sm text-gray-700">
            <Users className="w-4 h-4 mr-2.5 text-gray-400 flex-shrink-0" />
            <span>{company.employees.toLocaleString()} employees</span>
          </div>

          <div className="flex items-center text-sm text-gray-700">
            <Calendar className="w-4 h-4 mr-2.5 text-gray-400 flex-shrink-0" />
            <span>Founded {company.founded_year}</span>
          </div>

          {company.revenue && (
            <div className="flex items-center text-sm text-gray-700">
              <TrendingUp className="w-4 h-4 mr-2.5 text-gray-400 flex-shrink-0" />
              <span>{company.revenue}</span>
            </div>
          )}
        </div>

        {company.website && (
          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-center justify-center gap-2 w-full bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-blue-600 py-2.5 rounded-lg transition-colors duration-200 text-sm font-medium"
          >
            <Globe className="w-4 h-4" />
            Visit Website
          </a>
        )}
      </div>
    </div>
  );
}

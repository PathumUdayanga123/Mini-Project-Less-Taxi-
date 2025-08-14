'use client';

import { useState, useEffect } from 'react';
import DealCard from '../components/DealCard';
import SearchFilter from '../components/SearchFilter';
import Pagination from '../components/Pagination';
import { Deal, DealsResponse } from '../types/deals';

export default function Home() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalDeals, setTotalDeals] = useState(0);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    location: ''
  });

  const fetchDeals = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        page: currentPage.toString(),
        limit: '6',
        search: filters.search,
        category: filters.category,
        location: filters.location
      });

      const response = await fetch(`http://localhost:5000/api/deals?${queryParams}`);
      const data: DealsResponse = await response.json();
      
      setDeals(data.deals);
      setTotalPages(data.totalPages);
      setTotalDeals(data.totalDeals);
    } catch (error) {
      console.error('Error fetching deals:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeals();
  }, [currentPage, filters]);

  const handleSearchChange = (search: string) => {
    setFilters(prev => ({ ...prev, search }));
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: string) => {
    setFilters(prev => ({ ...prev, category }));
    setCurrentPage(1);
  };

  const handleLocationChange = (location: string) => {
    setFilters(prev => ({ ...prev, location }));
    setCurrentPage(1);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              LessTaxi Travel Deals
            </h1>
            <p className="text-xl text-gray-600">
              Discover Amazing Travel Experiences in Sri Lanka
            </p>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <SearchFilter 
          onSearchChange={handleSearchChange}
          onCategoryChange={handleCategoryChange}
          onLocationChange={handleLocationChange}
        />

        {/* Results Info */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {deals.length} of {totalDeals} deals
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            {/* Deals Grid */}
            {deals.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
                {deals.map((deal) => (
                  <DealCard key={deal.id} deal={deal} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-xl text-gray-500">No deals found matching your criteria.</p>
              </div>
            )}

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; 2024 LessTaxi. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
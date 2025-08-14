'use client';

interface SearchFilterProps {
  onSearchChange: (search: string) => void;
  onCategoryChange: (category: string) => void;
  onLocationChange: (location: string) => void;
}

export default function SearchFilter({ 
  onSearchChange, 
  onCategoryChange, 
  onLocationChange 
}: SearchFilterProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Deals
          </label>
          <input
            type="text"
            placeholder="Search for tours..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="City Tour">City Tour</option>
            <option value="Cultural">Cultural</option>
            <option value="Historical">Historical</option>
            <option value="Adventure">Adventure</option>
            <option value="Wildlife">Wildlife</option>
            <option value="Beach">Beach</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Location
          </label>
          <select 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            onChange={(e) => onLocationChange(e.target.value)}
          >
            <option value="">All Locations</option>
            <option value="Colombo">Colombo</option>
            <option value="Kandy">Kandy</option>
            <option value="Galle">Galle</option>
            <option value="Ella">Ella</option>
            <option value="Yala">Yala</option>
            <option value="Negombo">Negombo</option>
          </select>
        </div>
      </div>
    </div>
  );
}
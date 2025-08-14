'use client';

import { Deal } from '../types/deals';

interface DealCardProps {
  deal: Deal;
}

export default function DealCard({ deal }: DealCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Image Container */}
      <div className="relative">
        <img
          src={deal.image}
          alt={deal.title}
          className="w-full h-48 object-cover"
        />
        
        {/* Discount Badge */}
        <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-semibold">
          {deal.discount}% OFF
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title and Rating */}
        <div className="mb-3">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            {deal.title}
          </h3>
          
          <div className="flex items-center">
            <span className="text-yellow-500 font-bold">★</span>
            <span className="ml-1 text-gray-700 text-sm">{deal.rating}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-4 text-sm line-clamp-2">
          {deal.description}
        </p>

        {/* Location and Duration */}
        <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
          <div className="flex items-center">
            <span className="mr-1">📍</span>
            <span>{deal.location}</span>
          </div>

          <div className="flex items-center">
            <span className="mr-1">⏰</span>
            <span>{deal.duration}</span>
          </div>
        </div>

        {/* Price and Book Button */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-blue-600">
              LKR {deal.price.toLocaleString()}
            </span>
            <span className="text-lg text-gray-400 line-through">
              LKR {deal.originalPrice.toLocaleString()}
            </span>
          </div>

          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
            Book Now
          </button>
        </div>

        {/* Category Badge */}
        <div className="flex justify-start">
          <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
            {deal.category}
          </span>
        </div>
      </div>
    </div>
  );
}
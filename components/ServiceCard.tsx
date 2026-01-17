
import React from 'react';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  onAddToCart: (service: Service) => void;
  isInCart: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onAddToCart, isInCart }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-slate-100">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={service.image} 
          alt={service.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-md">
            {service.priceRange}
          </span>
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="mb-2 text-amber-700 text-xs font-semibold uppercase tracking-widest">
          {service.category}
        </div>
        <h3 className="text-lg font-serif font-bold text-slate-800 mb-2 leading-tight">
          {service.name}
        </h3>
        <p className="text-sm text-slate-600 mb-4 line-clamp-2">
          {service.description}
        </p>
        <div className="mt-auto">
          <button
            onClick={() => onAddToCart(service)}
            className={`w-full py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
              isInCart 
                ? 'bg-green-50 text-green-700 border border-green-200' 
                : 'bg-slate-900 text-white hover:bg-amber-700 shadow-lg shadow-slate-200'
            }`}
          >
            {isInCart ? (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Added to Planner
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;

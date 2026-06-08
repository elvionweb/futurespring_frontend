/**
 * Card Component
 * Generic reusable card for displaying articles, events, or generic items
 */
import React from 'react';

const Card = ({ title, description, image, date, tag }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
      {image && (
        <div className="aspect-w-16 aspect-h-9 w-full bg-gray-200 overflow-hidden">
          <img src={image} alt={title} className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500" />
        </div>
      )}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-3 text-sm text-gray-500">
          {tag && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">{tag}</span>}
          {date && <span>{new Date(date).toLocaleDateString()}</span>}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3 flex-1">{description}</p>
        <button className="text-indigo-600 font-semibold text-sm hover:text-indigo-800 self-start mt-auto inline-flex items-center group">
          Read more 
          <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>
    </div>
  );
};

export default Card;

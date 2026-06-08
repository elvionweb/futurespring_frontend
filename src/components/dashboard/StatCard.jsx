import React from 'react';

const StatCard = ({ title, value, icon, colorClass = "bg-indigo-500", trend }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 md:p-8 flex items-center">
      <div className={`p-4 rounded-lg flex-shrink-0 text-white ${colorClass}`}>
        {icon}
      </div>
      <div className="ml-5 w-full">
        <h3 className="text-sm font-semibold text-gray-600 truncate">{title}</h3>
        <div className="mt-1 flex items-baseline justify-between">
          <p className="text-sm md:text-base font-semibold text-blue-600 text-md italic">{value}</p>
          {trend && (
            <span className={`text-sm font-medium ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {trend > 0 ? '+' : ''}{trend}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatCard;

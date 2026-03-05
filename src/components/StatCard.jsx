import React from 'react';

const StatCard = ({ title, value, icon, color, bgColor, iconColor, subtext }) => {
  return (
    <div className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border-l-4 ${color} group hover:scale-105`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-600 text-sm font-medium mb-2">{title}</p>
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
            {value}
          </h3>
          {subtext && (
            <p className="text-xs text-gray-500 mt-2">{subtext}</p>
          )}
        </div>
        <div className={`${bgColor} p-3 rounded-lg ${iconColor} group-hover:scale-110 transition-transform duration-300`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;

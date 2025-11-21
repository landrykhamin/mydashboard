// src/components/MetricCard.jsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

function MetricCard({ title, value, icon, iconBgColor, trend, trendColor }) {
  return (
    <div className="bg-white rounded-lg shadow-card p-6 flex items-center space-x-4">
      <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${iconBgColor} text-white text-xl`}>
        <FontAwesomeIcon icon={icon} />
      </div>
      <div className="flex-grow">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <p className="text-3xl font-bold text-text-color">{value}</p>
        {trend && (
          <p className={`text-sm ${trendColor}`}>
            {trend}
          </p>
        )}
      </div>
    </div>
  );
}

export default MetricCard;
import React from 'react';

const getAqiConfig = (aqi) => {
  if (aqi <= 50) {
    return {
      label: 'Good',
      bgColor: 'bg-healthy',
      textColor: 'text-white',
    };
  } else if (aqi <= 100) {
    return {
      label: 'Moderate',
      bgColor: 'bg-moderate',
      textColor: 'text-black',
    };
  } else if (aqi <= 150) {
    return {
      label: 'Unhealthy for Sensitive',
      bgColor: 'bg-orange-500',
      textColor: 'text-white',
    };
  } else if (aqi <= 200) {
    return {
      label: 'Unhealthy',
      bgColor: 'bg-unhealthy',
      textColor: 'text-white',
    };
  } else if (aqi <= 300) {
    return {
      label: 'Very Unhealthy',
      bgColor: 'bg-purple-600',
      textColor: 'text-white',
    };
  } else {
    return {
      label: 'Hazardous',
      bgColor: 'bg-rose-900',
      textColor: 'text-white',
    };
  }
};

export default function AQIBadge({ aqi, showLabel = true, size = 'md' }) {
  const config = getAqiConfig(aqi);

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-2',
  };

  return (
    <div className={`inline-flex items-center gap-1.5 rounded-full font-medium ${config.bgColor} ${config.textColor} ${sizeClasses[size]}`}>
      <span className="font-semibold">{aqi}</span>
      {showLabel && (
        <span className="text-opacity-90">AQI</span>
      )}
    </div>
  );
}

export function AQILegend() {
  const levels = [
    { range: '0-50', label: 'Good', color: 'bg-healthy' },
    { range: '51-100', label: 'Moderate', color: 'bg-moderate' },
    { range: '101-150', label: 'Sensitive', color: 'bg-orange-500' },
    { range: '151-200', label: 'Unhealthy', color: 'bg-unhealthy' },
    { range: '201-300', label: 'Very Unhealthy', color: 'bg-purple-600' },
    { range: '300+', label: 'Hazardous', color: 'bg-rose-900' },
  ];

  return (
    <div className="flex flex-wrap gap-2 text-xs">
      {levels.map((level) => (
        <div key={level.range} className="flex items-center gap-1">
          <div className={`w-3 h-3 rounded-full ${level.color}`}></div>
          <span className="text-gray-600">{level.label}</span>
        </div>
      ))}
    </div>
  );
}

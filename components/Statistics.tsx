
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Trip, HOUSES } from '../types';

interface StatisticsProps {
  trips: Trip[];
}

export const Statistics: React.FC<StatisticsProps> = ({ trips }) => {
  // Aggregate data dynamically based on defined HOUSES
  const totals: Record<string, number> = {};
  
  // Initialize all house counters to 0
  HOUSES.forEach(house => {
    totals[house.id] = 0;
  });
  
  trips.forEach(trip => {
    if (trip.segments) {
      trip.segments.forEach(segment => {
        if (!segment.startDate || !segment.endDate) return;
        const start = new Date(segment.startDate);
        const end = new Date(segment.endDate);
        const diffTime = Math.abs(end.getTime() - start.getTime());
        const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // Calculate days
        
        // Only count if the houseId matches one of our known houses
        if (totals[segment.houseId] !== undefined) {
          totals[segment.houseId] += days;
        }
      });
    }
  });

  // Calculate grand total
  const totalDays = Object.values(totals).reduce((sum, count) => sum + count, 0);

  const data = HOUSES.map(house => ({
    name: house.label,
    value: totals[house.id],
    color: house.color
  })).filter(item => item.value > 0);

  if (totalDays === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-80 bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
        <div className="bg-gray-100 p-4 rounded-full mb-4">
          <PieChart className="w-10 h-10 text-gray-400 opacity-50" />
        </div>
        <h3 className="text-lg font-medium text-gray-900">No Data Yet</h3>
        <p className="text-gray-500 mt-1">Add trips and assign specific stay dates to houses to see the breakdown.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span>🥧</span> Grandma's Time Divided
      </h2>
      
      {/* 
         Fix for Recharts warning: "width(-1) and height(-1) of chart should be greater than 0"
         Added minWidth: 0 to the container style as suggested by the error message.
         This ensures the container has a valid box model context for the ResponsiveContainer to measure.
      */}
      <div style={{ width: '100%', height: 400, minWidth: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={120}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: number) => [`${value} days`, 'Time Spent']}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
            />
            <Legend verticalAlign="bottom" height={36} iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-gray-100 pt-6">
        {data.map((item) => (
          <div key={item.name} className="text-center">
            <div className="text-2xl font-bold" style={{ color: item.color }}>
              {Math.round((item.value / totalDays) * 100)}%
            </div>
            <div className="text-xs text-gray-500 font-medium mt-1 truncate px-1">{item.name}</div>
            <div className="text-xs text-gray-400">{item.value} days</div>
          </div>
        ))}
      </div>
    </div>
  );
};

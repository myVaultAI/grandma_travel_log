
import React from 'react';
import { Calendar, Clock, Plane, Car, FileText, Trash2, Edit2, Ticket } from 'lucide-react';
import { Trip, HOUSES } from '../types';

interface TripCardProps {
  trip: Trip;
  onDelete: (id: number) => void;
  onEdit: (trip: Trip) => void;
}

export const TripCard: React.FC<TripCardProps> = ({ trip, onDelete, onEdit }) => {
  // Helper to parse YYYY-MM-DD correctly as local date without timezone shift
  const parseDate = (dateStr: string) => {
    if (!dateStr) return new Date();
    const [year, month, day] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
  };

  const startDate = parseDate(trip.startDate);
  const endDate = parseDate(trip.endDate);
  
  const now = new Date();
  now.setHours(0,0,0,0);
  
  const startReset = new Date(startDate);
  startReset.setHours(0,0,0,0);
  
  const diffTime = startReset.getTime() - now.getTime();
  const daysUntil = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  let countdownText = '';
  let countdownColor = 'bg-gray-100 text-gray-600';

  if (daysUntil > 0) {
    countdownText = `In ${daysUntil} days`;
    countdownColor = 'bg-blue-100 text-blue-700';
  } else if (daysUntil === 0) {
    countdownText = 'Starts Today!';
    countdownColor = 'bg-green-100 text-green-700';
  } else {
    countdownText = 'Past Trip';
    countdownColor = 'bg-gray-100 text-gray-500';
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };
  
  const formatShortDate = (dateStr: string) => {
    if(!dateStr) return '';
    const d = parseDate(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Consolidate segments by house to show total days per house in this trip
  const houseTotals: Record<string, number> = {};
  trip.segments?.forEach(seg => {
    if(!seg.startDate || !seg.endDate) return;
    const s = new Date(seg.startDate);
    const e = new Date(seg.endDate);
    const days = Math.ceil(Math.abs(e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
    houseTotals[seg.houseId] = (houseTotals[seg.houseId] || 0) + days;
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 group">
      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
              <Calendar size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">
                {formatDate(startDate)} - {formatDate(endDate)}
              </h3>
              <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded-full mt-1 ${countdownColor}`}>
                {countdownText}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={() => onEdit(trip)}
              className="text-gray-400 hover:text-indigo-600 p-1.5 rounded-full hover:bg-indigo-50 transition-colors"
              title="Edit Trip"
            >
              <Edit2 size={18} />
            </button>
            <button 
              onClick={() => onDelete(trip.id)}
              className="text-gray-400 hover:text-red-500 p-1.5 rounded-full hover:bg-red-50 transition-colors"
              title="Delete Trip"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        <div className="space-y-3 text-sm text-gray-600">
          {trip.flightNumber && (
            <div className="flex items-center gap-3">
              <Plane size={16} className="text-gray-400" />
              <span>Flight: <span className="font-medium text-gray-900">{trip.flightNumber}</span></span>
            </div>
          )}
          
          {trip.arrivalTime && (
            <div className="flex items-center gap-3">
              <Clock size={16} className="text-gray-400" />
              <span>Arrival: <span className="font-medium text-gray-900">{trip.arrivalTime}</span></span>
            </div>
          )}
          
          <div className="flex items-center gap-3">
            <Car size={16} className="text-gray-400" />
            <span>Pickup by: <span className="font-medium text-gray-900">{trip.pickupPerson}</span></span>
          </div>

          {trip.notes && (
            <div className="flex gap-3 mt-2 bg-yellow-50/50 p-3 rounded-lg border border-yellow-100">
              <FileText size={16} className="text-yellow-600 shrink-0 mt-0.5" />
              <p className="text-gray-700 italic">{trip.notes}</p>
            </div>
          )}

           {/* Events Section */}
           {trip.events && trip.events.length > 0 && (
            <div className="mt-4">
                <div className="flex items-center gap-2 mb-2">
                    <Ticket size={14} className="text-purple-500" />
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Planned Events</span>
                </div>
                <div className="space-y-1.5 pl-1">
                    {trip.events.map(evt => (
                        <div key={evt.id} className="text-sm bg-purple-50 text-purple-900 px-2 py-1.5 rounded border border-purple-100 flex justify-between">
                            <span>{evt.title}</span>
                            <span className="text-purple-400 text-xs">{formatShortDate(evt.date || '')}</span>
                        </div>
                    ))}
                </div>
            </div>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-gray-100">
          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Stay Breakdown</h4>
          <div className="grid grid-cols-1 gap-2">
            {Object.keys(houseTotals).map(houseId => {
              const house = HOUSES.find(h => h.id === houseId);
              if (!house) return null;
              const days = houseTotals[houseId];
              return (
                <div key={house.id} className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: house.color }}></div>
                    <span className="text-sm font-medium text-gray-700">{house.label}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">{days} days</span>
                </div>
              );
            })}
            {Object.keys(houseTotals).length === 0 && (
              <p className="text-xs text-gray-400 italic text-center py-2">No specific stays assigned.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

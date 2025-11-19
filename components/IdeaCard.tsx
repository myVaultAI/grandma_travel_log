import React from 'react';
import { MapPin, Trash2, Lightbulb } from 'lucide-react';
import { Idea } from '../types';

interface IdeaCardProps {
  idea: Idea;
  onDelete: (id: number) => void;
}

export const IdeaCard: React.FC<IdeaCardProps> = ({ idea, onDelete }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all group flex flex-col h-full">
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-start gap-2">
           <div className="bg-amber-100 p-1.5 rounded-md text-amber-600 mt-0.5">
              <Lightbulb size={16} />
           </div>
           <h3 className="font-bold text-lg text-gray-800 leading-tight">{idea.title}</h3>
        </div>
        <button 
          onClick={() => onDelete(idea.id)}
          className="text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
        >
          <Trash2 size={18} />
        </button>
      </div>
      
      <div className="flex-grow">
         {idea.description && (
            <p className="text-gray-600 text-sm mb-4 pl-9">{idea.description}</p>
         )}
      </div>

      <div className="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <MapPin size={14} />
          <span className="font-medium">{idea.location}</span>
        </div>
        <span>Added {idea.dateAdded}</span>
      </div>
    </div>
  );
};
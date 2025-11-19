import React, { useState } from 'react';
import { X, Check, User, Calendar, Home, MapPin } from 'lucide-react';
import { Trip, Idea, HOUSES } from '../types';

// --- Shared Modal Wrapper ---
const ModalWrapper: React.FC<{ 
  title: string; 
  onClose: () => void; 
  children: React.ReactNode 
}> = ({ title, onClose, children }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
    <div 
      className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity" 
      onClick={onClose}
    ></div>
    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg z-10 overflow-hidden transform transition-all animate-in fade-in zoom-in duration-200">
      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
        <button 
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1.5 rounded-full transition-colors"
        >
          <X size={20} />
        </button>
      </div>
      <div className="p-6 max-h-[85vh] overflow-y-auto">
        {children}
      </div>
    </div>
  </div>
);

// --- Add Trip Modal ---
interface AddTripModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (trip: Trip) => void;
}

export const AddTripModal: React.FC<AddTripModalProps> = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState<Partial<Trip>>({
    stays: { ellyse: 0, emilio: 0, thor: 0 },
    pickupPerson: 'Ellyse'
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.startDate || !formData.endDate) return;

    const newTrip: Trip = {
      id: Date.now(),
      startDate: formData.startDate,
      endDate: formData.endDate,
      flightNumber: formData.flightNumber || '',
      arrivalTime: formData.arrivalTime || '',
      pickupPerson: formData.pickupPerson || 'Ellyse',
      stays: formData.stays || { ellyse: 0, emilio: 0, thor: 0 },
      notes: formData.notes || ''
    };

    onSave(newTrip);
    setFormData({ stays: { ellyse: 0, emilio: 0, thor: 0 }, pickupPerson: 'Ellyse' }); // Reset partial
    onClose();
  };

  const handleStayChange = (houseId: keyof typeof formData.stays, val: string) => {
    const num = parseInt(val) || 0;
    setFormData(prev => ({
      ...prev,
      stays: { ...prev.stays!, [houseId]: num }
    }));
  };

  return (
    <ModalWrapper title="Add New Trip" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
            <Calendar size={16} /> Trip Dates
          </label>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Start</label>
              <input 
                type="date" 
                required
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow"
                onChange={e => setFormData({...formData, startDate: e.target.value})}
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">End</label>
              <input 
                type="date" 
                required
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow"
                onChange={e => setFormData({...formData, endDate: e.target.value})}
              />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">Flight & Arrival</label>
          <div className="grid grid-cols-2 gap-3">
            <input 
              type="text" 
              placeholder="Flight #"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
              onChange={e => setFormData({...formData, flightNumber: e.target.value})}
            />
            <input 
              type="time" 
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
              onChange={e => setFormData({...formData, arrivalTime: e.target.value})}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
            <User size={16} /> Pick Up Person
          </label>
          <select 
            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none bg-white"
            value={formData.pickupPerson}
            onChange={e => setFormData({...formData, pickupPerson: e.target.value})}
          >
            <option value="Ellyse">🏡 Ellyse</option>
            <option value="Emilio">🏡 Emilio</option>
            <option value="Thor's House">🏡 Thor's House</option>
          </select>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg space-y-3">
          <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
            <Home size={16} /> Days at Each House
          </label>
          <div className="grid grid-cols-3 gap-3">
            {HOUSES.map(house => (
              <div key={house.id}>
                <label className="text-xs text-gray-500 mb-1 block truncate">{house.label}</label>
                <input 
                  type="number" 
                  min="0"
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                  value={formData.stays?.[house.id as keyof typeof formData.stays] || 0}
                  onChange={e => handleStayChange(house.id as any, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
          <textarea 
            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none resize-none h-24"
            placeholder="Special events, plans, diet..."
            onChange={e => setFormData({...formData, notes: e.target.value})}
          ></textarea>
        </div>

        <button 
          type="submit"
          className="w-full bg-primary hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition-colors flex justify-center items-center gap-2 shadow-sm"
        >
          <Check size={18} /> Save Trip
        </button>
      </form>
    </ModalWrapper>
  );
};

// --- Add Idea Modal ---
interface AddIdeaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (idea: Idea) => void;
}

export const AddIdeaModal: React.FC<AddIdeaModalProps> = ({ isOpen, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [loc, setLoc] = useState('Any');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: Date.now(),
      title,
      description: desc,
      location: loc,
      dateAdded: new Date().toLocaleDateString()
    });
    setTitle(''); setDesc(''); setLoc('Any');
    onClose();
  };

  return (
    <ModalWrapper title="Add Activity Idea" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Activity Title</label>
          <input 
            type="text" 
            required
            placeholder="e.g., Visit Central Florida Zoo"
            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea 
            placeholder="Details about the activity..."
            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none resize-none h-24"
            value={desc}
            onChange={e => setDesc(e.target.value)}
          ></textarea>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
            <MapPin size={16} /> Location/House
          </label>
          <select 
            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none bg-white"
            value={loc}
            onChange={e => setLoc(e.target.value)}
          >
            <option value="Any">Any Location</option>
            <option value="Ellyse">Ellyse's Area</option>
            <option value="Emilio">Emilio's Area</option>
            <option value="Thor's House">Thor's House Area</option>
          </select>
        </div>

        <button 
          type="submit"
          className="w-full bg-primary hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition-colors flex justify-center items-center gap-2 shadow-sm"
        >
          <Check size={18} /> Save Idea
        </button>
      </form>
    </ModalWrapper>
  );
};
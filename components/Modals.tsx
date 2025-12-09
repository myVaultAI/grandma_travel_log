
import React, { useState, useEffect } from 'react';
import { X, Check, User, Calendar, Home, MapPin, Plus, Trash2, Ticket } from 'lucide-react';
import { Trip, Idea, HOUSES, PICKUP_PEOPLE, StaySegment, TripEvent } from '../types';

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
    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg z-10 overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-200">
      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 shrink-0">
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
        <button 
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1.5 rounded-full transition-colors"
        >
          <X size={20} />
        </button>
      </div>
      <div className="p-6 overflow-y-auto">
        {children}
      </div>
    </div>
  </div>
);

// --- Trip Modal (Add/Edit) ---
interface TripModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (trip: Trip) => void;
  tripToEdit?: Trip | null;
}

export const TripModal: React.FC<TripModalProps> = ({ isOpen, onClose, onSave, tripToEdit }) => {
  const [formData, setFormData] = useState<Partial<Trip>>({
    segments: [],
    events: [],
    pickupPerson: 'Ellyse'
  });

  // Reset or Populate form
  useEffect(() => {
    if (isOpen) {
      if (tripToEdit) {
        setFormData(JSON.parse(JSON.stringify(tripToEdit)));
      } else {
        setFormData({
          segments: [],
          events: [],
          pickupPerson: 'Ellyse',
          startDate: '',
          endDate: '',
          flightNumber: '',
          arrivalTime: '',
          notes: ''
        });
      }
    }
  }, [isOpen, tripToEdit]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.startDate || !formData.endDate) return;

    const newTrip: Trip = {
      id: tripToEdit ? tripToEdit.id : Date.now(),
      startDate: formData.startDate,
      endDate: formData.endDate,
      flightNumber: formData.flightNumber || '',
      arrivalTime: formData.arrivalTime || '',
      pickupPerson: formData.pickupPerson || 'Ellyse',
      segments: formData.segments || [],
      events: formData.events || [],
      notes: formData.notes || ''
    };

    onSave(newTrip);
    onClose();
  };

  // --- Segment Helpers ---
  const addSegment = () => {
    const newSegment: StaySegment = {
      id: Date.now().toString(),
      houseId: 'ellyse',
      startDate: formData.startDate || '',
      endDate: formData.endDate || ''
    };
    setFormData({ ...formData, segments: [...(formData.segments || []), newSegment] });
  };

  const removeSegment = (id: string) => {
    setFormData({ ...formData, segments: formData.segments?.filter(s => s.id !== id) });
  };

  const updateSegment = (id: string, field: keyof StaySegment, value: string) => {
    setFormData({
      ...formData,
      segments: formData.segments?.map(s => s.id === id ? { ...s, [field]: value } : s)
    });
  };

  // --- Event Helpers ---
  const addEvent = () => {
    const newEvent: TripEvent = {
      id: Date.now().toString(),
      title: '',
      date: formData.startDate || ''
    };
    setFormData({ ...formData, events: [...(formData.events || []), newEvent] });
  };

  const removeEvent = (id: string) => {
    setFormData({ ...formData, events: formData.events?.filter(e => e.id !== id) });
  };

  const updateEvent = (id: string, field: keyof TripEvent, value: string) => {
    setFormData({
      ...formData,
      events: formData.events?.map(e => e.id === id ? { ...e, [field]: value } : e)
    });
  };

  return (
    <ModalWrapper title={tripToEdit ? "Edit Trip" : "Add New Trip"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Main Dates */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
            <Calendar size={16} /> Trip Dates
          </label>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Start Date</label>
              <input 
                type="date" 
                required
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow"
                value={formData.startDate || ''}
                onChange={e => setFormData({...formData, startDate: e.target.value})}
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">End Date</label>
              <input 
                type="date" 
                required
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow"
                value={formData.endDate || ''}
                onChange={e => setFormData({...formData, endDate: e.target.value})}
              />
            </div>
          </div>
        </div>

        {/* Travel Info */}
        <div className="grid grid-cols-2 gap-3">
            <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Flight Number</label>
                <input 
                  type="text" 
                  placeholder="e.g. AA1234"
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                  value={formData.flightNumber || ''}
                  onChange={e => setFormData({...formData, flightNumber: e.target.value})}
                />
            </div>
            <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Arrival Time</label>
                <input 
                  type="time" 
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                  value={formData.arrivalTime || ''}
                  onChange={e => setFormData({...formData, arrivalTime: e.target.value})}
                />
            </div>
        </div>

        {/* Pickup */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
            <User size={16} /> Pickup Person
          </label>
          <select 
            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none bg-white"
            value={formData.pickupPerson}
            onChange={e => setFormData({...formData, pickupPerson: e.target.value as any})}
          >
            {PICKUP_PEOPLE.map(person => (
                <option key={person} value={person}>{person}</option>
            ))}
          </select>
        </div>

        {/* Dynamic Stays */}
        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
          <div className="flex justify-between items-center mb-3">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Home size={16} /> Stays Breakdown
            </label>
            <button type="button" onClick={addSegment} className="text-xs bg-white border border-gray-200 hover:bg-gray-100 px-2 py-1 rounded-md text-gray-600 flex items-center gap-1 transition-colors">
                <Plus size={12} /> Add Stay
            </button>
          </div>
          
          <div className="space-y-2">
            {formData.segments?.map((seg) => (
                <div key={seg.id} className="flex gap-2 items-center bg-white p-2 rounded-lg border border-gray-200 shadow-sm">
                    <select 
                        className="text-sm border-gray-300 rounded-md py-1 px-2 border focus:ring-primary focus:border-primary outline-none"
                        value={seg.houseId}
                        onChange={(e) => updateSegment(seg.id, 'houseId', e.target.value)}
                    >
                        {HOUSES.map(h => <option key={h.id} value={h.id}>{h.label}</option>)}
                    </select>
                    <input 
                        type="date" 
                        className="text-sm border-gray-300 rounded-md py-1 px-2 border w-full focus:ring-primary focus:border-primary outline-none"
                        value={seg.startDate}
                        onChange={(e) => updateSegment(seg.id, 'startDate', e.target.value)}
                    />
                    <span className="text-gray-400">-</span>
                    <input 
                        type="date" 
                        className="text-sm border-gray-300 rounded-md py-1 px-2 border w-full focus:ring-primary focus:border-primary outline-none"
                        value={seg.endDate}
                        onChange={(e) => updateSegment(seg.id, 'endDate', e.target.value)}
                    />
                    <button type="button" onClick={() => removeSegment(seg.id)} className="text-red-400 hover:text-red-600 p-1">
                        <Trash2 size={16} />
                    </button>
                </div>
            ))}
            {(!formData.segments || formData.segments.length === 0) && (
                <p className="text-xs text-gray-400 text-center py-2 italic">No specific stays added yet. Add one to update the chart!</p>
            )}
          </div>
        </div>

        {/* Dynamic Events */}
        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
          <div className="flex justify-between items-center mb-3">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Ticket size={16} /> Planned Events
            </label>
            <button type="button" onClick={addEvent} className="text-xs bg-white border border-gray-200 hover:bg-gray-100 px-2 py-1 rounded-md text-gray-600 flex items-center gap-1 transition-colors">
                <Plus size={12} /> Add Event
            </button>
          </div>
          
          <div className="space-y-2">
            {formData.events?.map((evt) => (
                <div key={evt.id} className="flex gap-2 items-center bg-white p-2 rounded-lg border border-gray-200 shadow-sm">
                    <input 
                        type="text" 
                        placeholder="Event Title"
                        className="text-sm border-gray-300 rounded-md py-1 px-2 border w-full focus:ring-primary focus:border-primary outline-none"
                        value={evt.title}
                        onChange={(e) => updateEvent(evt.id, 'title', e.target.value)}
                    />
                    <input 
                        type="date" 
                        className="text-sm border-gray-300 rounded-md py-1 px-2 border w-32 focus:ring-primary focus:border-primary outline-none"
                        value={evt.date}
                        onChange={(e) => updateEvent(evt.id, 'date', e.target.value)}
                    />
                    <button type="button" onClick={() => removeEvent(evt.id)} className="text-red-400 hover:text-red-600 p-1">
                        <Trash2 size={16} />
                    </button>
                </div>
            ))}
            {(!formData.events || formData.events.length === 0) && (
                <p className="text-xs text-gray-400 text-center py-2 italic">No sub-events added.</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
          <textarea 
            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none resize-none h-20"
            placeholder="Special events, plans, diet..."
            value={formData.notes || ''}
            onChange={e => setFormData({...formData, notes: e.target.value})}
          ></textarea>
        </div>

        <button 
          type="submit"
          className="w-full bg-primary hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition-colors flex justify-center items-center gap-2 shadow-sm"
        >
          <Check size={18} /> {tripToEdit ? "Save Changes" : "Add Trip"}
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

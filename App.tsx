
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Trip, Idea, TabView } from './types';
import { TripCard } from './components/TripCard';
import { IdeaCard } from './components/IdeaCard';
import { Statistics } from './components/Statistics';
import { TripModal, AddIdeaModal } from './components/Modals';
import { Calendar, PieChart, Lightbulb, Download, Plus, FileJson, Copy, Upload } from 'lucide-react';

// Initial Demo Data
const INITIAL_TRIPS: Trip[] = [
  {
    id: 101,
    startDate: '2025-10-01',
    endDate: '2025-10-05',
    pickupPerson: "Ellyse",
    notes: "Aurora's Birthday celebration.",
    flightNumber: "",
    arrivalTime: "",
    segments: [
      { id: 's1', houseId: 'ellyse', startDate: '2025-10-01', endDate: '2025-10-05' }
    ],
    events: [
      { id: 'e1', title: "Aurora's Birthday Party", date: '2025-10-03' }
    ]
  },
  {
    id: 102,
    startDate: '2025-12-12',
    endDate: '2025-12-21',
    pickupPerson: "Emilio",
    notes: "Orlando Visit. Drop off at airport on the 21st by Thor.",
    flightNumber: "",
    arrivalTime: "",
    segments: [
      { id: 's1', houseId: 'emilio', startDate: '2025-12-12', endDate: '2025-12-16' },
      { id: 's2', houseId: 'ellyse', startDate: '2025-12-16', endDate: '2025-12-17' },
      { id: 's3', houseId: 'thor', startDate: '2025-12-17', endDate: '2025-12-21' }
    ],
    events: []
  },
  {
    id: 1,
    startDate: '2025-12-26',
    endDate: '2026-01-03',
    pickupPerson: "Thor",
    segments: [], // Car trip implies maybe staying at hotels or not assigned to a house for graph
    notes: "Tentative—Jason, Pauli & Thor for After Christmas week. 2 hotel rooms in NYC. Car trip to Grandma’s house.",
    flightNumber: "Car Trip",
    arrivalTime: "",
    events: []
  },
  {
    id: 2,
    startDate: '2026-01-16',
    endDate: '2026-01-18',
    pickupPerson: "Ellyse",
    segments: [], // Staying at AirBnB
    notes: "Thelma’s 80th birthday party in Miami (Sat Jan 17). Staying at Air B&B with Julie & Jorge. Jason might attend.",
    flightNumber: "Fly to Miami",
    arrivalTime: "",
    events: [
      { id: 'e1', title: "Thelma's 80th Birthday", date: '2026-01-17' }
    ]
  },
  {
    id: 3,
    startDate: '2026-02-01',
    endDate: '2026-02-09',
    pickupPerson: "Emilio",
    segments: [
      { id: 's1', houseId: 'emilio', startDate: '2026-02-01', endDate: '2026-02-09' }
    ],
    notes: "Emilio & Gillian’s wedding. Staying at Emilio's house.",
    flightNumber: "Depart DE",
    arrivalTime: "",
    events: [
      { id: 'e1', title: "Wedding Rehearsal Lunch", date: '2026-02-06' }
    ]
  },
  {
    id: 4,
    startDate: '2026-08-05',
    endDate: '2026-08-10',
    pickupPerson: "Ellyse",
    segments: [], // Cruise
    notes: "60th Birthday cruise. Fly to Orlando or Daytona.",
    flightNumber: "Fly to FL",
    arrivalTime: "",
    events: []
  }
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabView>(TabView.TRIPS);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [ideas, setIdeas] = useState<Idea[]>([]);
  
  // Modals & Edit State
  const [isTripModalOpen, setIsTripModalOpen] = useState(false);
  const [isIdeaModalOpen, setIsIdeaModalOpen] = useState(false);
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null);

  // Load Data
  useEffect(() => {
    const savedTrips = localStorage.getItem('grandmaTrips');
    const savedIdeas = localStorage.getItem('grandmaIdeas');
    
    if (savedTrips) {
      setTrips(JSON.parse(savedTrips));
    } else {
      setTrips(INITIAL_TRIPS);
    }

    if (savedIdeas) {
      setIdeas(JSON.parse(savedIdeas));
    }
  }, []);

  // Save Data
  useEffect(() => {
    localStorage.setItem('grandmaTrips', JSON.stringify(trips));
    localStorage.setItem('grandmaIdeas', JSON.stringify(ideas));
  }, [trips, ideas]);

  const openAddTripModal = () => {
    setEditingTrip(null);
    setIsTripModalOpen(true);
  };

  const openEditTripModal = (trip: Trip) => {
    setEditingTrip(trip);
    setIsTripModalOpen(true);
  };

  const handleSaveTrip = (trip: Trip) => {
    let newTrips: Trip[];
    if (editingTrip) {
      // Update existing
      newTrips = trips.map(t => t.id === trip.id ? trip : t);
    } else {
      // Add new
      newTrips = [...trips, trip];
    }
    // Sort by date
    newTrips.sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
    
    setTrips(newTrips);
    setEditingTrip(null);
    setIsTripModalOpen(false);
  };

  const handleDeleteTrip = (id: number) => {
    if (window.confirm('Are you sure you want to delete this trip?')) {
      setTrips(trips.filter(t => t.id !== id));
    }
  };

  const handleAddIdea = (idea: Idea) => {
    setIdeas([...ideas, idea]);
  };

  const handleDeleteIdea = (id: number) => {
    setIdeas(ideas.filter(i => i.id !== id));
  };

  const exportData = () => {
    const data = { trips, ideas, exportDate: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grandma-travel-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyData = () => {
    navigator.clipboard.writeText(JSON.stringify({ trips, ideas })).then(() => {
      alert('✅ Data copied to clipboard!');
    });
  };

  const importData = () => {
    const input = prompt('Paste the exported JSON data here:');
    if (!input) return;
    try {
      const data = JSON.parse(input);
      if (data.trips) setTrips(data.trips);
      if (data.ideas) setIdeas(data.ideas);
      alert('✅ Data imported successfully!');
    } catch (e) {
      alert('❌ Invalid data format.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header />
      
      <main className="max-w-5xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        
        {/* Tabs */}
        <nav className="flex space-x-1 bg-white p-1.5 rounded-xl shadow-sm mb-8 overflow-x-auto">
          {[
            { id: TabView.TRIPS, label: 'Trips', icon: Calendar },
            { id: TabView.CHART, label: 'Time Division', icon: PieChart },
            { id: TabView.IDEAS, label: 'Activity Ideas', icon: Lightbulb },
            { id: TabView.EXPORT, label: 'Export Data', icon: Download },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center gap-2 flex-1 px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-primary text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Content */}
        <div className="min-h-[400px]">
          {activeTab === TabView.TRIPS && (
            <>
              {trips.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-300">
                  <Calendar className="mx-auto h-12 w-12 text-gray-300" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No trips planned</h3>
                  <p className="mt-1 text-sm text-gray-500">Get started by adding a new trip for Grandma.</p>
                  <div className="mt-6">
                    <button onClick={openAddTripModal} className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary hover:bg-indigo-700">
                      <Plus className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                      Add First Trip
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {trips.map(trip => (
                    <TripCard 
                      key={trip.id} 
                      trip={trip} 
                      onDelete={handleDeleteTrip} 
                      onEdit={openEditTripModal}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === TabView.CHART && (
            <div className="max-w-2xl mx-auto">
              <Statistics trips={trips} />
            </div>
          )}

          {activeTab === TabView.IDEAS && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-800">Things To Do</h2>
                <button 
                  onClick={() => setIsIdeaModalOpen(true)} 
                  className="btn bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2 shadow-sm"
                >
                  <Plus size={16} /> Add Idea
                </button>
              </div>
              {ideas.length === 0 ? (
                 <div className="text-center py-12 text-gray-500 bg-white rounded-xl border border-dashed border-gray-200">
                    No ideas yet. What should Grandma do?
                 </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {ideas.map(idea => (
                    <IdeaCard key={idea.id} idea={idea} onDelete={handleDeleteIdea} />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === TabView.EXPORT && (
            <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <div className="text-center mb-8">
                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                   <Download className="text-blue-600 w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Data Management</h2>
                <p className="text-gray-500 mt-2">Save your itinerary to a file or share it with family members.</p>
              </div>

              <div className="grid gap-4">
                <button onClick={exportData} className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-primary hover:bg-indigo-50 transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="bg-indigo-100 p-2 rounded-lg text-primary group-hover:bg-white">
                       <FileJson size={20} />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-gray-900">Download JSON</div>
                      <div className="text-sm text-gray-500">Backup your data to a file</div>
                    </div>
                  </div>
                  <Download size={18} className="text-gray-400 group-hover:text-primary" />
                </button>

                <button onClick={copyData} className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-emerald-500 hover:bg-emerald-50 transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600 group-hover:bg-white">
                       <Copy size={20} />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-gray-900">Copy Shareable Data</div>
                      <div className="text-sm text-gray-500">Copy to clipboard to message family</div>
                    </div>
                  </div>
                  <Copy size={18} className="text-gray-400 group-hover:text-emerald-600" />
                </button>

                <button onClick={importData} className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-amber-500 hover:bg-amber-50 transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="bg-amber-100 p-2 rounded-lg text-amber-600 group-hover:bg-white">
                       <Upload size={20} />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-gray-900">Import Data</div>
                      <div className="text-sm text-gray-500">Paste data from family</div>
                    </div>
                  </div>
                  <Upload size={18} className="text-gray-400 group-hover:text-amber-600" />
                </button>
              </div>
              
              <div className="mt-8 p-4 bg-yellow-50 rounded-lg border border-yellow-100 text-sm text-yellow-800">
                <strong>⚠️ Note:</strong> Data is saved in your browser's local storage. If you switch devices or clear cache, use the export feature to save your data.
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Floating Action Button (FAB) for mobile convenience on Trips tab */}
      {activeTab === TabView.TRIPS && (
        <button
          onClick={openAddTripModal}
          className="fixed bottom-6 right-6 bg-primary hover:bg-indigo-700 text-white rounded-full p-4 shadow-xl transition-transform hover:scale-110 active:scale-95 z-40 md:hidden"
        >
          <Plus size={24} />
        </button>
      )}

      {/* Modals */}
      <TripModal 
        isOpen={isTripModalOpen} 
        onClose={() => setIsTripModalOpen(false)} 
        onSave={handleSaveTrip} 
        tripToEdit={editingTrip}
      />
      <AddIdeaModal isOpen={isIdeaModalOpen} onClose={() => setIsIdeaModalOpen(false)} onSave={handleAddIdea} />
    </div>
  );
};

export default App;

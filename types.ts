export interface StayData {
  ellyse: number;
  emilio: number;
  thor: number;
}

export interface Trip {
  id: number;
  startDate: string;
  endDate: string;
  flightNumber?: string;
  arrivalTime?: string;
  pickupPerson: string;
  stays: StayData;
  notes?: string;
}

export interface Idea {
  id: number;
  title: string;
  description?: string;
  location: string;
  dateAdded: string;
}

export enum TabView {
  TRIPS = 'trips',
  CHART = 'chart',
  IDEAS = 'ideas',
  EXPORT = 'export'
}

export const HOUSES = [
  { id: 'ellyse', label: 'Ellyse', color: '#3B82F6' }, // Blue
  { id: 'emilio', label: 'Emilio', color: '#F59E0B' }, // Amber
  { id: 'thor', label: "Thor's House", color: '#10B981' } // Emerald
] as const;
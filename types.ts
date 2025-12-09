
export interface StaySegment {
  id: string; // Unique ID for keying
  houseId: 'ellyse' | 'emilio' | 'thor';
  startDate: string;
  endDate: string;
}

export interface TripEvent {
  id: string;
  title: string;
  date?: string;
}

export interface Trip {
  id: number;
  startDate: string;
  endDate: string;
  flightNumber?: string;
  arrivalTime?: string;
  pickupPerson: 'Ellyse' | 'Emilio' | 'Thor';
  segments: StaySegment[];
  events: TripEvent[];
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
  { id: 'ellyse', label: "Ellyse's House", color: '#3B82F6' }, // Blue
  { id: 'emilio', label: "Emilio's House", color: '#F59E0B' }, // Amber
  { id: 'thor', label: "Thor's House", color: '#10B981' } // Emerald
] as const;

export const PICKUP_PEOPLE = [
  "Ellyse",
  "Emilio",
  "Thor"
] as const;

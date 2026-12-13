import type { Units } from './units';

export interface IpWhoResponse {
  success: boolean;
  ip: string;
  latitude: number;
  longitude: number;
  city: string;
  timezone: {
    id: string;
  };
}

export interface OpenMeteoCoordinatesResponse {
  results?: Coordinates[];
}

export interface Coordinates {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

type Status = 'idle' | 'loading' | 'success' | 'error';

export interface OpenMeteoWeatherResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  current_units: Units;
  current: {
    time: string;
    weather_code: number;
  } & Record<keyof Units, number>;
  generationtime_ms: number;
}

export interface Weather {
  weather: Record<keyof Units, number>;
  code: number;
  fetchedAt: string;
}

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: Weather;
  status: Status;
  error?: string;
}

export interface OpenMeteoErrorResponse {
  error: boolean;
  reason: string;
}

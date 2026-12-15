export type UnitsSystem = 'metric' | 'imperial';

export interface Units {
  temperature_2m: string;
  wind_speed_10m: string;
  precipitation: string;
}

export const UNIT_SYSTEM_VARIANTS = {
  m: 'metric',
  i: 'imperial',
} as const;

export const UNIT_SYSTEM_PARAMS = {
  imperial: {
    temperature_unit: 'fahrenheit',
    wind_speed_unit: 'mph',
    precipitation_unit: 'inch',
  },
  metric: {
    temperature_unit: 'celsius',
    wind_speed_unit: 'kmh',
    precipitation_unit: 'mm',
  },
};

export const UNIT_SYSTEM_SIGLES = {
  imperial: {
    temperature_2m: '°F',
    wind_speed_10m: 'mp/h',
    precipitation: 'inch',
  },
  metric: {
    temperature_2m: '°C',
    wind_speed_10m: 'km/h',
    precipitation: 'mm',
  },
};

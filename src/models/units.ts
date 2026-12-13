export type UnitsSystem = 'metric' | 'imperial';

export interface Units {
  temperature_unit: string;
  wind_speed_unit: string;
  precipitation_unit: string;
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
    temperature_unit: '°F',
    wind_speed_unit: 'mp/h',
    precipitation_unit: 'inch',
  },
  metric: {
    temperature_unit: '°C',
    wind_speed_unit: 'km/h',
    precipitation_unit: 'mm',
  },
};

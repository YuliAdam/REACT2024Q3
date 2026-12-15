import type {
  Coordinates,
  OpenMeteoErrorResponse,
  OpenMeteoWeatherResponse,
  LocationWeather,
} from '@/models/responses.model';
import { UNIT_SYSTEM_PARAMS, type UnitsSystem } from '@/models/units.model';

export const weatherDataParams = [
  'temperature_2m',
  'wind_speed_10m',
  'precipitation',
  'weather_code',
];

export async function getWeatherByCoordinates(
  coordinates: Coordinates,
  units: UnitsSystem,
  signal: AbortSignal,
) {
  const unitsParam = UNIT_SYSTEM_PARAMS[units];
  const params = new URLSearchParams({
    latitude: `${coordinates.latitude}`,
    longitude: `${coordinates.longitude}`,
    current: weatherDataParams.join(','),
    timezone: coordinates.timezone,
    ...unitsParam,
  });
  const weather = await fetchWeather(params, signal);

  return 'error' in weather
    ? convertErrorResponseToLocationWeather(weather, coordinates, units)
    : convertToLocationWeather(weather, coordinates);
}

export async function fetchWeather(
  params: URLSearchParams,
  signal: AbortSignal,
): Promise<OpenMeteoWeatherResponse | OpenMeteoErrorResponse> {
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { signal });

  return await response.json();
}

function convertToLocationWeather(
  weather: OpenMeteoWeatherResponse,
  city: Coordinates,
): LocationWeather {
  return {
    id: city.id,
    name: city.name,
    latitude: city.latitude,
    longitude: city.longitude,
    units: weather.current_units,
    weather: {
      values: {
        temperature_2m: weather.current.temperature_2m,
        wind_speed_10m: weather.current.wind_speed_10m,
        precipitation: weather.current.precipitation,
      },
      code: weather.current.weather_code,
      fetchedAt: weather.current.time,
    },
    status: 'success',
  };
}

function convertErrorResponseToLocationWeather(
  response: OpenMeteoErrorResponse,
  city: Coordinates,
  units: UnitsSystem,
): LocationWeather {
  return {
    id: city.id,
    name: city.name,
    latitude: city.latitude,
    longitude: city.longitude,
    units: {
      temperature_2m: UNIT_SYSTEM_PARAMS[units].temperature_unit,
      wind_speed_10m: UNIT_SYSTEM_PARAMS[units].wind_speed_unit,
      precipitation: UNIT_SYSTEM_PARAMS[units].precipitation_unit,
    },
    status: 'error',
    error: response.reason,
  };
}

import type {
  Coordinates,
  OpenMeteoErrorResponse,
  OpenMeteoWeatherResponse,
  SavedLocation,
} from '@/models/responses';
import { UNIT_SYSTEM_PARAMS, type UnitsSystem } from '@/models/units';

const weatherDataParams = 'temperature_2m,wind_speed_10m,precipitation,weather_code';

export async function getCurrentWeather(coordinates: Coordinates, units: UnitsSystem) {
  const unitsParam = UNIT_SYSTEM_PARAMS[units];
  const params = new URLSearchParams({
    latitude: `${coordinates.latitude}`,
    longitude: `${coordinates.longitude}`,
    current: weatherDataParams,
    timezone: coordinates.timezone,
    ...unitsParam,
  });
  const weather = await fetchCurrentWeather(params);

  return 'error' in weather
    ? convertErrorResponseToSavedLocation(weather, coordinates, units)
    : convertToSavedLocation(weather, coordinates);
}

export async function fetchCurrentWeather(
  params: URLSearchParams,
): Promise<OpenMeteoWeatherResponse | OpenMeteoErrorResponse> {
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);

  return await response.json();
}

function convertToSavedLocation(
  weather: OpenMeteoWeatherResponse,
  city: Coordinates,
): SavedLocation {
  return {
    id: city.id,
    name: city.name,
    latitude: city.latitude,
    longitude: city.longitude,
    units: weather.current_units,
    weather: {
      weather: {
        temperature_unit: weather.current.temperature_unit,
        wind_speed_unit: weather.current.wind_speed_unit,
        precipitation_unit: weather.current.precipitation_unit,
      },
      code: weather.current.weather_code,
      fetchedAt: weather.current.time,
    },
    status: 'success',
  };
}

function convertErrorResponseToSavedLocation(
  response: OpenMeteoErrorResponse,
  city: Coordinates,
  units: UnitsSystem,
): SavedLocation {
  return {
    id: city.id,
    name: city.name,
    latitude: city.latitude,
    longitude: city.longitude,
    units: UNIT_SYSTEM_PARAMS[units],
    status: 'error',
    error: response.reason,
  };
}

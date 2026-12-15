import type {
  Coordinates,
  IpWhoResponse,
  OpenMeteoCoordinatesResponse,
} from '../models/responses.model';

const defaultIpWhoResponse: Coordinates = {
  latitude: 53.90019,
  longitude: 27.56653,
  id: '625144',
  name: 'Minsk',
  timezone: 'Europe/Minsk',
};

const cityParams = new URLSearchParams({
  count: '1',
  language: 'EN',
  format: 'json',
});

export async function fetchCurrentCoordinates(): Promise<Coordinates> {
  const data = await fetch('https://ipwho.is/');

  if (!data.ok) {
    return defaultIpWhoResponse;
  }

  const jsonData: IpWhoResponse = await data.json();

  return jsonData.success ? convertIpWhoResponseToCoordinates(jsonData) : defaultIpWhoResponse;
}

export async function fetchCoordinatesByCityName(
  city: string,
  signal: AbortSignal,
): Promise<Coordinates | null> {
  const params = new URLSearchParams({
    ...cityParams,
    name: city,
  });
  const data = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`, { signal });

  if (!data.ok) {
    return null;
  }

  const jsonData: OpenMeteoCoordinatesResponse = await data.json();

  if (!jsonData.results) {
    return null;
  }

  return jsonData.results[0];
}

function convertIpWhoResponseToCoordinates(response: IpWhoResponse): Coordinates {
  return {
    id: response.ip,
    latitude: response.latitude,
    longitude: response.longitude,
    name: response.city,
    timezone: response.timezone.id,
  };
}

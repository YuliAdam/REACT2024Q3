import type { Coordinates, LocationWeather } from '@/models/responses.model';
import { UNIT_SYSTEM_SIGLES, UNIT_SYSTEM_VARIANTS, type UnitsSystem } from '@/models/units.model';
import { WEATHER_CODES } from '@/models/weatherCodes.model';
import { fetchCoordinatesByCityName, fetchCurrentCoordinates } from '@/services/geolocationService';
import { getWeatherByCoordinates } from '@/services/weatherService';
import { useEffect, useReducer, useState } from 'react';
import './weather.scss';
import Star from '@/assets/star';
import Loading from '../loading/Loading';
import favoritesReducer from '@/reducers/favorites.reducer';
import useLocalStorage from '@/hooks/useLocalStorage';

const unknownWeatherDescr = 'Unknown weather';

const weatherProps = ['Temperature', 'Wind speed', 'Precipitation'];

const initUnitSystem = UNIT_SYSTEM_VARIANTS.i;

const initialFavorites: LocationWeather[] = [];

type WeatherProps = {
  unitSystem: UnitsSystem;
  location: string | null;
};

const fetchWeather = async (
  coordinates: Coordinates,
  unitSystem: UnitsSystem,
  signal: AbortSignal,
) => {
  return await getWeatherByCoordinates(coordinates, unitSystem, signal);
};

export default function Weather(props: WeatherProps) {
  const [locationWeather, setLocationWeather] = useState<LocationWeather | null>(null);

  const [favorites, setFavorites] = useState(false);

  const [loading, setLoading] = useState(true);

  const [favoritesList, dispatchFavorites] = useReducer(favoritesReducer, initialFavorites);

  const [storedFavorites, setStoredFavorites] = useLocalStorage<LocationWeather[]>('favorites', []);

  useEffect(() => {
    const controller = new AbortController();

    dispatchFavorites({
      type: 'SET_FAVORITES',
      payload: storedFavorites,
    });

    const loadWeather = async () => {
      try {
        setLoading(true);

        const coordinates = props.location
          ? await fetchCoordinatesByCityName(props.location, controller.signal)
          : await fetchCurrentCoordinates();

        if (!coordinates) return;

        const response = await fetchWeather(
          coordinates,
          props.location ? props.unitSystem : initUnitSystem,
          controller.signal,
        );

        setLocationWeather(response);
        setFavorites(storedFavorites.some((item) => item.id === response.id));
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void loadWeather();

    return () => controller.abort();
  }, [props.location, props.unitSystem]);

  function getWeatherProp(prop: string) {
    if (prop === weatherProps[0]) return 'temperature_2m';
    return prop === weatherProps[1] ? 'wind_speed_10m' : 'precipitation';
  }

  function handleFavorits() {
    if (locationWeather) {
      dispatchFavorites({
        type: favorites ? 'REMOVE_FAVORITES' : 'ADD_FAVORITES',
        payload: [locationWeather],
      });
      setStoredFavorites(
        favorites
          ? favoritesList.filter((i) => i.id !== locationWeather.id)
          : [...favoritesList, locationWeather],
      );
      setFavorites(!favorites);
    }
  }

  return !loading && locationWeather && locationWeather.weather ? (
    <section className="weather">
      <div className="weather__header">
        <h2 className="weather__city">{locationWeather.name}</h2>
        <button className="weather__btn" onClick={handleFavorits}>
          <Star className={`weather__star ${favorites ? 'weather__star--active' : ''}`} />
        </button>
      </div>
      <p className="weather_descr">
        Weather: {WEATHER_CODES[locationWeather.weather.code] ?? unknownWeatherDescr}
      </p>
      <div className="weather_props">
        {weatherProps.map((prop) => (
          <p key={prop} className="weather_props__item">
            {prop}: {locationWeather.weather?.values[getWeatherProp(prop)]}{' '}
            {UNIT_SYSTEM_SIGLES[props.unitSystem][getWeatherProp(prop)]}
          </p>
        ))}
      </div>
    </section>
  ) : (
    <Loading />
  );
}

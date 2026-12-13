import type { LocationWeather } from '@/models/responses.model';
import { UNIT_SYSTEM_SIGLES, UNIT_SYSTEM_VARIANTS, type UnitsSystem } from '@/models/units.model';
import { WEATHER_CODES } from '@/models/weatherCodes.model';
import { fetchCurrentCoordinates } from '@/services/geolocationService';
import { getCurrentWeather } from '@/services/weatherService';
import { useEffect, useState } from 'react';
import './weather.scss';

const unknownWeatherDescr = 'Unknown weather';

const weatherProps = ['Temperature', 'Wind speed', 'Precipitation'];

export default function Weather() {
  const [locationWeather, setLocationWeather] = useState<LocationWeather | null>(null);

  const sis: UnitsSystem = UNIT_SYSTEM_VARIANTS.i;

  useEffect(() => {
    fetchCurrentCoordinates().then((resp) => {
      getCurrentWeather(resp, sis).then((response) => {
        setLocationWeather(response);
        console.log(response);
      });
    });
  }, []);

  function getWeatherProp(prop: string) {
    if (prop === weatherProps[0]) return 'temperature_2m';
    return prop === weatherProps[1] ? 'wind_speed_10m' : 'precipitation';
  }

  return locationWeather && locationWeather.weather ? (
    <section className="weather">
      <h2 className="weather__city">{locationWeather.name}</h2>
      <p className="weather_descr">
        Weather: {WEATHER_CODES[locationWeather.weather.code] ?? unknownWeatherDescr}
      </p>
      <div className="weather_props">
        {weatherProps.map((prop) => (
          <p key={prop} className="weather_props__item">
            {prop}: {locationWeather.weather?.values[getWeatherProp(prop)]}{' '}
            {UNIT_SYSTEM_SIGLES[sis][getWeatherProp(prop)]}
          </p>
        ))}
      </div>
    </section>
  ) : (
    <div>loading ...</div>
  );
}

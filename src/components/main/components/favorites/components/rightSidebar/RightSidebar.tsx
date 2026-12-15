import useLocalStorage, { getStored } from '@/hooks/useLocalStorage';
import type { LocationWeather } from '@/models/responses.model';
import './rightSidebar.scss';
import { useEffect, useReducer } from 'react';
import favoritesReducer from '@/reducers/favorites.reducer';

export default function RightSidebar(props: Readonly<{ open: boolean }>) {
  const [storedFavorites, setStoredFavorites] = useLocalStorage<LocationWeather[]>('favorites', []);

  const [favoritesList, dispatchFavorites] = useReducer(favoritesReducer, storedFavorites);

  useEffect(() => {
    if (props.open) {
      const stored = getStored('favorites');
      dispatchFavorites({
        type: 'ADD_FAVORITES',
        payload: [...stored],
      });
    } else {
      setStoredFavorites(favoritesList);
    }
  }, [props.open]);

  function removeFavorite(location: LocationWeather) {
    dispatchFavorites({
      type: 'REMOVE_FAVORITES',
      payload: [location],
    });
  }

  return (
    <div className={`right-sidebar ${props.open ? 'right-sidebar--active' : ''}`}>
      {favoritesList.map((i) => (
        <div className="right-sidebar__item" key={i.id}>
          <p>
            {i.name} ({i.weather?.values.temperature_2m} {i.units.temperature_2m},{' '}
            {i.weather?.values.wind_speed_10m} {i.units.wind_speed_10m},{' '}
            {i.weather?.values.precipitation} {i.units.precipitation} )
          </p>
          <button onClick={() => removeFavorite(i)}>-</button>
        </div>
      ))}
    </div>
  );
}

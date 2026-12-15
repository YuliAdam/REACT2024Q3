import type { LocationWeather } from '@/models/responses.model';

export default function favoritesReducer(
  state: LocationWeather[],
  action: { type: string; payload: LocationWeather[] },
) {
  switch (action.type) {
    case 'ADD_FAVORITES': {
      const difList = action.payload.filter((i) => !state.map((item) => item.id).includes(i.id));
      return [...state, ...difList];
    }

    case 'REMOVE_FAVORITES': {
      const list = action.payload.map((i) => i.id);
      return state.filter((item) => !list.includes(item.id));
    }

    case 'SET_FAVORITES':
      return action.payload;

    default:
      return state;
  }
}

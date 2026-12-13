import './main.scss';
import Search from './components/search/Search';
import Favorites from './components/favorites/Favorites';
import Weather from './components/weather/Weather';

export default function Main() {
  return (
    <main className="main">
      <Search />
      <Favorites />
      <Weather />
    </main>
  );
}

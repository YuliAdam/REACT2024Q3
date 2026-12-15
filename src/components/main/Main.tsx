import './main.scss';
import Favorites from './components/favorites/Favorites';
import MeteoWrapper from './components/meteoWrapper/MeteoWrapper';

export default function Main() {
  return (
    <main className="main">
      <Favorites />
      <MeteoWrapper />
    </main>
  );
}

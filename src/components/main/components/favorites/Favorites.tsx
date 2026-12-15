import { useState } from 'react';
import FavoritesIcon from '@/assets/favorites';
import './favorites.scss';
import RightSidebar from './components/rightSidebar/RightSidebar';

export default function Favorites() {
  const [open, setOpen] = useState(false);

  return (
    <section className="favorites">
      <button onClick={() => setOpen(!open)} title="Favorites">
        <FavoritesIcon className={`favorites__icon ${open ? 'favorites__icon--active' : ''}`} />
      </button>
      <RightSidebar open={open} />
    </section>
  );
}

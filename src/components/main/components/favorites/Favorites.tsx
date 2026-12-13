import { useState } from 'react';
import Star from '@assets/favorites';
import './favorites.scss';

export default function Favorites() {
  const [open, setOpen] = useState(false);

  return (
    <section className="favorites">
      <button onClick={() => setOpen(!open)} title="Favorites">
        <Star className={`favorites__star ${open ? 'favorites__star--active' : ''}`} />
      </button>
    </section>
  );
}

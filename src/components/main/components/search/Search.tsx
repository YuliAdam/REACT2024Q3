import searchIcon from '@assets/search.svg';
import './search.scss';
import { useState } from 'react';
import { UNIT_SYSTEM_VARIANTS, type UnitsSystem } from '@/models/units.model';

export default function Search() {
  const [unitSystem, setUnitSystem] = useState<UnitsSystem>(UNIT_SYSTEM_VARIANTS.i);
  const [city, setCity] = useState('');

  return (
    <nav className="nav">
      <div className="nav__search">
        <select
          name="unitSystem"
          value={unitSystem}
          onChange={(e) =>
            setUnitSystem(
              e.target.value === UNIT_SYSTEM_VARIANTS.i
                ? UNIT_SYSTEM_VARIANTS.i
                : UNIT_SYSTEM_VARIANTS.m,
            )
          }
        >
          <option value={UNIT_SYSTEM_VARIANTS.m}>{UNIT_SYSTEM_VARIANTS.m}</option>
          <option value={UNIT_SYSTEM_VARIANTS.i}>{UNIT_SYSTEM_VARIANTS.i}</option>
        </select>
        <input
          type="text"
          placeholder="Search for a city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit" title="Search">
          <img src={searchIcon} alt="Search" />
        </button>
      </div>
    </nav>
  );
}

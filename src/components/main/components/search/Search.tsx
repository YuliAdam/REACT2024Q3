import searchIcon from '@assets/search.svg';
import './search.scss';
import { UNIT_SYSTEM_VARIANTS, type UnitsSystem } from '@/models/units.model';
import { useState } from 'react';

type SearchProps = {
  unitSystem: UnitsSystem;
  setUnitSystem: (system: UnitsSystem) => void;
  setLocation: (city: string) => void;
};

export default function Search(props: Readonly<SearchProps>) {
  const [city, setCity] = useState('');

  function searchLocation(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && !!city) props.setLocation(city);
  }

  return (
    <nav className="nav">
      <div className="nav__search">
        <select
          name="unitSystem"
          value={props.unitSystem}
          onChange={(e) =>
            props.setUnitSystem(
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
          onKeyDown={(e) => searchLocation(e)}
        />
        <button type="submit" title="Search" onClick={() => !!city && props.setLocation(city)}>
          <img src={searchIcon} alt="Search" />
        </button>
      </div>
    </nav>
  );
}

import { UNIT_SYSTEM_VARIANTS, type UnitsSystem } from '@/models/units.model';
import Search from '../search/Search';
import Weather from '../weather/Weather';
import { useState } from 'react';

const initUnitSystem = UNIT_SYSTEM_VARIANTS.i;

export default function MeteoWrapper() {
  const [unitSystem, setUnitSystem] = useState<UnitsSystem>(initUnitSystem);

  const [location, setLocation] = useState<string | null>(null);

  return (
    <>
      <Search unitSystem={unitSystem} setUnitSystem={setUnitSystem} setLocation={setLocation} />
      <Weather unitSystem={unitSystem} location={location} />
    </>
  );
}

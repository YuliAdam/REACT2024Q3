import type { SavedLocation } from '@/models/responses';
import { UNIT_SYSTEM_VARIANTS } from '@/models/units';
import { fetchCurrentCoordinates } from '@/services/geolocationService';
import { getCurrentWeather } from '@/services/weatherService';
import { useEffect, useState } from 'react';

export default function Weather() {
  const [res, setRes] = useState<SavedLocation | null>(null);

  useEffect(() => {
    fetchCurrentCoordinates().then((resp) => {
      getCurrentWeather(resp, UNIT_SYSTEM_VARIANTS.i).then((response) => {
        console.log(response);
        setRes(response);
      });
    });
  }, []);

  return <section className="weather">{JSON.stringify(res, null, 2)}</section>;
}

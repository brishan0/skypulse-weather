import { useState, useEffect } from 'react';

const WMO_CODES = {
  0: 'Clear Sky',
  1: 'Mainly Clear',
  2: 'Partly Cloudy',
  3: 'Overcast',
  45: 'Foggy',
  48: 'Depositing Rime Fog',
  51: 'Light Drizzle',
  53: 'Moderate Drizzle',
  55: 'Dense Drizzle',
  61: 'Slight Rain',
  63: 'Moderate Rain',
  65: 'Heavy Rain',
  71: 'Slight Snow',
  73: 'Moderate Snow',
  75: 'Heavy Snow',
  80: 'Rain Showers',
  95: 'Thunderstorm',
};

export function useWeather(city, unit) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!city) return;
    const controller = new AbortController();

    async function fetchWeatherData() {
      setLoading(true);
      setError(null);

      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,weather_code&temperature_unit=${unit}`;
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`HTTP Error ${response.status}: Unable to fetch weather`);
        }

        const data = await response.json();
        setWeather({
          cityName: city.name,
          temperature: data.current.temperature_2m,
          humidity: data.current.relative_humidity_2m,
          condition: WMO_CODES[data.current.weather_code] || 'Variable Conditions',
          observedAt: data.current.time,
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchWeatherData();
    return () => controller.abort();
  }, [city, unit]);

  return { weather, loading, error };
}
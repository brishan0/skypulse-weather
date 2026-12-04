import { useState } from 'react';
import { useWeather } from '../hooks/useWeather';
import WeatherCard from '../components/WeatherCard';

const CITIES = [
  { id: 'pkr', name: 'Pokhara, Nepal', lat: 28.2669, lon: 83.9685 },
  { id: 'jml', name: 'Jumla, Nepal', lat: 29.1832, lon: 83.9563 },
  { id: 'brt', name: 'Biratnagar, Nepal', lat: 26.4550, lon: 87.2701 },
  { id: 'jms', name: 'Jomsom, Nepal', lat: 27.8824, lon: 83.9282 },
  { id: 'ith', name: 'Itahari, Nepal', lat: 26.6284, lon: 87.0701 },
];

export default function Home({ unit }) {
  const [selectedCityId, setSelectedCityId] = useState(CITIES[0].id);

  const activeCity = CITIES.find((c) => c.id === selectedCityId) || CITIES[0];
  const { weather, loading, error } = useWeather(activeCity, unit);

  return (
    <section className="page-card">
      <h1>Live Weather Dashboard</h1>
      <p className="subtitle">
        Select a location below to retrieve real-time atmospheric telemetry from Open-Meteo.
      </p>

      <div className="selector-box">
        <label htmlFor="city-select">Select City (5 Locations):</label>
        <select
          id="city-select"
          value={selectedCityId}
          onChange={(e) => setSelectedCityId(e.target.value)}
        >
          {CITIES.map((city) => (
            <option key={city.id} value={city.id}>
              {city.name}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="status-msg">Fetching live weather data...</p>}
      {error && <p className="status-msg error">{error}</p>}
      {!loading && !error && <WeatherCard weather={weather} unit={unit} />}
    </section>
  );
}
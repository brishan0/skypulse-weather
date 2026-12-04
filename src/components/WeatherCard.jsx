export default function WeatherCard({ weather, unit }) {
  if (!weather) return null;

  return (
    <article className="weather-card">
      <div className="weather-card-header">
        <h2>{weather.cityName}</h2>
        <span className="timestamp">Updated: {weather.observedAt.replace('T', ' ')} UTC</span>
      </div>

      <div className="weather-metrics">
        <div className="metric-item">
          <span className="metric-label">Temperature</span>
          <span className="metric-value">
            {weather.temperature}°{unit === 'celsius' ? 'C' : 'F'}
          </span>
        </div>

        <div className="metric-item">
          <span className="metric-label">Humidity</span>
          <span className="metric-value">{weather.humidity}%</span>
        </div>

        <div className="metric-item">
          <span className="metric-label">Conditions</span>
          <span className="metric-value">{weather.condition}</span>
        </div>
      </div>
    </article>
  );
}
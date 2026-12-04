export default function About() {
  return (
    <section className="page-card">
      <h1>About SkyPulse Weather</h1>
      <p>
        SkyPulse Weather is a responsive client-side Single-Page Application (SPA) engineered
        with React to demonstrate declarative multi-page routing, custom hook encapsulation,
        RESTful API consumption, and persistent Local Storage synchronization.
      </p>

      <h2>Application Build Stack</h2>
      <ul className="stack-list">
        <li>
          <strong>Core Library:</strong> React 18 (Functional Components, State &amp; Effect Hooks)
        </li>
        <li>
          <strong>Client-Side Routing:</strong> React Router v6 (<code>BrowserRouter</code>,{' '}
          <code>Routes</code>, <code>Route</code>, <code>NavLink</code>)
        </li>
        <li>
          <strong>Custom Hooks:</strong> <code>useWeather</code> (Open-Meteo REST API) and{' '}
          <code>useLocalStorage</code> (Browser Persistence)
        </li>
        <li>
          <strong>Modular UI Components:</strong> Shared <code>&lt;Navbar /&gt;</code> and
          reusable <code>&lt;WeatherCard /&gt;</code>
        </li>
        <li>
          <strong>Weather Data Provider:</strong> Open-Meteo Forecast API (CC BY 4.0 Open Access)
        </li>
      </ul>
    </section>
  );
}
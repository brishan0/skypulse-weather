import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import { useLocalStorage } from './hooks/useLocalStorage';
import './App.css';

export default function App() {
  const [unit, setUnit] = useLocalStorage('skypulse_unit', 'celsius');
  const [theme, setTheme] = useLocalStorage('skypulse_theme', 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar unit={unit} setUnit={setUnit} theme={theme} setTheme={setTheme} />
        <main className="main-container">
          <Routes>
            <Route path="/" element={<Home unit={unit} />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
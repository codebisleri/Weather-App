import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import { Loader2, AlertCircle } from 'lucide-react';

// Open-Meteo APIs
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';
const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [locationName, setLocationName] = useState('London');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWeather = async (city) => {
    try {
      setLoading(true);
      setError(null);

      // 1. Geocoding
      const geoRes = await fetch(`${GEOCODING_API}?name=${city}&count=1&language=en&format=json`);
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('City not found');
      }

      const { latitude, longitude, name, country } = geoData.results[0];
      setLocationName(`${name}, ${country}`);

      // 2. Weather
      const weatherRes = await fetch(
        `${WEATHER_API}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
      );

      if (!weatherRes.ok) throw new Error('Failed to fetch weather data');

      const data = await weatherRes.json();
      setWeatherData(data);

    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather('London');
  }, []);

  const handleSearch = (query) => {
    fetchWeather(query);
  };

  return (
    <div className="container">
      <SearchBar onSearch={handleSearch} />

      {error && (
        <div className="glass-panel animate-fade-in" style={{
          marginTop: '2rem',
          textAlign: 'center',
          color: '#ff6b6b',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <AlertCircle size={48} />
          <p>{error}</p>
        </div>
      )}

      {loading && !error && (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          padding: '4rem'
        }}>
          <Loader2 className="animate-spin" size={48} color="rgba(255,255,255,0.5)" />
          <style>{`
            .animate-spin { animation: spin 1s linear infinite; }
            @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          `}</style>
        </div>
      )}

      {!loading && !error && weatherData && (
        <>
          <CurrentWeather
            data={weatherData.current}
            location={locationName}
          />
          <Forecast
            data={weatherData.daily}
          />
        </>
      )}
    </div>
  );
}

export default App;

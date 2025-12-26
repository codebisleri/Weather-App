import React from 'react';
import { format } from 'date-fns';
import { getWeatherIcon, getWeatherDescription } from '../utils/weatherUtils';
import { Wind, Droplets, Thermometer } from 'lucide-react';

const CurrentWeather = ({ data, location }) => {
    if (!data) return null;

    const { temperature_2m, relative_humidity_2m, apparent_temperature, weather_code, wind_speed_10m } = data;

    return (
        <div className="glass-panel animate-fade-in" style={{ marginTop: '2rem', textAlign: 'center' }}>
            <div>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>{location}</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                    {format(new Date(), 'EEEE, d MMMM yyyy')}
                </p>
            </div>

            <div style={{ margin: '3rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ marginBottom: '1rem' }}>
                    {getWeatherIcon(weather_code, 120)}
                </div>
                <h1 style={{ fontSize: '6rem', fontWeight: '800', lineHeight: 1 }}>
                    {Math.round(temperature_2m)}°
                </h1>
                <p style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginTop: '1rem' }}>
                    {getWeatherDescription(weather_code)}
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1rem',
                marginTop: '3rem',
                paddingTop: '2rem',
                borderTop: '1px solid var(--glass-border)'
            }}>
                <div className="detail-item">
                    <Wind size={24} style={{ marginBottom: '0.5rem', opacity: 0.8 }} />
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Wind</p>
                    <p style={{ fontSize: '1.2rem', fontWeight: '600' }}>{wind_speed_10m} km/h</p>
                </div>
                <div className="detail-item">
                    <Droplets size={24} style={{ marginBottom: '0.5rem', opacity: 0.8 }} />
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Humidity</p>
                    <p style={{ fontSize: '1.2rem', fontWeight: '600' }}>{relative_humidity_2m}%</p>
                </div>
                <div className="detail-item">
                    <Thermometer size={24} style={{ marginBottom: '0.5rem', opacity: 0.8 }} />
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Feels Like</p>
                    <p style={{ fontSize: '1.2rem', fontWeight: '600' }}>{Math.round(apparent_temperature)}°</p>
                </div>
            </div>
        </div>
    );
};

export default CurrentWeather;

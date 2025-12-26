import React from 'react';
import { format } from 'date-fns';
import { getWeatherIcon } from '../utils/weatherUtils';

const Forecast = ({ data }) => {
    if (!data) return null;

    const { time, weather_code, temperature_2m_max, temperature_2m_min } = data;

    // Map the arrays into an object structure for easier rendering
    // Skipping index 0 as it usually represents today (which is shown in current weather)
    const forecastDays = time.slice(1, 6).map((date, index) => ({
        date,
        code: weather_code[index + 1],
        max: temperature_2m_max[index + 1],
        min: temperature_2m_min[index + 1]
    }));

    return (
        <div className="glass-panel animate-fade-in" style={{ marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.4rem' }}>5-Day Forecast</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {forecastDays.map((day) => (
                    <div key={day.date} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '1rem',
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '16px'
                    }}>
                        <span style={{ width: '100px', fontWeight: '500' }}>
                            {format(new Date(day.date), 'EEEE')}
                        </span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            {getWeatherIcon(day.code, 24)}
                            <div style={{ display: 'flex', gap: '1rem', width: '100px', justifyContent: 'flex-end' }}>
                                <span style={{ fontWeight: 'bold' }}>{Math.round(day.max)}°</span>
                                <span style={{ color: 'var(--text-secondary)' }}>{Math.round(day.min)}°</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Forecast;

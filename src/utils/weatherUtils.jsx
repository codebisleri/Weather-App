import {
    Sun,
    CloudSun,
    CloudFog,
    CloudDrizzle,
    CloudRain,
    CloudSnow,
    CloudLightning,
    Cloud,
    Wind,
    Droplets,
    Thermometer
} from 'lucide-react';
import React from 'react';

export const getWeatherDescription = (code) => {
    const codes = {
        0: "Clear Sky",
        1: "Mainly Clear",
        2: "Partly Cloudy",
        3: "Overcast",
        45: "Fog",
        48: "Depositing Rime Fog",
        51: "Light Drizzle",
        53: "Moderate Drizzle",
        55: "Dense Drizzle",
        56: "Light Freezing Drizzle",
        57: "Dense Freezing Drizzle",
        61: "Slight Rain",
        63: "Moderate Rain",
        65: "Heavy Rain",
        66: "Light Freezing Rain",
        67: "Heavy Freezing Rain",
        71: "Slight Snow",
        73: "Moderate Snow",
        75: "Heavy Snow",
        77: "Snow Grains",
        80: "Slight Rain Showers",
        81: "Moderate Rain Showers",
        82: "Violent Rain Showers",
        85: "Slight Snow Showers",
        86: "Heavy Snow Showers",
        95: "Thunderstorm",
        96: "Thunderstorm with Hail",
        99: "Thunderstorm with Heavy Hail"
    };
    return codes[code] || "Unknown";
};

export const getWeatherIcon = (code, size = 24, className = "") => {
    const props = { size, className };

    if (code === 0) return <Sun {...props} />;
    if ([1, 2, 3].includes(code)) return <CloudSun {...props} />;
    if ([45, 48].includes(code)) return <CloudFog {...props} />;
    if ([51, 53, 55, 56, 57].includes(code)) return <CloudDrizzle {...props} />;
    if ([61, 63, 65, 80, 81, 82].includes(code)) return <CloudRain {...props} />;
    if ([71, 73, 75, 77, 85, 86].includes(code)) return <CloudSnow {...props} />;
    if ([95, 96, 99].includes(code)) return <CloudLightning {...props} />;

    return <Cloud {...props} />;
};

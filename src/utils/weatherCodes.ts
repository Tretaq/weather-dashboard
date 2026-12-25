export type WeatherTheme = 'clear' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'storm' | 'freezing';

export interface WeatherInfo{
    label: string;
    icon: string;
    theme: WeatherTheme;
}

const WEATHER_CODES: Record<number, WeatherInfo> = {
    0: { label: 'Clear sky', icon: '☀️', theme: 'clear' },
    1: { label: 'Mainly clear', icon: '🌤️', theme: 'clear' },
    2: { label: 'Partly cloudy', icon: '⛅', theme: 'cloudy' },
    3: { label: 'Overcast', icon: '☁️', theme: 'cloudy' },
    45: { label: 'Fog', icon: '🌫️', theme: 'fog' },
    48: { label: 'Depositing rime fog', icon: '🌁', theme: 'fog' },
    51: { label: 'Light drizzle', icon: '🌦️', theme: 'rain' },
    53: { label: 'Moderate drizzle', icon: '💧', theme: 'rain' },
    55: { label: 'Dense drizzle', icon: '💦', theme: 'rain' },
    56: { label: 'Light freezing drizzle', icon: '🧊', theme: 'freezing' },
    57: { label: 'Dense freezing drizzle', icon: '🥶', theme: 'freezing' },
    61: { label: 'Slight rain', icon: '🌧️', theme: 'rain' },
    63: { label: 'Moderate rain', icon: '☔', theme: 'rain' },
    65: { label: 'Heavy rain', icon: '🌊', theme: 'rain' },
    66: { label: 'Light freezing rain', icon: '🌨️', theme: 'freezing' },
    67: { label: 'Heavy freezing rain', icon: '❄️', theme: 'freezing' },
    71: { label: 'Slight snowfall', icon: '🌨️', theme: 'snow' },
    73: { label: 'Moderate snowfall', icon: '❄️', theme: 'snow' },
    75: { label: 'Heavy snowfall', icon: '☃️', theme: 'snow' },
    77: { label: 'Snow grains', icon: '⚪', theme: 'snow' },
    80: { label: 'Slight rain showers', icon: '🌦️', theme: 'rain' },
    81: { label: 'Moderate rain showers', icon: '🌧️', theme: 'rain' },
    82: { label: 'Violent rain showers', icon: '⛈️', theme: 'rain' },
    85: { label: 'Slight snow showers', icon: '🌨️', theme: 'snow' },
    86: { label: 'Heavy snow showers', icon: '⛄', theme: 'snow' },
    95: { label: 'Thunderstorm', icon: '🌩️', theme: 'storm' },
    96: { label: 'Thunderstorm with slight hail', icon: '⛈️', theme: 'storm' },
    99: { label: 'Thunderstorm with heavy hail', icon: '⚡', theme: 'storm' },
};

const FALLBACK: WeatherInfo = { label: 'Unknown', icon: '❓', theme: 'cloudy'};

export function describeWeather(code:number, isDay = true): WeatherInfo {
    const info = WEATHER_CODES[code] ?? FALLBACK;
    if(!isDay && (code === 0 || code === 1)) {
        return {...info, icon: '🌙' };
    }
    return info;
}
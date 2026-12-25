export interface CurrentWeather {
    city: string;
    country: string;
    temperature: number;
    description: string;
    humidity: number;
    windSpeed: number;
}

export const dummyCurrent: CurrentWeather = {
    city: 'Wrocław',
    country: 'Poland',
    temperature: 12,
    description: 'Partly cloudy',
    humidity:  71,
    windSpeed: 14,
}

interface DailyForecast {
    date: string;
    tempMax: number;
    tempMin: number;
    description: string;
}

export const dummyForecast: DailyForecast[] = [
    { date: '2026-12-22', tempMax: 13, tempMin: 6, description: 'Partly cloudy' },
    { date: '2026-12-23', tempMax: 9, tempMin: 3, description: 'Rain' },
    { date: '2026-12-24', tempMax: 4, tempMin: -1, description: 'Snow' },
    { date: '2026-12-25', tempMax: 2, tempMin: -4, description: 'Heavy snow' },
    { date: '2026-12-26', tempMax: 0, tempMin: -6, description: 'Clear sky' },
    { date: '2026-12-27', tempMax: 3, tempMin: -3, description: 'Partly cloudy' },
    { date: '2026-12-28', tempMax: 6, tempMin: 1, description: 'Overcast' },
];

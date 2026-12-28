export interface GeocodingResult {
    id:number;
    name: string;
    latitude: number;
    longitude: number;
    country: string;
    admin1?: string;
}

export interface GeocodeResponse {
    results?: GeocodingResult[];
}

export interface CurrentData{
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    weather_code: number;
    wind_speed_10m: number;
    is_day: 0 | 1;
}
export interface HourlyData{
    time: string[];
    temperature_2m: number[];
    precipitation_probability: number[];
    weather_code: number[];
}
export interface DailyData{
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: number[];
    sunrise: string[];
    sunset: string[];
}
export interface ForecastResponse{
    current: CurrentData;
    hourly: HourlyData;
    daily: DailyData;
    timezone: string;
}

export type WeatherState = | {status: 'loading'} | {status: 'error'; message: string; retryable?: boolean } | {status: 'success'; place: GeocodingResult; forecast: ForecastResponse};

export interface DailyForecast {
    date:string;
    weatherCode:number;
    tempMax: number;
    tempMin: number;
    rainChance: number;
    sunrise: string;
    sunset: string;
}

export interface CurrentWeather {
    city: string;
    region?: string;
    country: string;
    temperature: number;
    feelsLike: number;
    weatherCode: number;
    isDay: boolean;
    humidity: number;
    windSpeed: number;
}

export interface HourlyPoint {
    label:string;
    temperature: number;
    rainChance: number;
}
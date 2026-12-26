import type  { ForecastResponse, GeocodeResponse, GeocodingResult} from "../data/weather.ts";

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

async function fetchJson<T>(url:string, signal?: AbortSignal): Promise<T> {
    const response = await fetch(url, {signal});
    if(!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }
    return (await response.json()) as T;

}

export async function searchCity(
    name: string,
    signal?: AbortSignal,
): Promise<GeocodingResult | null> {
    const params = new URLSearchParams({ name, count: '1', language: 'en', format: 'json' });
    const data = await fetchJson<GeocodeResponse>(`${GEOCODING_URL}?${params}`, signal);
    return data.results?.[0] ?? null;
}
export async function getForecast(latitude: number,longitude: number,signal?: AbortSignal): Promise<ForecastResponse> {
    const params = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),
        current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,is_day',
        hourly: 'temperature_2m,precipitation_probability,weather_code',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset',
        timezone: 'auto',
        forecast_days: '7',
    })
    return fetchJson<ForecastResponse>(`${FORECAST_URL}?${params.toString()}`,signal);
}
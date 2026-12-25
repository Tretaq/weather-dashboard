import type { CurrentData, CurrentWeather, DailyData, DailyForecast, GeocodingResult} from "../data/weather.ts";

export function toDailyForecast(daily: DailyData): DailyForecast[]{
    return daily.time.map((date, i) => ({
        date,
        weatherCode: daily.weather_code[i],
        tempMax: daily.temperature_2m_max[i],
        tempMin: daily.temperature_2m_min[i],
        rainChance: daily.precipitation_probability_max[i],
        sunrise: daily.sunrise[i],
        sunset: daily.sunset[i],
    }));
}
export function toCurrentWeather(place: GeocodingResult, current: CurrentData): CurrentWeather {
    return {
        city: place.name,
        region: place.admin1,
        country: place.country,
        temperature: Math.round(current.temperature_2m),
        feelsLike: Math.round(current.temperature_2m),
        isDay: current.is_day === 1,
        humidity: current.relative_humidity_2m,
        windSpeed: Math.round(current.wind_speed_10m),
        weatherCode: current.weather_code,
    }
}
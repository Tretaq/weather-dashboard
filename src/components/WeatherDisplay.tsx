import type {ForecastResponse, GeocodingResult} from "../data/weather.ts";
import {toCurrentWeather, toDailyForecast, toHourlyPoints} from "../utils/transform.ts";
import WeatherCard from "./WeatherCard.tsx";
import Forecast from "./Forecast.tsx";
import HourlyCharts from "./HourlyCharts.tsx";


interface WeatherDisplayProps {
    place: GeocodingResult;
    forecast: ForecastResponse;
    unit: 'C' | 'F';
}

function WeatherDisplay({ place, forecast, unit}: WeatherDisplayProps) {
    const t = (c:number) => Math.round(unit === 'C' ? c : (c * 9) / 5 + 32)

    const days = toDailyForecast(forecast.daily).map((d) => ({
        ...d, tempMax: t(d.tempMax), tempMin: t(d.tempMin)
    }));
    const current = toCurrentWeather(place, forecast.current);
    const weather = { ...current, temperature: t(current.temperature), feelsLike: t(current.feelsLike)};
    const points = toHourlyPoints(forecast.hourly,forecast.current.time).map((p) => ({
        ...p, temperature: t(p.temperature),
    }));
    return (
        <>
            <WeatherCard weather={weather} today={days[0]} />
            <HourlyCharts points={points} />
            <Forecast days={days}/>
        </>
    )
}
export default WeatherDisplay;
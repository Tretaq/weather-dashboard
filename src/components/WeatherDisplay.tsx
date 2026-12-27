import type {ForecastResponse, GeocodingResult} from "../data/weather.ts";
import {toCurrentWeather, toDailyForecast, toHourlyPoints} from "../utils/transform.ts";
import WeatherCard from "./WeatherCard.tsx";
import Forecast from "./Forecast.tsx";
import HourlyCharts from "./HourlyCharts.tsx";


interface WeatherDisplayProps {
    place: GeocodingResult;
    forecast: ForecastResponse;
}

function WeatherDisplay({ place, forecast}: WeatherDisplayProps) {
    const days = toDailyForecast(forecast.daily);
    const current = toCurrentWeather(place, forecast.current);
    const points = toHourlyPoints(forecast.hourly,forecast.current.time);
    return (
        <>
            <WeatherCard weather={current} today={days[0]} />
            <HourlyCharts points={points} />
            <Forecast days={days}/>
        </>
    )
}
export default WeatherDisplay;
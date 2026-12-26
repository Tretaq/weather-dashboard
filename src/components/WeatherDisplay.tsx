import type {ForecastResponse, GeocodingResult} from "../data/weather.ts";
import {toCurrentWeather, toDailyForecast} from "../utils/transform.ts";
import WeatherCard from "./WeatherCard.tsx";
import Forecast from "./Forecast.tsx";


interface WeatherDisplayProps {
    place: GeocodingResult;
    forecast: ForecastResponse;
}

function WeatherDisplay({ place, forecast}: WeatherDisplayProps) {
    const days = toDailyForecast(forecast.daily);
    const current = toCurrentWeather(place, forecast.current);
    return (
        <>
            <WeatherCard weather={current} today={days[0]} />
            <Forecast days={days}/>
        </>
    )
}
export default WeatherDisplay;
import type { CurrentWeather, DailyForecast } from '../data/weather';import type {DailyForecast} from "../data/weather.ts";
import {describeWeather} from "../utils/weatherCodes.ts";
import DetailItem from "./DetailItem.tsx";
import {formatTime} from "../utils/format.ts";

interface WeatherCardProps {
    weather: CurrentWeather;
    today: DailyForecast;
}

function WeatherCard({ weather, today }: WeatherCardProps) {
    const info = describeWeather(weather.weatherCode, weather.isDay);
    const location = [weather.city, weather.region, weather.country].filter(Boolean).join(', ');

    return (
        <section className="weather-card">
            <h2>
                {location}
            </h2>
            <div className="current">
                <span className="icon">{info.icon}</span>
                <p>{weather.temperature}°C</p>
                <p>{info.label}</p>
                <p>High: {today.tempMax}° - Low: {today.tempMin}°</p>
            </div>
            <div className="details-grid">
                <DetailItem label={"Feels like"} value={`${weather.feelsLike}°C`}/>
                <DetailItem label={"Humidity"} value={`${weather.humidity}%`}/>
                <DetailItem label={"Wind"} value={`${weather.windSpeed} km/h`}/>
                <DetailItem label={"Sunrise"} value={`${formatTime(today.sunrise)}°C`}/>
                <DetailItem label={"Sunset"} value={`${formatTime(today.sunset)}°C`}/>
            </div>
        </section>
    );
}

export default WeatherCard;

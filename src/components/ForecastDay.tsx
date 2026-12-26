import type {DailyForecast} from "../data/weather.ts";
import {describeWeather} from "../utils/weatherCodes.ts";
import {formatDay} from "../utils/format.ts";

interface ForecastDayProps {
    day: DailyForecast;
    index:number;
}

function ForecastDay({day, index}: ForecastDayProps) {
    const info = describeWeather(day.weatherCode);
    return (
        <li className="forecast-day">
            <span>{formatDay(day.date, index)}</span>
            <span>
                <span aria-hidden="true">{info.icon}</span> {info.label}
            </span>
            {day.rainChance > 0 && (
                <span>💧 {day.rainChance}%</span>
            )}
            <span>
                {day.tempMax}° / {day.tempMin}°
            </span>
        </li>
    )
}

export default ForecastDay;
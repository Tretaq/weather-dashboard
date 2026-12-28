import type { DailyForecast } from "../data/weather.ts";
import ForecastDay from "./ForecastDay.tsx";


interface ForecastProps {
    days: DailyForecast[];
}
function Forecast({days}: ForecastProps) {
    return (
        <section>
            <h2>7-day forecast</h2>
            <ul className="forecast-list">
                {days.map( (day, index) => (
                        <ForecastDay key={day.date} day={day} index={index}></ForecastDay>
                    ))}
            </ul>

        </section>
    )
}
export default Forecast;
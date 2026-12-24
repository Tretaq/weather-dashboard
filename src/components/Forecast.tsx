import type { dummyForecast} from "../data/dummyWeather.ts";

type ForecastDay = (typeof dummyForecast)[number];

interface ForecastProps {
    days: ForecastDay[];
}
function Forecast({days}: ForecastProps) {
    return (
        <section>
            <h2>7-day forecast</h2>
            <ul>
                {days.map( (day) => (
                    <li key={day.date}>
                        <span>{day.date}</span> - <span>{day.description}</span>:{' '}
                        <strong>
                            {day.tempMax}° / {day.tempMin}°
                        </strong>
                    </li>
                    ))}
            </ul>
        </section>
    )
}
export default Forecast;
import type { CurrentWeather } from '../data/dummyWeather';

interface WeatherCardProps {
    weather: CurrentWeather;
}

function WeatherCard({ weather }: WeatherCardProps) {
    return (
        <section>
            <h2>
                {weather.city}, {weather.country}
            </h2>
            <p>{weather.temperature}°C</p>
            <p>{weather.description}</p>
            <p>Humidity: {weather.humidity}%</p>
            <p>Wind Speed: {weather.windSpeed} km/h</p>
        </section>
    );
}

export default WeatherCard;

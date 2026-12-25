import './App.css'

import {type CurrentWather, dummyCurrent, dummyForecast} from "./data/dummyWeather.ts";
import Header from "./components/Header.tsx";
import WeatherCard from "./components/WeatherCard.tsx";
import SearchBar from "./components/SearchBar.tsx";
import Forecast from "./components/Forecast.tsx";
import {useEffect, useState} from "react";
import type {WeatherState} from "./data/weather.ts";
import {getForecast, searchCity} from "./api/openMeteo.ts";
function App() {
    const [city, setCity] = useState("Wroclaw");
    const [recent, setRecent] = useState<string[]>([]);
    const [state, setState] = useState<WeatherState>({status: 'loading'})

    useEffect(() => {
        const controller = new AbortController();

        async function load(){
            setState({status: 'loading'})
            try{
                const place = await searchCity(city, controller.signal);
                if(place == null){
                    setState({status: 'error', message: `city not found: ${city}`})
                    return;
                }
                const forecast = await getForecast(place.latitude, place.longitude,controller.signal);
                setState({status: 'success', place, forecast});
            } catch (err){
                if((err as Error).name !== "AbortError"){
                    setState({status: 'error', message: `Failed to fetch weather data.`})
                }
            }
        }

        load();

        return () => {
            controller.abort();
        }
    }, [city]);



    function handleSearch(newCity: string) {
        setCity(newCity);
        setRecent((prev) => [...prev, newCity]);
        console.log(newCity);
    }

    if(city === '') setCity("Wroclaw");

    let weather: CurrentWather = {...dummyCurrent, city: city};
    if(state.status === 'success'){
        const { current } = state.forecast;
        weather = {
            city: state.place.name,
            country: state.place.country,
            temperature: Math.round(current.temperature_2m),
            description: `Weather code ${current.weather_code}`,
            humidity: current.relative_humidity_2m,
            windSpeed: Math.round(current.wind_speed_10m),
        }
    }
  return (
      <>
        <Header title={"Weather Dashboard"}/>
          <SearchBar onSearch={handleSearch}/>
        <WeatherCard weather={weather} />
          <Forecast days={dummyForecast}/>
      </>
  )
}

export default App
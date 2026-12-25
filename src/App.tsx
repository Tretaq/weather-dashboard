import './App.css'

import {type CurrentWeather, dummyCurrent, dummyForecast} from "./data/dummyWeather.ts";
import Header from "./components/Header.tsx";
import WeatherCard from "./components/WeatherCard.tsx";
import SearchBar from "./components/SearchBar.tsx";
import Forecast from "./components/Forecast.tsx";
import {useEffect, useState} from "react";
import type {WeatherState} from "./data/weather.ts";
import {getForecast, searchCity} from "./api/openMeteo.ts";
import Loading from "./components/Loading.tsx";
import ErrorMessage from "./components/ErrorMessage.tsx";
function App() {
    const [city, setCity] = useState("Wroclaw");
    const [recent,setRecent] = useState<string[]>([]);
    const [state, setState] = useState<WeatherState>({status: 'loading'})
    const [reloadCount, setReloadCount] = useState(0);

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
                setRecent((prev) => [place.name,...prev.filter((item) => item.toLowerCase() != place.name.toLowerCase()),].slice(0,5));
            } catch (err){
                if(err instanceof DOMException && err.name === "AbortError"){
                    return;
                }
                setState({status: 'error', message: `failed to fetch weather data`})
            }
        }

        load();

        return () => {
            controller.abort();
        }
    }, [city, reloadCount]);



    function handleSearch(newCity: string) {
        if(newCity.toLowerCase() === city.toLowerCase()){
            setReloadCount((prev) => prev + 1);
        } else {
            setCity(newCity);
        }
    }
    function handleRetry(){
        setReloadCount((prev) => prev + 1);
    }

  return (
      <>
        <Header title={"Weather Dashboard"}/>
          <SearchBar onSearch={handleSearch}/>
          {recent.length > 0 && (
            <div className="recent">
                {recent.map((item) => (
                    <button key={item} type="button" onClick={() => handleSearch(item)}>
                        {item}
                    </button>
                ))}
            </div>
          )}
          {state.status === 'loading' && <Loading/>}
          {state.status === 'error' && (<ErrorMessage message={state.message} onRetry={handleRetry}/>)}
          {state.status === 'success' && <><WeatherCard weather={{
              city: state.place.name,
              country: state.place.country,
              temperature: Math.round(state.forecast.current.temperature_2m),
              description: `Weather code ${state.forecast.current.weather_code}`,
              humidity: state.forecast.current.relative_humidity_2m,
              windSpeed: Math.round(state.forecast.current.wind_speed_10m),
          }}/>
              <Forecast days={dummyForecast}/></> }

      </>
  )
}

export default App
import './App.css'

import Header from "./components/Header.tsx";
import SearchBar from "./components/SearchBar.tsx";
import {useEffect, useState} from "react";
import type {WeatherState} from "./data/weather.ts";
import {getForecast, searchCity} from "./api/openMeteo.ts";
import Loading from "./components/Loading.tsx";
import ErrorMessage from "./components/ErrorMessage.tsx";
import WeatherDisplay from "./components/WeatherDisplay.tsx";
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
          {state.status === 'success' && (<WeatherDisplay place={state.place} forecast={state.forecast}/>)}

      </>
  )
}

export default App
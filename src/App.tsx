import './App.css'

import Header from "./components/Header.tsx";
import SearchBar from "./components/SearchBar.tsx";
import {useCallback, useState} from "react";
import Loading from "./components/Loading.tsx";
import ErrorMessage from "./components/ErrorMessage.tsx";
import WeatherDisplay from "./components/WeatherDisplay.tsx";
import {useWeather} from "./hooks/useWeather.ts";
import type {GeocodingResult} from "./data/weather.ts";
import {describeWeather} from "./utils/weatherCodes.ts";

function App() {
    const [city, setCity] = useState("Wroclaw");
    const [recent,setRecent] = useState<string[]>([]);
    const [unit,setUnit] = useState<'C'|'F'>('C');
    const handleLoaded = useCallback((place: GeocodingResult) => {
        setRecent((prev) => [place.name, ...prev.filter((item) => item.toLowerCase() != place.name.toLowerCase())].slice(0,5));

    }, []);
    const {state, reload} = useWeather(city, handleLoaded);
    function handleSearch(newCity: string) {
        if(newCity.toLowerCase() === city.toLowerCase()){
            reload()
        } else {
            setCity(newCity);
        }
    }
    let theme = 'default';
if(state.status === 'success'){
    const { weather_code, is_day } = state.forecast.current;
    theme = is_day === 0? 'night' : describeWeather(weather_code).theme;
}


  return (
      <div className={`app theme-${theme}`}>
            <div className="app-inner">
                <Header title="Weather Dashboard"/>
                <SearchBar onSearch={handleSearch} />
                {recent.length > 0 && (
                    <div className="chips">
                        {recent.map((item) => (
                            <button key={item} type="button" onClick={() => handleSearch(item)}>
                                {item}
                            </button>
                        ))}
                    </div>
                )}
                <div className="toolbar">
                    {(['C','F'] as const).map((u) => (
                      <button key={u} type="button" aria-pressed={unit === u} onClick={() => setUnit(u)}>
                          °{u}
                      </button>
                    ))}
                </div>
                {state.status === 'loading' && <Loading />}
                { state.status === 'error' && (
                    <ErrorMessage message={state.message} onRetry={state.retryable ? reload : undefined} />
                )}
                {state.status === 'success' && (
                    <WeatherDisplay place={state.place} forecast={state.forecast} unit={unit}/>
                )}
                <footer>
                    Weather data by <a href="https://open-meteo.com/">Open-Meteo.com</a>
                </footer>
            </div>
      </div>

  )
}

export default App
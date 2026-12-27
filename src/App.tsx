import './App.css'

import Header from "./components/Header.tsx";
import SearchBar from "./components/SearchBar.tsx";
import {useCallback, useState} from "react";
import Loading from "./components/Loading.tsx";
import ErrorMessage from "./components/ErrorMessage.tsx";
import WeatherDisplay from "./components/WeatherDisplay.tsx";
import {useWeather} from "./hooks/useWeather.ts";
import type {GeocodingResult} from "./data/weather.ts";
function App() {
    const [city, setCity] = useState("Wroclaw");
    const [recent,setRecent] = useState<string[]>([]);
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
    function handleRetry(){
        reload()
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
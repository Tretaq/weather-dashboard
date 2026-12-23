import './App.css'

import {dummyCurrent, dummyForecast} from "./data/dummyWeather.ts";
import Header from "./components/Header.tsx";
import WeatherCard from "./components/WeatherCard.tsx";
import SearchBar from "./components/SearchBar.tsx";
import Forecast from "./components/Forecast.tsx";
import {useState} from "react";
function App() {
    const [city, setCity] = useState("Wroclaw");
    const [recent, setRecent] = useState<string[]>([]);

    function handleSearch(newCity: string) {
        setCity(newCity);
        setRecent((prev) => [...prev, newCity]);
        console.log(newCity);
    }

    if(city === '') setCity("Wroclaw");
    const weather = {...dummyCurrent, city};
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
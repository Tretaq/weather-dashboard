import './App.css'

import {dummyCurrent, dummyForecast} from "./data/dummyWeather.ts";
import Header from "./components/Header.tsx";
import WeatherCard from "./components/WeatherCard.tsx";
import SearchBar from "./components/SearchBar.tsx";
import Forecast from "./components/Forecast.tsx";
function App() {


  return (
      <>
        <Header title={"Weather Dashboard"}/>
          <SearchBar/>
        <WeatherCard weather={dummyCurrent} />
          <Forecast days={dummyForecast}/>
      </>
  )
}

export default App
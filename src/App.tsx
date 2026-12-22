import './App.css'

import {dummyCurrent} from "./data/dummyWeather.ts";
import Header from "./components/Header.tsx";
import WeatherCard from "./components/WeatherCard.tsx";
function App() {


  return (
      <>
        <Header title={"Weather Dashboard"}/>
        <WeatherCard weather={dummyCurrent} />
      </>
  )
}

export default App
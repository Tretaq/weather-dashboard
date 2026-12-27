import { useEffect, useState } from "react";
import type {WeatherState} from "../data/weather.ts";
import {getForecast, searchCity} from "../api/openMeteo.ts";

interface useWeatherResult {
    state: WeatherState;
    reload: () => void;
}

export function  useWeather(city: string): useWeatherResult {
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
            } catch (err){
                if(err instanceof DOMException && err.name === "AbortError"){
                    return;
                }
                console.error(err);
                setState({status: 'error', message: `failed to fetch weather data`})
            }
        }

        load();
        
        return () => {
            controller.abort();
        }
    }, [city, reloadCount]);

    function reload() {
        setReloadCount((prev) => prev + 1);
    }
    return { state, reload };
}
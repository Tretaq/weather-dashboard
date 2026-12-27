import type {HourlyPoint} from "../data/weather.ts";
import ChartCard from "./ChartCard.tsx";
import TemperatureChart from "./TemperatureChart.tsx";
import {RainChart} from "./RainChart.tsx";

interface HourlyChartsProps {
    points: HourlyPoint[];
}

function HourlyCharts({points}: HourlyChartsProps) {
    return (
        <>
            <ChartCard title= "Temperature, next 24 hours">
                    <TemperatureChart points={points}/>
            </ChartCard>
            <ChartCard title= "Chance of rain">
                <RainChart points={points}/>
            </ChartCard>
        </>
    )
}

export default HourlyCharts;
import type {HourlyPoint} from "../data/weather.ts";
import {Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis} from "recharts";


interface TemperatureChartProps {
    points: HourlyPoint[];
}

function TemperatureChart({ points }: TemperatureChartProps) {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={points} >
                <XAxis dataKey="hour" />
                <YAxis unit="°" />
                <Tooltip />
                <Line dataKey="temperature"  stroke="var(--accent)"/>
            </LineChart>
        </ResponsiveContainer>
    )
}

export default TemperatureChart;
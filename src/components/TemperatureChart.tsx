import type {HourlyPoint} from "../data/weather.ts";
import {CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis} from "recharts";


interface TemperatureChartProps {
    points: HourlyPoint[];
}

function TemperatureChart({ points }: TemperatureChartProps) {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={points} margin={{top: 10, right: 10, left: -20, bottom: 0}}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3}/>
            <XAxis  dataKey="label" interval={2} tickLine={false} axisLine={false} />
                <YAxis unit="°" tickLine={false} axisLine={false}/>
                <Tooltip
                    contentStyle={{backgroundColor: 'var(--card)', border: 'none', borderRadius: 8, color: 'var(--text)'}}
                    itemStyle={{color: 'var(--text)'}}
                    labelStyle={{color: 'var(--muted)'}}
                />
                <Line dataKey="temperature"  stroke="var(--accent)" type="monotone" strokeWidth={2} dot={false} unit="°"/>
            </LineChart>
        </ResponsiveContainer>
    )
}

export default TemperatureChart;
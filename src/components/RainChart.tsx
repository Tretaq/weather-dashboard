import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import type {HourlyPoint} from "../data/weather.ts";

interface RainChartProps {
    points: HourlyPoint[];
}

export function RainChart({ points }: RainChartProps) {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={points} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3}/>
                <XAxis dataKey="label" tickLine={false} axisLine={false} />
                <YAxis unit="%" domain={[0, 100]} tickLine={false} axisLine={false} />
                <Tooltip
                    cursor={{ fill: "rgba(255,255,255,0.05)" }}
                    contentStyle={{background: 'var(--card)', border: 'none', borderRadius: 8, color: 'var(--text)'}}
                    itemStyle={{color: 'var(--text)'}}
                    labelStyle={{color: 'var(--muted)'}}
                />
                <Bar
                    dataKey="rainChance"
                    fill="var(--accent)"
                    unit="%"
                    radius={[4, 4, 0, 0]}
                />
            </BarChart>
        </ResponsiveContainer>
    );
}

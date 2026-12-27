import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

interface RainDataPoint {
    time: string;
    rain: number;
}

interface RainChartProps {
    data: RainDataPoint[];
}

export function RainChart({ data }: RainChartProps) {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="time" tickLine={false} axisLine={false} />
                <YAxis unit="%" domain={[0, 100]} tickLine={false} axisLine={false} />
                <Tooltip
                    formatter={(value) => [`${value}%`, "Rain Chance"]}
                    cursor={{ fill: "rgba(255,255,255,0.05)" }}
                />
                <Bar
                    dataKey="rain"
                    fill="var(--accent)"
                    unit="%"
                    radius={[4, 4, 0, 0]}
                />
            </BarChart>
        </ResponsiveContainer>
    );
}

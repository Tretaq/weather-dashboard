import type { ReactNode } from 'react';

interface ChartCardProps {
    title: string;
    children: ReactNode;
}

function ChartCard({title, children}: ChartCardProps) {
    return (
    <section className="chart-card">
        <h3>{title}</h3>
        <div className="chart-box">{children}</div>
    </section>
    )
}

export default ChartCard;


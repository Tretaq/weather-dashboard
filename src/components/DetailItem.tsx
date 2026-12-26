interface DetailItemProps {
    label: string;
    value: string;
}

function DetailItem({label,value}: DetailItemProps) {
    return (
        <div className="detail">
            <span>{label}</span>
            <strong>{value}</strong>
        </div>
    )
}

export default DetailItem;
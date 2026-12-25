export function formatDay(date:string,index:number):string{
    if(index === 0  ) return 'Today';
    return new Date(date).toLocaleDateString("en-GB",{
        weekday: "short",
        day: "numeric",
        month: "short",
        timeZone: "UTC",
    });
}

export function formatTime(iso: string):string{
    return iso.slice(11,16);
}
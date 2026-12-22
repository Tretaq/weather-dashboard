export interface CurrentWather {
    city: string;
    country: string;
    temperature: number;
    description: string;
    humidity: number;
    windSpeed: number;
}

export const dummyCurrent: CurrentWather = {
    city: 'Wrocław',
    country: 'Poland',
    temperature: 12,
    description: 'Partly cloudy',
    humidity:  71,
    windSpeed: 14,
}
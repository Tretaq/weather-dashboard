import { useState, type ChangeEvent, type FormEvent } from "react";

interface SearchBarProps {
    onSearch: (city: string) => void;
}

function SearchBar({ onSearch }: SearchBarProps) {
    const [query, setQuery] = useState("");
    function handleChange(event: ChangeEvent<HTMLInputElement>) {
       setQuery(event.target.value);
    }
    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const city = query.trim();
        if(!city) return;
        onSearch(query);
        setQuery("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="city" className="sr-only">City</label>
            <input id={"city"} value={query} onChange={handleChange} placeholder="Search by city" />
            <button type={"submit"} >Search</button>
        </form>
    )
}
export default SearchBar;
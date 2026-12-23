import { useState , ChangeEvent } from "react";

interface SearchBarProps {
    onSearch: (city: string) => void;
}

function SearchBar({ onSearch }: SearchBarProps) {
    const [query, setQuery] = useState("");



}

function SearchBar(){
    return (
        <form>
            <label htmlFor="city">City</label>
            <input id={"city"} type="text" placeholder="Search for a city..." />
            <button type={"submit"}>Search</button>
        </form>
    )
}
export default SearchBar;
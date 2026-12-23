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
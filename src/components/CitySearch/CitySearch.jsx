import Icon from "../Icon/Icon"
import styles from "./CitySearch.module.css"

function CitySearch({
  searchQuery,
  onSearchQueryChange,
  searchResults,
  isSearchResultsOpen,
  onCitySelect,
  isLoading,
  error,
}) {
  return (
    <section className={styles["city-search"]}>
      <label className={styles["city-search__label"]} htmlFor="city-search">
        Search for a city
      </label>

      <Icon name="search" size="22px" className={styles["city-search__icon"]} />
      <input
        className={styles["city-search__input"]}
        id="city-search"
        name="city-search"
        type="search"
        value={searchQuery}
        onChange={(event) => onSearchQueryChange(event.target.value)}
        placeholder="Search for a city..."
      />

      {isSearchResultsOpen &&
        searchQuery.trim().length >= 2 &&
        (isLoading ? (
          <p role="status">Searching cities...</p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : searchResults.length > 0 ? (
          <ul>
            {searchResults.map((city) => (
              <li key={city.id}>
                <button type="button" onClick={() => onCitySelect(city)}>
                  {city.city}, {city.region}, {city.country}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p role="status">No cities found.</p>
        ))}
    </section>
  )
}

export default CitySearch

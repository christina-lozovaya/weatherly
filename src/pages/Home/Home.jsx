import { useState } from "react"
import CurrentWeather from "../../components/CurrentWeather/CurrentWeather"
import DailyForecast from "../../components/DailyForecast/DailyForecast"
import HourlyForecast from "../../components/HourlyForecast/HourlyForecast"
import { mockHourlyForecast } from "../../data/mockWeather"
import CitySearch from "../../components/CitySearch/CitySearch"
import { useCitySearch } from "../../hooks/useCitySearch"
import { useWeather } from "../../hooks/useWeather"

const DEFAULT_LOCATION = {
  id: "new-york",
  city: "New York",
  region: "New York",
  country: "USA",
  latitude: 40.7128,
  longitude: -74.006,
  timezone: "America/New_York",
}

function Home({ temperatureUnit, windSpeedUnit }) {
  const [searchQuery, setSearchQuery] = useState("")

  const { searchResults, isLoading, error } = useCitySearch(searchQuery)

  const [isSearchResultsOpen, setIsSearchResultsOpen] = useState(false)

  const [selectedCity, setSelectedCity] = useState(DEFAULT_LOCATION)
  const { weather, dailyForecast, weatherIsLoading, weatherError } =
    useWeather(selectedCity)

  function handleSearchQueryChange(query) {
    setSearchQuery(query)
    setIsSearchResultsOpen(true)
  }

  function handleCitySelect(city) {
    setSearchQuery(city.city)
    setIsSearchResultsOpen(false)
    setSelectedCity(city)
  }

  return (
    <>
      <CitySearch
        searchQuery={searchQuery}
        onSearchQueryChange={handleSearchQueryChange}
        searchResults={searchResults}
        isSearchResultsOpen={isSearchResultsOpen}
        onCitySelect={handleCitySelect}
        isLoading={isLoading}
        error={error}
      />

      {weatherIsLoading && <p role="status">Loading weather...</p>}
      {weatherError && <p role="alert">{weatherError}</p>}

      {weather && (
        <CurrentWeather
          weather={weather}
          temperatureUnit={temperatureUnit}
          windSpeedUnit={windSpeedUnit}
        />
      )}

      <HourlyForecast
        forecast={mockHourlyForecast}
        temperatureUnit={temperatureUnit}
      />
      {dailyForecast && (
        <DailyForecast
          forecast={dailyForecast}
          temperatureUnit={temperatureUnit}
        />
      )}
    </>
  )
}

export default Home

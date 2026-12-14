import { useEffect, useState } from "react"
import { fetchWeather } from "../services/weather"
import { mapCurrentWeather, mapDailyForecast } from "../utils/weatherMapper"

export function useWeather(location) {
  const [data, setData] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!location) {
      return
    }

    const controller = new AbortController()

    async function loadWeather() {
      setIsLoading(true)
      setError(null)

      try {
        const rawData = await fetchWeather(
          location.latitude,
          location.longitude,
          controller.signal
        )

        setData({
          weatherData: mapCurrentWeather(rawData, location),
          dailyForecast: mapDailyForecast(rawData),
        })
      } catch (err) {
        if (err.name !== "AbortError") {
          setData(null)
          setError("Unable to load the weather.")
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadWeather()

    return () => controller.abort() // cleanup
  }, [location])

  return {
    weather: data?.weatherData ?? null,
    dailyForecast: data?.dailyForecast ?? null,
    isLoading: isLoading,
    error: error,
  }
}

const weatherApiUrl = "https://api.open-meteo.com/v1/forecast"

export async function fetchWeather(latitude, longitude, signal) {
  const weatherParams = new URLSearchParams({
    latitude: latitude,
    longitude: longitude,
    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m",
    hourly:
      "temperature_2m,precipitation_probability,weather_code,wind_speed_10m",
    daily:
      "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset",
    forecast_days: "7",
    timezone: "auto",
  })

  const response = await fetch(`${weatherApiUrl}?${weatherParams}`, { signal })

  if (!response.ok) {
    throw new Error("Unable to get the weather")
  }

  const data = await response.json()

  return data
}

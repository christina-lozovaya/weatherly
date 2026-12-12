import {
  getWeatherCondition,
  getWindDirection,
  formatDayLabel,
} from "./weather"

export function mapCurrentWeather(data, location) {
  const { current } = data

  return {
    city: location.city,
    country: location.country,
    temperature: Math.round(current.temperature_2m),
    condition: getWeatherCondition(current.weather_code),
    feelsLike: Math.round(current.apparent_temperature),
    humidity: current.relative_humidity_2m,
    windSpeed: Math.round(current.wind_speed_10m),
    windDirection: getWindDirection(current.wind_direction_10m),
    precipitation: current.precipitation,
    weatherCode: current.weather_code,
    isDay: current.is_day,
  }
}

export function mapDailyForecast(data) {
  const { daily } = data

  return daily.time.map((day, index) => {
    const weatherCode = daily.weather_code[index]

    return {
      id: day,
      day: formatDayLabel(day),
      high: Math.round(daily.temperature_2m_max[index]),
      low: Math.round(daily.temperature_2m_min[index]),
      precipitation: daily.precipitation_probability_max[index],
      condition: getWeatherCondition(weatherCode),
      weatherCode: weatherCode,
    }
  })
}

const conditionIcons = Object.freeze({
  "Partly Cloudy": "🌤️",
  Sunny: "☀️",
  Cloudy: "☁️",
  Rain: "🌧️",
  Clear: "🌙",
})

const weatherCodes = Object.freeze({
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  56: "Light freezing drizzle",
  57: "Dense freezing drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  66: "Light freezing rain",
  67: "Heavy freezing rain",
  71: "Slight snowfall",
  73: "Moderate snowfall",
  75: "Heavy snowfall",
  77: "Snow grains",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  85: "Slight snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with slight hail",
  97: "Heavy thunderstorm",
  99: "Thunderstorm with heavy hail",
})

const weatherGroups = Object.freeze({
  0: "clear",
  1: "partlyCloudy",
  2: "partlyCloudy",
  3: "cloudy",
  45: "fog",
  48: "fog",
  51: "drizzle",
  53: "drizzle",
  55: "drizzle",
  56: "drizzle",
  57: "drizzle",
  61: "rain",
  63: "rain",
  65: "rain",
  66: "rain",
  67: "rain",
  71: "snow",
  73: "snow",
  75: "snow",
  77: "snow",
  80: "rain",
  81: "rain",
  82: "rain",
  85: "snow",
  86: "snow",
  95: "thunderstorm",
  96: "thunderstorm",
  97: "thunderstorm",
  99: "thunderstorm",
})

const groupIcons = Object.freeze({
  clear: { day: "☀️", night: "🌙" },
  partlyCloudy: { day: "⛅", night: "☁️🌙" },
  cloudy: { day: "☁️", night: "☁️" },
  fog: { day: "🌫️", night: "🌫️" },
  drizzle: { day: "☔", night: "☔" },
  rain: { day: "🌧️", night: "🌧️" },
  snow: { day: "❄️", night: "❄️" },
  thunderstorm: { day: "🌩️", night: "🌩️" },
})

const direction = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"]

export function getWeatherIcon(condition) {
  return conditionIcons[condition] ?? "🌡️"
}

export function getWeatherCondition(weatherCode) {
  return weatherCodes[weatherCode] ?? "Unknown"
}

export function getWeatherIconByCode(weatherCode, isDay = 1) {
  const group = weatherGroups[weatherCode]
  const icons = groupIcons[group]
  const icon = isDay === 1 ? icons?.day : icons?.night

  return icon ?? "🌡️"
}

export function getWindDirection(degrees) {
  const step = 45 // 1 step = 45 degrees
  const compassSector = Math.round(degrees / step) % 8

  return direction[compassSector]
}

export function formatDayLabel(day) {
  return new Date(`${day}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  })
}

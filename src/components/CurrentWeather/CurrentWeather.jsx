import {
  convertTemperature,
  getTemperatureUnitSymbol,
} from "../../utils/temperature"
import { getWeatherIconByCode } from "../../utils/weather"
import { convertWindSpeed, getWindSpeedUnitSymbol } from "../../utils/windSpeed"
import Card from "../Card/Card"
import Icon from "../Icon/Icon"
import styles from "./CurrentWeather.module.css"

function CurrentWeather({ weather, temperatureUnit, windSpeedUnit }) {
  const temperature = convertTemperature(weather.temperature, temperatureUnit)
  const feelsLike = convertTemperature(weather.feelsLike, temperatureUnit)
  const temperatureUnitSymbol = getTemperatureUnitSymbol(temperatureUnit)
  const windSpeed = convertWindSpeed(weather.windSpeed, windSpeedUnit)
  const windSpeedSymbol = getWindSpeedUnitSymbol(windSpeedUnit)

  return (
    <section className={styles["current-weather"]}>
      <h1 className={styles["current-weather__location"]}>
        <Icon
          name="pin"
          size="34px"
          className={styles["current-weather__location-icon"]}
        />
        {weather.city}, {weather.country}
      </h1>

      <Card as="div" className={styles["current-weather__card"]}>
        <span className={styles["current-weather__icon"]} aria-hidden="true">
          {getWeatherIconByCode(weather.weatherCode, weather.isDay)}
        </span>

        <p className={styles["current-weather__temperature"]}>
          {temperature}
          {temperatureUnitSymbol}
        </p>

        <p className={styles["current-weather__summary"]}>
          {weather.condition}
        </p>

        <p className={styles["current-weather__feels-like"]}>
          Feels like {feelsLike}
          {temperatureUnitSymbol}
        </p>
        <dl className={styles["current-weather__details"]}>
          <div className={styles["current-weather__detail"]}>
            <dt className={styles["current-weather__detail-label"]}>
              <Icon
                name="droplet"
                size="22px"
                className={styles["current-weather__detail-icon"]}
              />
              Humidity
            </dt>
            <dd className={styles["current-weather__detail-value"]}>
              {weather.humidity}%
            </dd>
          </div>

          <div className={styles["current-weather__detail"]}>
            <dt className={styles["current-weather__detail-label"]}>
              <Icon
                name="wind"
                size="22px"
                className={styles["current-weather__detail-icon"]}
              />
              Wind
            </dt>
            <dd className={styles["current-weather__detail-value"]}>
              {windSpeed} {windSpeedSymbol} · {weather.windDirection}
            </dd>
          </div>

          <div className={styles["current-weather__detail"]}>
            <dt className={styles["current-weather__detail-label"]}>
              <Icon
                name="umbrella"
                size="22px"
                className={styles["current-weather__detail-icon"]}
              />
              Precipitation
            </dt>
            <dd className={styles["current-weather__detail-value"]}>
              {weather.precipitation} mm
            </dd>
          </div>
        </dl>
      </Card>
    </section>
  )
}

export default CurrentWeather

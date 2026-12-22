import {
  convertTemperature,
  getTemperatureUnitSymbol,
} from "../../utils/temperature"
import { getWeatherIconByCode } from "../../utils/weather"
import Card from "../Card/Card"
import Icon from "../Icon/Icon"
import styles from "./DailyForecast.module.css"

function DailyForecast({ forecast, temperatureUnit }) {
  const temperatureUnitSymbol = getTemperatureUnitSymbol(temperatureUnit)

  return (
    <Card as="section" className={styles["daily-forecast"]}>
      <h2 className={styles["daily-forecast__title"]}>
        <Icon name="calendar" size="24px" />
        7-Day Forecast
      </h2>

      <ul className={styles["daily-forecast__list"]}>
        {forecast.map((dailyWeather) => (
          <li key={dailyWeather.id} className={styles["daily-forecast__item"]}>
            <time
              dateTime={dailyWeather.id}
              className={styles["daily-forecast__day"]}
            >
              {dailyWeather.day}
            </time>
            <span
              className={styles["daily-forecast__icon"]}
              role="img"
              aria-label={dailyWeather.condition}
            >
              {getWeatherIconByCode(dailyWeather.weatherCode)}
            </span>
            <p className={styles["daily-forecast__temperature"]}>
              {convertTemperature(dailyWeather.high, temperatureUnit)} /{" "}
              {convertTemperature(dailyWeather.low, temperatureUnit)}
              {temperatureUnitSymbol}
            </p>
            <p className={styles["daily-forecast__precipitation"]}>
              <Icon
                name="droplet"
                size="16px"
                className={styles["daily-forecast__precipitation-icon"]}
              />
              {dailyWeather.precipitation}%
            </p>
          </li>
        ))}
      </ul>
    </Card>
  )
}

export default DailyForecast

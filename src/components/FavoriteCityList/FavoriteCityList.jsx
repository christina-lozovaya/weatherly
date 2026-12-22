import { getWeatherIcon } from "../../utils/weather"
import Button from "../Button/Button"
import Card from "../Card/Card"
import Icon from "../Icon/Icon"
import styles from "./FavoriteCityList.module.css"

function FavoriteCityList({ cities, onRemove }) {
  return (
    <ul className={styles["favorite-city-list"]}>
      {cities.map((city) => (
        <Card
          as="li"
          key={city.id}
          className={styles["favorite-city-list__item"]}
          radius="md"
        >
          <span
            role="img"
            aria-label={city.condition}
            className={styles["favorite-city-list__icon"]}
          >
            {getWeatherIcon(city.condition)}
          </span>

          <div className={styles["favorite-city-list__info"]}>
            <p className={styles["favorite-city-list__city"]}>{city.city}</p>
            <p className={styles["favorite-city-list__country"]}>
              {city.country}
            </p>
          </div>

          <p className={styles["favorite-city-list__temperature"]}>
            {city.temperature}°C
          </p>

          <Button
            variant="danger"
            aria-label={`Remove ${city.city} from favorites`}
            onClick={() => onRemove(city.id)}
          >
            <Icon name="trash" size="24px" />
          </Button>
        </Card>
      ))}
    </ul>
  )
}

export default FavoriteCityList

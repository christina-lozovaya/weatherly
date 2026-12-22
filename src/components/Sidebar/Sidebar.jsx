import { NavLink } from "react-router"
import styles from "./Sidebar.module.css"
import Card from "../Card/Card"
import Icon from "../Icon/Icon"

function Sidebar() {
  return (
    <Card as="aside" className={styles.sidebar}>
      <p className={styles["sidebar__brand"]}>Weatherly</p>

      <nav aria-label="Main navigation">
        <ul className={styles["sidebar__nav-list"]}>
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `${styles["sidebar__link"]} ${isActive ? styles["sidebar__link--active"] : ""}`
              }
            >
              <Icon name="home" size="22px" />
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                `${styles["sidebar__link"]} ${isActive ? styles["sidebar__link--active"] : ""}`
              }
            >
              <Icon name="heart" size="22px" />
              Favorites
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                `${styles["sidebar__link"]} ${isActive ? styles["sidebar__link--active"] : ""}`
              }
            >
              <Icon name="settings" size="22px" />
              Settings
            </NavLink>
          </li>
        </ul>
      </nav>
    </Card>
  )
}

export default Sidebar

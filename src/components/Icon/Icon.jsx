import styles from "./Icon.module.css"

function Icon({ name, size }) {
  return (
    <span
      style={{ "--icon": `var(--icon-${name})`, "--icon-size": size }}
      aria-hidden="true"
      className={styles["icon"]}
    />
  )
}

export default Icon

import styles from "./Icon.module.css"

function Icon({ name, size, className }) {
  const modifier = styles[`icon--${name}`]

  // Dev-only hint: an unknown name renders an invisible icon without any
  // error, so warn in the console. Vite removes this check in production.
  if (import.meta.env.DEV && !modifier) {
    console.warn(`<Icon>: unknown icon name "${name}"`)
  }

  const classNames = [styles.icon, styles[`icon--${name}`], className]
    .filter(Boolean)
    .join(" ")

  return (
    <span
      style={{ "--icon-size": size }}
      aria-hidden="true"
      className={classNames}
    />
  )
}

export default Icon

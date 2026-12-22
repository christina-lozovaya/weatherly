import styles from "./Icon.module.css"

function Icon({ name, size, className }) {
  const classNames = [styles["icon"], className].filter(Boolean).join(" ")

  return (
    <span
      style={{ "--icon": `var(--icon-${name})`, "--icon-size": size }}
      aria-hidden="true"
      className={classNames}
    />
  )
}

export default Icon

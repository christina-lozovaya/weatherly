import styles from "./Card.module.css"

function Card({
  as: Component = "div",
  className,
  radius = "lg",
  children,
  ...props
}) {
  const classNames = [styles.card, styles[`card--radius-${radius}`], className]
    .filter(Boolean)
    .join(" ")

  return (
    <Component {...props} className={classNames}>
      {children}
    </Component>
  )
}

export default Card

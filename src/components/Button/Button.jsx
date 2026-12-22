import styles from "./Button.module.css"

function Button({ children, type = "button", variant = "primary", ...props }) {
  return (
    <button
      type={type}
      {...props}
      className={`${styles["button"]} ${styles[`button--${variant}`]}`}
    >
      {children}
    </button>
  )
}

export default Button

import { useUiStore } from '@/store/uiStore'
import styles from './ThemeToggle.module.css'

export function ThemeToggle() {
  const isDarkTheme = useUiStore((s) => s.isDarkTheme)
  const toggleTheme = useUiStore((s) => s.toggleTheme)

  return (
    <button
      type="button"
      className={`${styles.switch} ${isDarkTheme ? styles.dark : styles.light}`}
      onClick={toggleTheme}
      aria-label="Cambiar tema"
    >
      <span className={styles.thumb} />
    </button>
  )
}

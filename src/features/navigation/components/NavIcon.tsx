import type { NavItemId } from '@/types'
import styles from './NavIcon.module.css'

interface NavIconProps {
  icon: NavItemId
  active?: boolean
}

export function NavIcon({ icon, active }: NavIconProps) {
  return (
    <span
      className={`${styles.icon} ${active ? styles.active : ''}`}
      data-icon={icon}
      aria-hidden
    />
  )
}

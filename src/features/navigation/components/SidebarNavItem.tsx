import type { NavItem } from '@/types'
import { useNavigationStore } from '@/features/navigation/store/navigationStore'
import { NavIcon } from './NavIcon'
import styles from './SidebarNavItem.module.css'

interface SidebarNavItemProps {
  item: NavItem
}

export function SidebarNavItem({ item }: SidebarNavItemProps) {
  const activeItemId = useNavigationStore((s) => s.activeItemId)
  const setActiveItem = useNavigationStore((s) => s.setActiveItem)
  const isActive = activeItemId === item.id

  return (
    <button
      type="button"
      className={`${styles.item} ${isActive ? styles.active : ''}`}
      onClick={() => setActiveItem(item.id)}
      aria-current={isActive ? 'page' : undefined}
    >
      <NavIcon icon={item.icon} active={isActive} />
      <span className={styles.label}>{item.label}</span>
    </button>
  )
}

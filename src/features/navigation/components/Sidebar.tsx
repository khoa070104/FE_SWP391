import { useUserProfile } from '@/features/courses'
import { NAV_ITEMS } from '@/features/navigation/constants/navItems'
import { SidebarNavItem } from './SidebarNavItem'
import styles from './Sidebar.module.css'

export function Sidebar() {
  const { data: user } = useUserProfile()

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <span className={styles.logoMark}>.vgroup</span>
        <span className={styles.logoSub}>Transformación Digital</span>
      </div>

      <div className={styles.profile}>
        <div className={styles.avatarWrap}>
          {user && (
            <img
              src={user.avatarUrl}
              alt={user.name}
              className={styles.avatar}
            />
          )}
          <span className={styles.avatarGlow} aria-hidden />
        </div>
        <p className={styles.role}>{user?.role ?? 'Cargo de Usuario'}</p>
        <p className={styles.name}>{user?.name ?? 'Nombre de Usuario'}</p>
      </div>

      <nav className={styles.nav} aria-label="Menú principal">
        {NAV_ITEMS.map((item) => (
          <SidebarNavItem key={item.id} item={item} />
        ))}
      </nav>

      <footer className={styles.footer}>LMS by .vgroup</footer>
    </aside>
  )
}

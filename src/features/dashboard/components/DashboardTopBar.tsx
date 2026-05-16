import { SearchBar, ThemeToggle } from '@/components/ui'
import styles from './DashboardTopBar.module.css'

interface DashboardTopBarProps {
  searchQuery: string
  onSearchChange: (value: string) => void
}

export function DashboardTopBar({
  searchQuery,
  onSearchChange,
}: DashboardTopBarProps) {
  return (
    <header className={styles.topbar}>
      <div className={styles.inner}>
        <SearchBar value={searchQuery} onChange={onSearchChange} />
        <ThemeToggle />
        <button type="button" className={styles.profile} aria-label="Perfil">
          <ProfileIcon />
        </button>
      </div>
    </header>
  )
}

function ProfileIcon() {
  return (
    <svg width="35" height="35" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="8" r="4" stroke="#00f5fc" strokeWidth="1.5" />
      <path
        d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6"
        stroke="#00f5fc"
        strokeWidth="1.5"
      />
    </svg>
  )
}

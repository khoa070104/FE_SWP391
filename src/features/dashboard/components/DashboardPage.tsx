import { useCourseSections } from '@/features/courses'
import { Sidebar } from '@/features/navigation'
import { useDashboardSearch } from '@/features/dashboard/hooks/useDashboardSearch'
import { DashboardTopBar } from './DashboardTopBar'
import { CourseSectionRow } from './CourseSectionRow'
import styles from './DashboardPage.module.css'

export function DashboardPage() {
  const { data: sections, isLoading, isError } = useCourseSections()
  const { query, setQuery, filteredSections } = useDashboardSearch(sections)

  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.main}>
        <DashboardTopBar searchQuery={query} onSearchChange={setQuery} />
        <div className={styles.content}>
          {isLoading && <p className={styles.status}>Cargando...</p>}
          {isError && (
            <p className={styles.status}>No se pudieron cargar los cursos.</p>
          )}
          {!isLoading &&
            !isError &&
            filteredSections.map((section) => (
              <CourseSectionRow key={section.id} section={section} />
            ))}
        </div>
      </main>
    </div>
  )
}

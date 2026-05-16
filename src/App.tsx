import { DashboardPage } from '@/features/dashboard'
import { QueryProvider } from '@/providers/QueryProvider'

function App() {
  return (
    <QueryProvider>
      <DashboardPage />
    </QueryProvider>
  )
}

export default App

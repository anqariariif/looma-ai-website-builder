import { Route, Routes } from 'react-router-dom'
import { PublicLayout } from './layouts/PublicLayout'
import { ComingSoonPage } from './pages/ComingSoonPage'
import { HomePage } from './pages/HomePage'

const plannedPages = [
  {
    path: '/dashboard',
    title: 'Dashboard',
    description: 'Your projects and website activity will live here.',
  },
  {
    path: '/builder',
    title: 'AI Website Builder',
    description: 'A focused AI creation workspace is coming next.',
  },
  {
    path: '/editor',
    title: 'Website Editor',
    description: 'A visual website editor will be introduced in a later phase.',
  },
  {
    path: '/templates',
    title: 'Template Gallery',
    description: 'Curated starting points for your next website will appear here.',
  },
  {
    path: '/projects',
    title: 'Projects',
    description: 'All of your saved website projects will be organized here.',
  },
  {
    path: '/settings',
    title: 'Settings',
    description: 'Account and workspace preferences will be available here.',
  },
] as const

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        {plannedPages.map((page) => (
          <Route
            key={page.path}
            path={page.path}
            element={
              <ComingSoonPage
                title={page.title}
                description={page.description}
              />
            }
          />
        ))}
        <Route
          path="*"
          element={
            <ComingSoonPage
              title="Page not found"
              description="The page you requested does not exist."
              notFound
            />
          }
        />
      </Route>
    </Routes>
  )
}

import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { RootLayout } from './layouts/RootLayout.tsx'
import { HomePage } from './pages/HomePage.tsx'
import { LearnPage } from './pages/LearnPage.tsx'
import { PlaceholderPage } from './pages/PlaceholderPage.tsx'
import { RoadmapPage } from './pages/RoadmapPage.tsx'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Focused standalone landing page */}
        <Route index element={<HomePage />} />

        {/* Main DsAlgo learning platform */}
        <Route element={<RootLayout />}>
          <Route path="learn" element={<LearnPage />} />
          <Route path="roadmap" element={<RoadmapPage />} />
          <Route path="explore" element={<PlaceholderPage section="explore" />} />
          <Route path="books" element={<PlaceholderPage section="books" />} />
          <Route path="blog" element={<PlaceholderPage section="blog" />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

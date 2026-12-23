import { Outlet } from 'react-router-dom'
import { Footer } from '../components/Footer.tsx'
import { Navbar } from '../components/Navbar.tsx'

export function RootLayout() {
  return (
    <div className="flex min-h-svh flex-col overflow-x-clip bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

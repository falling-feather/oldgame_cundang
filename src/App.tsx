import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AmbientMusicButton } from './components/AmbientMusicButton'
import { seedIfEmpty } from './db/database'
import { Home } from './pages/Home'
import { MedicineDetail } from './pages/MedicineDetail'
import { Settings } from './pages/Settings'
import { Today } from './pages/Today'
import { Verify } from './pages/Verify'
import { Visits } from './pages/Visits'
import { Wizard } from './pages/Wizard'

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined

function AppRoutes() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    void seedIfEmpty().then(() => setReady(true))
  }, [])

  if (!ready) {
    return <div className="flex min-h-[100dvh] items-center justify-center text-lg">正在整理药箱数据...</div>
  }

  return (
    <div className="app-shell">
      <AmbientMusicButton theme="medicine" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wizard" element={<Wizard />} />
        <Route path="/medicine/:id" element={<MedicineDetail />} />
        <Route path="/today" element={<Today />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/visits" element={<Visits />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={routerBasename}>
      <AppRoutes />
    </BrowserRouter>
  )
}

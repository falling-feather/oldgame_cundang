import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AmbientMusicButton } from './components/AmbientMusicButton'
import { Home } from './pages/Home'
import { LessonDetail } from './pages/LessonDetail'
import { Lessons } from './pages/Lessons'
import { Result } from './pages/Result'
import { RumorDetail } from './pages/RumorDetail'
import { Rumors } from './pages/Rumors'
import { Settings } from './pages/Settings'
import { Trace } from './pages/Trace'
import { useAppStore } from './stores/appStore'

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined

function Shell() {
  const largeText = useAppStore((s) => s.largeText)
  return (
    <div className="app-shell" style={{ fontSize: largeText ? '1.12rem' : undefined }}>
      <AmbientMusicButton theme="truth" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/result" element={<Result />} />
        <Route path="/trace" element={<Trace />} />
        <Route path="/rumors" element={<Rumors />} />
        <Route path="/rumor/:id" element={<RumorDetail />} />
        <Route path="/lessons" element={<Lessons />} />
        <Route path="/lessons/:id" element={<LessonDetail />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={routerBasename}>
      <Shell />
    </BrowserRouter>
  )
}

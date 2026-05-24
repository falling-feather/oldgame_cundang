import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AmbientMusicButton } from './components/AmbientMusicButton'
import { Album } from './pages/Album'
import { ChapterMap } from './pages/ChapterMap'
import { Home } from './pages/Home'
import { Play } from './pages/Play'
import { Result } from './pages/Result'
import { Settings } from './pages/Settings'
import { useSettingsStore } from './stores/settingsStore'

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined

function AppShell() {
  const highContrast = useSettingsStore((s) => s.highContrast)
  const largeText = useSettingsStore((s) => s.largeText)

  return (
    <div className="app-shell" data-high-contrast={highContrast} data-large-text={largeText}>
      <AmbientMusicButton theme="garden" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/map" element={<ChapterMap />} />
        <Route path="/play" element={<Play />} />
        <Route path="/result" element={<Result />} />
        <Route path="/album" element={<Album />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={routerBasename}>
      <AppShell />
    </BrowserRouter>
  )
}

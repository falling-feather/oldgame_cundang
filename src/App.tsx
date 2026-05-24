import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AmbientMusicButton } from './components/AmbientMusicButton'
import { Home } from './pages/Home'
import { Play } from './pages/Play'
import { Result } from './pages/Result'

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined

export default function App() {
  return (
    <BrowserRouter basename={routerBasename}>
      <div className="app-shell">
        <AmbientMusicButton theme="quest" />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/play" element={<Play />} />
          <Route path="/result" element={<Result />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import Homepage from './pages/Homepage'
import Dashboard from './pages/Dashboard'
import History from './pages/History'
import UploadDesign from './pages/UploadDesign'
import Placeholder from './pages/Placeholder'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Homepage — standalone, no sidebar */}
        <Route path="/" element={<Homepage />} />

        {/* App routes — with sidebar layout */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/upload" element={<UploadDesign />} />
          <Route path="/history" element={<History />} />
          <Route path="/projects" element={<Placeholder title="Projects" />} />
          <Route path="/favorites" element={<Placeholder title="Favorites" />} />
          <Route path="/ai-background" element={<Placeholder title="AI Background Generator" />} />
          <Route path="/resources" element={<Placeholder title="Resources" />} />
          <Route path="/pricing" element={<Placeholder title="Pricing" />} />
          <Route path="/settings" element={<Placeholder title="Settings" />} />
          <Route path="/help" element={<Placeholder title="Help &amp; Support" />} />
          <Route path="*" element={<Placeholder title="Page Not Found" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

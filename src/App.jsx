import { BrowserRouter, Routes, Route } from 'react-router-dom'
import StatusBar from './components/StatusBar'
import Sidebar from './components/Sidebar'
import SpectrumAnalyzer from './components/SpectrumAnalyzer'
import HomePage from './pages/HomePage'
import DonatePage from './pages/DonatePage'
import FeaturesPage from './pages/FeaturesPage'
import AboutPage from './pages/AboutPage'
import DocsPage from './pages/DocsPage'

function Layout() {
  return (
    <div className="w-screen h-screen font-mono text-acid-green flex flex-col p-6 box-border relative scanlines selection:bg-acid-green selection:text-black">
      <div className="vignette" />

      <StatusBar />

      <main className="flex-1 grid grid-cols-12 gap-8 min-h-0 z-10">
        <Sidebar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/docs" element={<DocsPage />} />
        </Routes>
      </main>

      <SpectrumAnalyzer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}

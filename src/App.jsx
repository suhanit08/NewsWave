import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Bookmarks from './pages/Bookmarks'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div
          style={{
            minHeight: '100vh',
            background: 'var(--bg-main)',
            transition: 'background 0.3s ease',
          }}
        >
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/bookmarks" element={<Bookmarks />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AppProvider>
  )
}
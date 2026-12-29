
import { Link, Route, Routes } from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

import HomePage from './pages/HomePage'
import InteriorPainting from './pages/services/InteriorPainting'
import ExteriorPainting from './pages/services/ExteriorPainting'
import Decorations from './pages/services/Decorations'

import './App.css'

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <div className="container">
        <h1>الصفحة غير موجودة</h1>
        <p>عذراً، لم نتمكن من العثور على الصفحة المطلوبة.</p>
        <Link to="/" className="btn btn-dark">
          العودة إلى الرئيسية
        </Link>
      </div>
    </main>
  )
}

function App() {
  return (
    <div className="site-wrapper" dir="rtl">
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/interior-painting" element={<InteriorPainting />} />
        <Route path="/exterior-painting" element={<ExteriorPainting />} />
        <Route path="/decorations" element={<Decorations />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default App

import { Route, Routes } from 'react-router'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import BlogPostsPage from './pages/BlogPostsPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import HomePage from './pages/HomePage.jsx'
import IndividualPostPage from './pages/IndividualPostPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import { useTheme } from './context/useTheme.js'
import './App.css'

function App() {
  const { theme } = useTheme()

  return (
    <div className="site-shell" data-theme={theme}>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/blog" element={<ProtectedRoute><BlogPostsPage /></ProtectedRoute>} />
        <Route path="/posts/:postId" element={<IndividualPostPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App

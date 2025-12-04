import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import './App.css'
import Nav from "./pages/nav"
import Product from './pages/product'
import Persona from './pages/persona'
import Login from './auth/login'
import Register from './auth/register'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Ruta por defecto redirige al login */}
          <Route path='/' element={<Navigate to="/login" replace />} />

          {/* Rutas públicas */}
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />

          {/* Rutas protegidas */}
          <Route path='/dashboard' element={
            <ProtectedRoute>
              <Nav />
            </ProtectedRoute>
          }>
            <Route path='product' element={<Product />} />
            <Route path='persona' element={<Persona />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App

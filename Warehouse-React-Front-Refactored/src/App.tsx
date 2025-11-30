import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './App.scss'
import RouteRenderer from './components/RouteRenderer'
import { routeConfig } from './config/routes'
import { Routes, Route, Navigate } from 'react-router-dom'

function App() {
  return (
    <div className="app">
      <ToastContainer position="top-center" />
      <Routes>
        <Route path="/" element={<Navigate to="/auth" replace />} />
        <Route path="/*" element={<RouteRenderer routes={routeConfig} />} />
      </Routes>
    </div>
  )
}

export default App

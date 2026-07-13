import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { OrdersProvider } from './context/OrdersContext'
import { CustomersProvider } from './context/CustomersContext'
import ProtectedRoute from './components/ProtectedRoute'
import AppLayout from './components/AppLayout'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Orders from './pages/Orders'
import Tracking from './pages/Tracking'
import Customers from './pages/Customers'
import Profile from './pages/Profile'

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <OrdersProvider>
          <CustomersProvider>
            <Toaster
              position="top-right"
              toastOptions={{
                style: { fontSize: '14px', borderRadius: '8px' },
                success: { iconTheme: { primary: '#ed7a1f', secondary: '#fff' } },
              }}
            />
            <Routes>
              <Route path="/login" element={<Login />} />

              <Route element={<ProtectedRoute />}>
                <Route element={<AppLayout />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/orders" element={<Orders />} />
                  <Route path="/tracking" element={<Tracking />} />
                  <Route path="/customers" element={<Customers />} />
                  <Route path="/profile" element={<Profile />} />
                </Route>
              </Route>

              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </CustomersProvider>
        </OrdersProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AuthProvider } from './context/AuthContext'
import { AppProvider } from './context/AppContext'
import AuthGuard from './components/Auth/AuthGuard'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <AppProvider>
        <AuthGuard>
          <App />
        </AuthGuard>
      </AppProvider>
    </AuthProvider>
  </React.StrictMode>,
)


import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Initialize app performance monitoring
if (typeof window !== 'undefined') {
  // Web Vitals monitoring
  if ('performance' in window) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming
        console.log('🚀 App loaded in:', Math.round(perfData.loadEventEnd - perfData.fetchStart), 'ms')
      }, 0)
    })
  }
  
  // Global error handler
  window.addEventListener('error', (event) => {
    console.error('🚨 Global error:', event.error)
  })
  
  // Unhandled promise rejection handler
  window.addEventListener('unhandledrejection', (event) => {
    console.error('🚨 Unhandled promise rejection:', event.reason)
  })
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
import React from 'react'
import ReactDOM from 'react-dom/client'
import '../index.css'
import ErrorBoundary from '../components/ErrorBoundary.jsx'
import AdminContainer from '../components/admin/AdminContainer.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <AdminContainer />
    </ErrorBoundary>
  </React.StrictMode>,
)



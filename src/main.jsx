import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ApplicationProvider from './ApplicationProvider.jsx'

createRoot(document.getElementById('root')).render(
  <ApplicationProvider>
    <App />
  </ApplicationProvider>,
)

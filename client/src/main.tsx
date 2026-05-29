import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toast } from '@heroui/react'
import { Provider as ReduxProvider } from 'react-redux'
import { store } from './store/store'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ReduxProvider store={store}>
      <App />
      <Toast.Provider placement="top end" />
    </ReduxProvider>
  </StrictMode>,
)

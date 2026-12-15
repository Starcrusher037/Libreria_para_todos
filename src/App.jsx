import { Provider } from 'react-redux'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout.jsx'
import { CatalogPage } from './pages/CatalogPage.jsx'
import { UsersLoansPage } from './pages/UsersLoansPage.jsx'
import { store } from './store/store.js'

export function AppContent() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<CatalogPage />} />
        <Route path="/usuarios" element={<UsersLoansPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}

export function App({ appStore = store }) {
  return (
    <Provider store={appStore}>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </Provider>
  )
}

export default App

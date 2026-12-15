import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App, { AppContent } from './App.jsx'
import { server } from './mocks/server.js'
import { setupStore } from './store/store.js'
import { renderWithProviders } from './test-utils/renderWithProviders.jsx'

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('App routing, Redux integration, and direct access', () => {
  it('enters directly to the catalog page without login and navigates to users loans', async () => {
    const user = userEvent.setup()

    renderWithProviders(<AppContent />, { route: '/' })

    expect(screen.getByText('Lecturas para Todos')).toBeInTheDocument()
    expect(
      screen.getByText('Acceso abierto sin inicio de sesión')
    ).toBeInTheDocument()

    await waitFor(() => {
      expect(screen.getAllByTestId('book-card')).toHaveLength(6)
    })

    await user.click(
      screen.getByRole('link', { name: 'Usuarios y préstamos' })
    )

    await waitFor(() => {
      expect(screen.getAllByTestId('loan-row')).toHaveLength(10)
    })
    expect(screen.getByText('Usuarios y libros prestados')).toBeInTheDocument()
  })

  it('navigates from a borrower pill in catalog to /usuarios pre-filtered in Redux', async () => {
    const user = userEvent.setup()

    renderWithProviders(<AppContent />, { route: '/' })

    await waitFor(() => {
      expect(screen.getAllByTestId('book-card')).toHaveLength(6)
    })

    await user.click(
      screen.getAllByRole('button', { name: 'Camila Mendoza' })[0]
    )

    await waitFor(() => {
      expect(screen.getAllByTestId('loan-row')).toHaveLength(2)
    })
    expect(screen.getByTestId('prefiltered-user-banner')).toHaveTextContent(
      'Camila Mendoza'
    )

    await user.click(screen.getByTestId('clear-loans-filters'))
    expect(screen.getAllByTestId('loan-row')).toHaveLength(10)
  })

  it('redirects unknown routes to the main catalog page', async () => {
    renderWithProviders(<AppContent />, { route: '/ruta-inexistente' })

    await waitFor(() => {
      expect(
        screen.getByText('Catálogo por género literario')
      ).toBeInTheDocument()
    })
  })

  it('renders App root with Provider and BrowserRouter', async () => {
    render(<App appStore={setupStore()} />)

    await waitFor(() => {
      expect(
        screen.getByText('Catálogo por género literario')
      ).toBeInTheDocument()
    })
  })
})

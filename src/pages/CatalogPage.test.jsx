import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { renderWithProviders } from '../test-utils/renderWithProviders.jsx'
import { CatalogPage } from './CatalogPage.jsx'

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('CatalogPage', () => {
  it('loads default genre books via REST + Redux and displays summary KPIs', async () => {
    renderWithProviders(<CatalogPage />)

    expect(
      screen.getByText('Catálogo por género literario')
    ).toBeInTheDocument()

    await waitFor(() => {
      expect(screen.getAllByTestId('book-card')).toHaveLength(6)
    })

    expect(screen.getByTestId('stat-titles')).toHaveTextContent('6')
    expect(screen.getByTestId('stat-available')).toHaveTextContent('16')
    expect(screen.getByTestId('stat-loaned')).toHaveTextContent('8')
    expect(screen.getByTestId('genre-limit-badge')).toHaveTextContent(
      'Mostrando 6 de 10 máx.'
    )
    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument()
  })

  it('filters by Ciencia Ficción and enforces max 10 books per genre', async () => {
    const user = userEvent.setup()
    renderWithProviders(<CatalogPage />)

    await waitFor(() => {
      expect(screen.getAllByTestId('book-card')).toHaveLength(6)
    })

    await user.click(screen.getByRole('button', { name: 'Ciencia Ficción' }))

    await waitFor(() => {
      expect(screen.getAllByTestId('book-card')).toHaveLength(10)
    })

    expect(screen.getByTestId('genre-limit-badge')).toHaveTextContent(
      'Mostrando 10 de 10 máx.'
    )
    expect(screen.getByText('Dune')).toBeInTheDocument()
  })

  it('searches active genre books by title, author, or ISBN and handles empty results', async () => {
    const user = userEvent.setup()
    renderWithProviders(<CatalogPage />)

    await waitFor(() => {
      expect(screen.getAllByTestId('book-card')).toHaveLength(6)
    })

    const searchInput = screen.getByTestId('catalog-search-input')
    await user.type(searchInput, 'García')

    expect(screen.getAllByTestId('book-card')).toHaveLength(2)
    expect(screen.getByTestId('stat-titles')).toHaveTextContent('2')

    await user.clear(searchInput)
    await user.type(searchInput, '978-84-376-0412-1')
    expect(screen.getAllByTestId('book-card')).toHaveLength(1)
    expect(screen.getByText('Pedro Páramo')).toBeInTheDocument()

    await user.clear(searchInput)
    await user.type(searchInput, 'NoExisteEsteLibro')
    expect(screen.queryAllByTestId('book-card')).toHaveLength(0)
    expect(
      screen.getByText(/No se encontraron libros en Realismo Mágico/i)
    ).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: 'Mostrar todos los libros' })
    )
    expect(screen.getAllByTestId('book-card')).toHaveLength(6)
  })

  it('opens and closes the read-only book detail modal and sets pre-filtered borrower in Redux', async () => {
    const user = userEvent.setup()
    const { store } = renderWithProviders(<CatalogPage />)

    await waitFor(() => {
      expect(screen.getAllByTestId('book-card')).toHaveLength(6)
    })

    await user.click(
      screen.getByRole('button', { name: 'Cien años de soledad' })
    )
    expect(screen.getByTestId('book-detail-modal')).toBeInTheDocument()
    expect(screen.getByText('Solo lectura')).toBeInTheDocument()

    await user.click(screen.getByTestId('close-book-modal'))
    expect(screen.queryByTestId('book-detail-modal')).not.toBeInTheDocument()

    await user.click(
      screen.getAllByRole('button', { name: 'Camila Mendoza' })[0]
    )
    expect(store.getState().loans.preFilteredUser).toBe('Camila Mendoza')
    expect(store.getState().loans.searchQuery).toBe('Camila Mendoza')
  })

  it('shows an alert if fetching genres fails', async () => {
    server.use(
      http.get('/api/genres', () =>
        HttpResponse.json({ message: 'Server error' }, { status: 500 })
      )
    )

    renderWithProviders(<CatalogPage />)

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent(
      'No fue posible cargar los géneros literarios.'
    )
  })
})

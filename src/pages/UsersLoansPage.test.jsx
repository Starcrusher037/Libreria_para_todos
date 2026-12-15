import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { initialLoansState } from '../store/loansSlice.js'
import { renderWithProviders } from '../test-utils/renderWithProviders.jsx'
import { UsersLoansPage } from './UsersLoansPage.jsx'

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('UsersLoansPage', () => {
  it('loads users and active loans via GraphQL + Redux and displays summary KPIs', async () => {
    renderWithProviders(<UsersLoansPage />)

    expect(
      screen.getByText('Usuarios y libros prestados')
    ).toBeInTheDocument()

    await waitFor(() => {
      expect(screen.getAllByTestId('loan-row')).toHaveLength(10)
    })

    expect(screen.getByTestId('stat-users-with-loans')).toHaveTextContent('8')
    expect(screen.getByTestId('stat-active-loans')).toHaveTextContent('10')
    expect(screen.getByTestId('stat-upcoming-returns')).toHaveTextContent('4')
    expect(screen.getByText('Valentina Paredes')).toBeInTheDocument()
    expect(screen.getByText('El sabueso de los Baskerville')).toBeInTheDocument()
  })

  it('filters by upcoming returns, searches by term, and sorts by returnDate and userName', async () => {
    const user = userEvent.setup()
    renderWithProviders(<UsersLoansPage />)

    await waitFor(() => {
      expect(screen.getAllByTestId('loan-row')).toHaveLength(10)
    })

    await user.click(screen.getByTestId('filter-loans-upcoming'))
    expect(screen.getAllByTestId('loan-row')).toHaveLength(4)

    await user.click(screen.getByTestId('filter-loans-all'))
    expect(screen.getAllByTestId('loan-row')).toHaveLength(10)

    await user.type(screen.getByTestId('loans-search-input'), 'Dune')
    expect(screen.getAllByTestId('loan-row')).toHaveLength(1)

    await user.clear(screen.getByTestId('loans-search-input'))
    expect(screen.getAllByTestId('loan-row')).toHaveLength(10)

    await user.selectOptions(
      screen.getByTestId('loans-sort-select'),
      'userName'
    )
    const rowsAsc = screen.getAllByTestId('loan-row')
    expect(rowsAsc[0]).toHaveTextContent('Andrés Herrera')

    await user.click(screen.getByTestId('loans-sort-order'))
    const rowsDesc = screen.getAllByTestId('loan-row')
    expect(rowsDesc[0]).toHaveTextContent('Valentina Paredes')
  })

  it('displays pre-filtered user banner from catalog and clears filter on button click', async () => {
    const user = userEvent.setup()
    renderWithProviders(<UsersLoansPage />, {
      preloadedState: {
        loans: {
          ...initialLoansState,
          preFilteredUser: 'Camila Mendoza',
          searchQuery: 'Camila Mendoza',
        },
      },
    })

    await waitFor(() => {
      expect(screen.getAllByTestId('loan-row')).toHaveLength(2)
    })

    expect(screen.getByTestId('prefiltered-user-banner')).toHaveTextContent(
      'Camila Mendoza'
    )

    await user.click(screen.getByTestId('clear-loans-filters'))
    expect(screen.getAllByTestId('loan-row')).toHaveLength(10)
    expect(
      screen.queryByTestId('prefiltered-user-banner')
    ).not.toBeInTheDocument()
  })

  it('displays an alert when GraphQL request fails', async () => {
    server.use(
      http.post('/graphql', () =>
        HttpResponse.json({ message: 'Error' }, { status: 500 })
      )
    )

    renderWithProviders(<UsersLoansPage />)

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent(
      'No fue posible consultar los préstamos de usuarios.'
    )
  })
})

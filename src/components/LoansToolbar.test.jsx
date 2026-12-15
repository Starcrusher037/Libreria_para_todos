import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LoansToolbar } from './LoansToolbar.jsx'

describe('LoansToolbar', () => {
  const defaultProps = {
    searchQuery: '',
    onSearchChange: jest.fn(),
    upcomingOnly: false,
    onUpcomingChange: jest.fn(),
    sortBy: 'default',
    onSortByChange: jest.fn(),
    sortOrder: 'asc',
    onToggleSortOrder: jest.fn(),
    preFilteredUser: null,
    onClearFilters: jest.fn(),
    displayedCount: 10,
    totalCount: 10,
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders search, upcoming filter pills, sort controls, and count badge', async () => {
    const user = userEvent.setup()
    render(<LoansToolbar {...defaultProps} sortBy="loanDate" />)

    expect(screen.getByTestId('loans-count-badge')).toHaveTextContent(
      'Mostrando 10 de 10 préstamos'
    )
    expect(screen.getByTestId('filter-loans-all')).toHaveAttribute(
      'aria-pressed',
      'true'
    )

    await user.type(screen.getByTestId('loans-search-input'), 'Camila')
    expect(defaultProps.onSearchChange).toHaveBeenCalled()

    await user.click(screen.getByTestId('filter-loans-upcoming'))
    expect(defaultProps.onUpcomingChange).toHaveBeenCalledWith(true)

    await user.selectOptions(
      screen.getByTestId('loans-sort-select'),
      'returnDate'
    )
    expect(defaultProps.onSortByChange).toHaveBeenCalledWith('returnDate')

    await user.click(screen.getByTestId('loans-sort-order'))
    expect(defaultProps.onToggleSortOrder).toHaveBeenCalledTimes(1)
  })

  it('displays pre-filtered user banner with clear button and search clear icon', async () => {
    const user = userEvent.setup()
    render(
      <LoansToolbar
        {...defaultProps}
        searchQuery="Camila Mendoza"
        preFilteredUser="Camila Mendoza"
        displayedCount={2}
      />
    )

    expect(screen.getByTestId('prefiltered-user-banner')).toHaveTextContent(
      'Camila Mendoza'
    )

    await user.click(screen.getByTestId('clear-loans-filters'))
    expect(defaultProps.onClearFilters).toHaveBeenCalledTimes(1)

    await user.click(
      screen.getByRole('button', { name: 'Limpiar búsqueda de préstamos' })
    )
    expect(defaultProps.onSearchChange).toHaveBeenCalledWith('')
  })
})

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GenreFilter } from './GenreFilter.jsx'

describe('GenreFilter', () => {
  const genres = ['Realismo Mágico', 'Ciencia Ficción', 'Novela Histórica']

  it('renders genre buttons, active aria-pressed state, and limit badge', () => {
    render(
      <GenreFilter
        genres={genres}
        selectedGenre="Realismo Mágico"
        onSelectGenre={jest.fn()}
        displayedCount={6}
        maxPerGenre={10}
      />
    )

    expect(screen.getByTestId('genre-limit-badge')).toHaveTextContent(
      'Mostrando 6 de 10 máx.'
    )
    expect(
      screen.getByRole('button', { name: 'Realismo Mágico' })
    ).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.getByRole('button', { name: 'Ciencia Ficción' })
    ).toHaveAttribute('aria-pressed', 'false')
  })

  it('calls onSelectGenre when clicking a genre pill', async () => {
    const user = userEvent.setup()
    const onSelectGenre = jest.fn()

    render(
      <GenreFilter
        genres={genres}
        selectedGenre="Realismo Mágico"
        onSelectGenre={onSelectGenre}
        displayedCount={6}
      />
    )

    await user.click(screen.getByRole('button', { name: 'Ciencia Ficción' }))
    expect(onSelectGenre).toHaveBeenCalledWith('Ciencia Ficción')
  })

  it('handles search input typing and clearing', async () => {
    const user = userEvent.setup()
    const onSearchChange = jest.fn()
    const onClearSearch = jest.fn()

    render(
      <GenreFilter
        genres={genres}
        selectedGenre="Realismo Mágico"
        onSelectGenre={jest.fn()}
        displayedCount={2}
        searchQuery="García"
        onSearchChange={onSearchChange}
        onClearSearch={onClearSearch}
      />
    )

    const input = screen.getByTestId('catalog-search-input')
    await user.type(input, 'a')
    expect(onSearchChange).toHaveBeenCalled()

    await user.click(screen.getByTestId('clear-catalog-search'))
    expect(onClearSearch).toHaveBeenCalledTimes(1)
  })
})

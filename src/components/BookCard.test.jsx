import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BookCard } from './BookCard.jsx'

describe('BookCard', () => {
  const sampleBook = {
    id: 'b1',
    title: 'Cien años de soledad',
    author: 'Gabriel García Márquez',
    isbn: '978-84-376-0494-7',
    genre: 'Realismo Mágico',
    availableCopies: 3,
    loanedCopies: 2,
    borrowers: [
      { id: 'u1', name: 'Camila Mendoza' },
      { id: 'u2', name: 'Mateo Rojas' },
    ],
  }

  it('displays book details, plural copy counts, and borrowers', () => {
    render(<BookCard book={sampleBook} />)

    expect(screen.getByText('Realismo Mágico')).toBeInTheDocument()
    expect(screen.getByText('ISBN 978-84-376-0494-7')).toBeInTheDocument()
    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument()
    expect(screen.getByText('Gabriel García Márquez')).toBeInTheDocument()
    expect(screen.getByText('3 copias disponibles')).toBeInTheDocument()
    expect(screen.getByText('2 copias prestadas')).toBeInTheDocument()
    expect(screen.getByText('Camila Mendoza')).toBeInTheDocument()
    expect(screen.getByText('Mateo Rojas')).toBeInTheDocument()
  })

  it('uses singular labels when count is 1 and shows empty borrowers message when 0', () => {
    const book = {
      id: 'b6',
      title: 'El reino de este mundo',
      author: 'Alejo Carpentier',
      isbn: '978-84-322-1452-3',
      genre: 'Realismo Mágico',
      availableCopies: 1,
      loanedCopies: 0,
      borrowers: [],
    }

    render(<BookCard book={book} />)

    expect(screen.getByText('1 copia disponible')).toBeInTheDocument()
    expect(screen.getByText('0 copias prestadas')).toBeInTheDocument()
    expect(screen.getByText('Sin préstamos activos')).toBeInTheDocument()
  })

  it('opens book detail on card or title click and selects borrower without triggering card click', async () => {
    const user = userEvent.setup()
    const onSelectBook = jest.fn()
    const onSelectBorrower = jest.fn()

    render(
      <BookCard
        book={sampleBook}
        onSelectBook={onSelectBook}
        onSelectBorrower={onSelectBorrower}
      />
    )

    await user.click(screen.getByRole('button', { name: 'Camila Mendoza' }))
    expect(onSelectBorrower).toHaveBeenCalledWith({
      id: 'u1',
      name: 'Camila Mendoza',
    })
    expect(onSelectBook).not.toHaveBeenCalled()

    await user.click(
      screen.getByRole('button', { name: 'Cien años de soledad' })
    )
    expect(onSelectBook).toHaveBeenCalledWith(sampleBook)

    await user.click(screen.getByTestId('book-card'))
    expect(onSelectBook).toHaveBeenCalledTimes(2)
  })
})

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BookDetailModal } from './BookDetailModal.jsx'

describe('BookDetailModal', () => {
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

  it('renders nothing when book is null', () => {
    const { container } = render(
      <BookDetailModal book={null} onClose={jest.fn()} />
    )
    expect(container).toBeEmptyDOMElement()
  })

  it('renders full read-only book details and handles borrower click', async () => {
    const user = userEvent.setup()
    const onClose = jest.fn()
    const onSelectBorrower = jest.fn()

    render(
      <BookDetailModal
        book={sampleBook}
        onClose={onClose}
        onSelectBorrower={onSelectBorrower}
      />
    )

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText('Solo lectura')).toBeInTheDocument()
    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument()
    expect(screen.getByText('Gabriel García Márquez')).toBeInTheDocument()
    expect(screen.getByText('978-84-376-0494-7')).toBeInTheDocument()
    expect(screen.getByText('3 copias disponibles')).toBeInTheDocument()
    expect(screen.getByText('2 copias prestadas')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Camila Mendoza' }))
    expect(onSelectBorrower).toHaveBeenCalledWith({
      id: 'u1',
      name: 'Camila Mendoza',
    })
  })

  it('renders empty borrowers state and closes via button, backdrop, and Escape', async () => {
    const user = userEvent.setup()
    const onClose = jest.fn()
    const emptyBook = {
      ...sampleBook,
      availableCopies: 1,
      loanedCopies: 0,
      borrowers: [],
    }

    render(<BookDetailModal book={emptyBook} onClose={onClose} />)

    expect(screen.getByText('1 copia disponible')).toBeInTheDocument()
    expect(screen.getByText('0 copias prestadas')).toBeInTheDocument()
    expect(screen.getByText('Sin préstamos activos')).toBeInTheDocument()

    await user.click(screen.getByTestId('close-book-modal'))
    expect(onClose).toHaveBeenCalledTimes(1)

    await user.keyboard('{Escape}')
    expect(onClose).toHaveBeenCalledTimes(2)

    await user.click(screen.getByRole('dialog').parentElement)
    expect(onClose).toHaveBeenCalledTimes(3)
  })
})

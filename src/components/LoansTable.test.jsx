import { render, screen } from '@testing-library/react'
import { LoansTable } from './LoansTable.jsx'

describe('LoansTable', () => {
  it('renders empty state when there are no active loans', () => {
    render(<LoansTable loans={[]} />)
    expect(
      screen.getByText('No hay préstamos vigentes registrados en este momento.')
    ).toBeInTheDocument()
  })

  it('renders loan rows with user, book, ISBN, and dates', () => {
    const loans = [
      {
        id: 'l1',
        loanDate: '02/12/2026',
        returnDate: '16/12/2026',
        user: {
          id: 'u1',
          name: 'Camila Mendoza',
          initials: 'CM',
          avatarTone: 'orange',
        },
        book: {
          id: 'b1',
          title: 'Cien años de soledad',
          author: 'Gabriel García Márquez',
          isbn: '978-84-376-0494-7',
        },
      },
      {
        id: 'l4',
        loanDate: '08/12/2026',
        returnDate: '22/12/2026',
        user: {
          id: 'u2',
          name: 'Mateo Rojas',
          initials: 'MR',
          avatarTone: 'sky',
        },
        book: {
          id: 'b7',
          title: 'Dune',
          author: 'Frank Herbert',
          isbn: '978-84-975-9682-4',
        },
      },
    ]

    render(<LoansTable loans={loans} />)

    expect(screen.getAllByTestId('loan-row')).toHaveLength(2)
    expect(screen.getByText('Camila Mendoza')).toBeInTheDocument()
    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument()
    expect(screen.getByText('978-84-376-0494-7')).toBeInTheDocument()
    expect(screen.getByText('02/12/2026')).toBeInTheDocument()
    expect(screen.getByText('16/12/2026')).toBeInTheDocument()
    expect(screen.getByText('Mateo Rojas')).toBeInTheDocument()
    expect(screen.getByText('Dune')).toBeInTheDocument()
  })
})

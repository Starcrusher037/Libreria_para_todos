describe('Lecturas para Todos - Flujos principales E2E', () => {
  it('accede directamente sin login al catálogo por género y valida las reglas de solo lectura', () => {
    cy.visit('/')

    // Acceso abierto sin login
    cy.contains('Lecturas para Todos').should('be.visible')
    cy.contains('Modo consulta directa').should('be.visible')
    cy.contains('Acceso abierto sin inicio de sesión').should('be.visible')
    cy.get('input[type="password"]').should('not.exist')
    cy.contains('button', /crear|eliminar|editar|guardar/i).should('not.exist')

    // Estado inicial en Realismo Mágico (vía REST /api/genres y /api/books con MSW)
    cy.contains('Catálogo por género literario').should('be.visible')
    cy.get('[data-testid="book-card"]').should('have.length', 6)

    cy.get('[data-testid="stat-titles"]').should('contain', '6')
    cy.get('[data-testid="stat-available"]').should('contain', '16')
    cy.get('[data-testid="stat-loaned"]').should('contain', '8')
    cy.get('[data-testid="genre-limit-badge"]').should(
      'contain',
      'Mostrando 6 de 10 máx.'
    )

    // Verifica detalles del primer libro y libro sin préstamos activos
    cy.contains('Cien años de soledad').should('be.visible')
    cy.contains('Gabriel García Márquez').should('be.visible')
    cy.contains('ISBN 978-84-376-0494-7').should('be.visible')
    cy.contains('3 copias disponibles').should('be.visible')
    cy.contains('2 copias prestadas').should('be.visible')
    cy.contains('Camila Mendoza').should('be.visible')
    cy.contains('Mateo Rojas').should('be.visible')

    cy.contains('El reino de este mundo').should('be.visible')
    cy.contains('Sin préstamos activos').should('be.visible')
  })

  it('filtra por género literario vía REST y respeta el máximo de 10 libros por género', () => {
    cy.visit('/')
    cy.get('[data-testid="book-card"]').should('have.length', 6)

    // Ciencia Ficción tiene 12 libros en el mock, pero sólo debe mostrar 10
    cy.contains('button', 'Ciencia Ficción').click()
    cy.get('[data-testid="book-card"]').should('have.length', 10)
    cy.get('[data-testid="genre-limit-badge"]').should(
      'contain',
      'Mostrando 10 de 10 máx.'
    )
    cy.get('[data-testid="stat-titles"]').should('contain', '10')
    cy.contains('Dune').should('be.visible')

    // Filtra por Novela Histórica
    cy.contains('button', 'Novela Histórica').click()
    cy.get('[data-testid="book-card"]').should('have.length', 5)
    cy.contains('El nombre de la rosa').should('be.visible')

    // Filtra por Misterio y Policial
    cy.contains('button', 'Misterio y Policial').click()
    cy.get('[data-testid="book-card"]').should('have.length', 5)
    cy.contains('El sabueso de los Baskerville').should('be.visible')
    cy.contains('Javier Castro').should('be.visible')

    // Filtra por Ensayo y Poesía
    cy.contains('button', 'Ensayo y Poesía').click()
    cy.get('[data-testid="book-card"]').should('have.length', 5)
    cy.contains('Ficciones').should('be.visible')
  })

  it('permite buscar libros en el género activo y abrir el modal de detalle de solo lectura', () => {
    cy.visit('/')
    cy.get('[data-testid="book-card"]').should('have.length', 6)

    // Búsqueda por autor
    cy.get('[data-testid="catalog-search-input"]').type('García')
    cy.get('[data-testid="book-card"]').should('have.length', 2)
    cy.get('[data-testid="stat-titles"]').should('contain', '2')

    // Búsqueda por ISBN
    cy.get('[data-testid="catalog-search-input"]')
      .clear()
      .type('978-84-376-0412-1')
    cy.get('[data-testid="book-card"]').should('have.length', 1)
    cy.contains('Pedro Páramo').should('be.visible')

    // Limpiar búsqueda
    cy.get('[data-testid="clear-catalog-search"]').click()
    cy.get('[data-testid="book-card"]').should('have.length', 6)

    // Abrir modal de detalle de solo lectura al hacer clic en un libro
    cy.contains('button', 'Cien años de soledad').click()
    cy.get('[data-testid="book-detail-modal"]').should('be.visible')
    cy.get('[data-testid="book-detail-modal"]').within(() => {
      cy.contains('Solo lectura').should('be.visible')
      cy.contains('Cien años de soledad').should('be.visible')
      cy.contains('Gabriel García Márquez').should('be.visible')
      cy.contains('978-84-376-0494-7').should('be.visible')
      cy.contains('3 copias disponibles').should('be.visible')
      cy.contains('2 copias prestadas').should('be.visible')
      cy.contains('Camila Mendoza').should('be.visible')
      cy.contains('Mateo Rojas').should('be.visible')
    })

    // Cerrar modal
    cy.get('[data-testid="close-book-modal"]').click()
    cy.get('[data-testid="book-detail-modal"]').should('not.exist')
  })

  it('navega desde el pill de un lector en una tarjeta hacia /usuarios pre-filtrado y permite limpiar filtros', () => {
    cy.visit('/')
    cy.get('[data-testid="book-card"]').should('have.length', 6)

    cy.get('[data-testid="borrower-pill"]').contains('Camila Mendoza').click()

    cy.url().should('include', '/usuarios')
    cy.get('[data-testid="prefiltered-user-banner"]')
      .should('be.visible')
      .and('contain', 'Camila Mendoza')
    cy.get('[data-testid="loan-row"]').should('have.length', 2)
    cy.get('[data-testid="loans-count-badge"]').should(
      'contain',
      'Mostrando 2 de 10 préstamos'
    )

    cy.get('[data-testid="clear-loans-filters"]').click()
    cy.get('[data-testid="prefiltered-user-banner"]').should('not.exist')
    cy.get('[data-testid="loan-row"]').should('have.length', 10)
  })

  it('navega a Usuarios y préstamos consumiendo GraphQL y valida búsqueda, filtros y ordenamiento', () => {
    cy.visit('/')
    cy.get('[data-testid="book-card"]').should('have.length', 6)

    cy.contains('a', 'Usuarios y préstamos').click()

    cy.url().should('include', '/usuarios')
    cy.contains('Usuarios y libros prestados').should('be.visible')

    // KPIs de préstamos (vía GraphQL /graphql con MSW)
    cy.get('[data-testid="loan-row"]').should('have.length', 10)
    cy.get('[data-testid="stat-users-with-loans"]').should('contain', '8')
    cy.get('[data-testid="stat-active-loans"]').should('contain', '10')
    cy.get('[data-testid="stat-upcoming-returns"]').should('contain', '4')

    // Filtro "Próximas devoluciones" vs "Todos"
    cy.get('[data-testid="filter-loans-upcoming"]').click()
    cy.get('[data-testid="loan-row"]').should('have.length', 4)
    cy.get('[data-testid="loans-count-badge"]').should(
      'contain',
      'Mostrando 4 de 10 préstamos'
    )

    cy.get('[data-testid="filter-loans-all"]').click()
    cy.get('[data-testid="loan-row"]').should('have.length', 10)

    // Ordenamiento por usuario y cambio de dirección Asc/Desc
    cy.get('[data-testid="loans-sort-select"]').select('userName')
    cy.get('[data-testid="loan-row"]').first().should('contain', 'Andrés Herrera')

    cy.get('[data-testid="loans-sort-order"]').click()
    cy.get('[data-testid="loan-row"]')
      .first()
      .should('contain', 'Valentina Paredes')

    // Ordenamiento por fecha de devolución (Asc)
    cy.get('[data-testid="loans-sort-order"]').click()
    cy.get('[data-testid="loans-sort-select"]').select('returnDate')
    cy.get('[data-testid="loan-row"]').first().should('contain', '15/12/2026')

    // Búsqueda por libro / ISBN
    cy.get('[data-testid="loans-search-input"]').type('978-84-975-9682-4')
    cy.get('[data-testid="loan-row"]').should('have.length', 1)
    cy.get('[data-testid="loan-row"]').first().should('contain', 'Dune')
  })

  it('redirige rutas desconocidas a la página principal y responde bien en móvil', () => {
    cy.viewport(375, 812)
    cy.visit('/no-existe')

    cy.url().should('eq', `${Cypress.config('baseUrl')}/`)
    cy.contains('Catálogo por género literario').should('be.visible')
    cy.get('[data-testid="book-card"]').should('have.length', 6)
  })
})

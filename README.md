# Lecturas para Todos

Sistema web de consulta bibliotecaria de **solo lectura** desarrollado para la biblioteca **"Lecturas para Todos"**, orientado a visualizar de forma clara y eficiente la disponibilidad del catálogo de libros por género literario y el detalle de los préstamos vigentes asociados a cada usuario.

---

## Objetivo del proyecto

El crecimiento de la colección y del número de lectores de la biblioteca *"Lecturas para Todos"* dificultó la gestión manual de las copias disponibles y de los préstamos activos. Esta aplicación resuelve esa necesidad ofreciendo una interfaz de consulta directa que permite:

- **Acceso abierto sin inicio de sesión**: ingreso directo a la vista principal (`/`) sin pantallas de autenticación ni formularios de login.
- **Operación estrictamente de solo lectura**: orientado únicamente a consulta y visualización (no incluye operaciones de creación, edición ni eliminación).
- **Catálogo filtrado por género literario (`/`)**:
  - Filtrado por género literario mostrando un **máximo de 10 libros por género**.
  - Visualización de título, autor, código ISBN, número de copias disponibles y número de copias prestadas.
  - Identificación de los usuarios que tienen copias actualmente prestadas (con navegación directa a sus préstamos) y modal de detalle en modo solo lectura.
  - Búsqueda local dentro del género activo (por título, autor o ISBN) e indicadores resumen (KPIs).
- **Detalle de usuarios y libros prestados (`/usuarios`)**:
  - Listado de préstamos activos con nombre del usuario, detalles del libro prestado (título, autor, ISBN), fecha de préstamo y fecha de devolución.
  - Indicadores resumen de usuarios con préstamos, préstamos activos y próximas devoluciones.
  - Búsqueda por texto, filtro de próximas devoluciones, ordenamiento por columna/criterio y soporte de pre-filtrado al seleccionar un lector desde el catálogo.

---

## Tecnologías y arquitectura

### Frontend
- **HTML5, CSS3 y JavaScript (ES Modules)**
- **React 19** (`react`, `react-dom`) y **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`, `tailwindcss`)
- **React Router DOM v7** (`BrowserRouter`, rutas `/` y `/usuarios`, con redirección de rutas desconocidas a `/`)
- **Redux Toolkit & React Redux** (`catalogSlice` y `loansSlice` para estado global, thunks asíncronos y selectores memoizados)
- **Lucide React** para iconografía

### Backend Mock (REST + GraphQL)
La comunicación con los datos simulados se realiza mediante **Mock Service Worker (`msw`)**, tanto en el navegador (`public/mockServiceWorker.js` + `src/mocks/browser.js`) como en el entorno de pruebas (`src/mocks/server.js`):

- **API REST**:
  - `GET /api/genres`: obtiene el listado de géneros literarios disponibles y el límite máximo por género (`10`).
  - `GET /api/books?genre=<género>&limit=10`: obtiene los libros del género seleccionado respetando el tope de 10 títulos por género, junto con el detalle de copias disponibles, copias prestadas y lectores asociados.
- **API GraphQL**:
  - `POST /graphql` (`operationName: "GetUserLoans"`): consulta los préstamos activos (`loans`) con datos de usuario y libro, además del resumen (`loansSummary`).

### Pruebas y cobertura
- **Pruebas unitarias y de integración**: **Jest 30**, **React Testing Library**, `@testing-library/user-event`, `@testing-library/jest-dom` y **MSW**.
  - Umbral configurado en `jest.config.cjs`: **>= 70%** global en *statements*, *branches*, *functions* y *lines*.
- **Pruebas End-to-End (E2E)**: **Cypress 16**, `start-server-and-test`, `vite-plugin-istanbul`, `@cypress/code-coverage` y `nyc`.
  - Umbral configurado en `.nycrc.json`: **>= 50%** global en *lines*, *statements*, *functions* y *branches*.

---

## Estructura del proyecto

```text
lecturas-para-todos-app/
├── public/
│   ├── favicon.svg                  # Ícono de la aplicación
│   ├── icons.svg                    # Recursos SVG públicos
│   └── mockServiceWorker.js         # Service Worker de MSW para interceptar REST/GraphQL en navegador
├── cypress/
│   ├── e2e/
│   │   └── library.cy.js            # Suite E2E con los flujos principales de la aplicación
│   └── support/
│       └── e2e.js                   # Configuración de soporte y reporte de cobertura E2E
├── src/
│   ├── __mocks__/
│   │   ├── fileMock.js              # Mock de archivos estáticos para Jest
│   │   └── styleMock.js             # Mock de hojas de estilo para Jest
│   ├── assets/
│   │   ├── hero.png                 # Recurso gráfico
│   │   ├── library-bg.svg           # Fondo ilustrativo de la interfaz
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── BookCard.jsx             # Tarjeta de libro (copias disponibles/prestadas, lectores)
│   │   ├── BookCard.test.jsx
│   │   ├── BookDetailModal.jsx      # Modal de detalle de libro en solo lectura
│   │   ├── BookDetailModal.test.jsx
│   │   ├── GenreFilter.jsx          # Selector de géneros literarios
│   │   ├── GenreFilter.test.jsx
│   │   ├── Layout.jsx               # Estructura general, barra superior y navegación
│   │   ├── LoansTable.jsx           # Tabla de usuarios, libros prestados y fechas
│   │   ├── LoansTable.test.jsx
│   │   ├── LoansToolbar.jsx         # Barra de búsqueda, filtro de devoluciones y ordenamiento
│   │   ├── LoansToolbar.test.jsx
│   │   ├── PageHero.jsx             # Encabezado descriptivo de cada vista
│   │   └── StatCard.jsx             # Tarjeta de indicadores (KPIs)
│   ├── mocks/
│   │   ├── browser.js               # Inicialización del worker MSW en el navegador
│   │   ├── data.js                  # Datos mock (géneros, libros, usuarios, préstamos y reglas)
│   │   ├── data.test.js
│   │   ├── handlers.js              # Handlers HTTP mock para REST (/api/*) y GraphQL (/graphql)
│   │   └── server.js                # Servidor MSW en Node para pruebas con Jest
│   ├── pages/
│   │   ├── CatalogPage.jsx          # Vista principal: catálogo por género literario (REST)
│   │   ├── CatalogPage.test.jsx
│   │   ├── UsersLoansPage.jsx       # Vista de usuarios y préstamos (GraphQL)
│   │   └── UsersLoansPage.test.jsx
│   ├── services/
│   │   ├── libraryApi.js            # Cliente fetch para consumir REST y GraphQL
│   │   └── libraryApi.test.js
│   ├── store/
│   │   ├── catalogSlice.js          # Estado, thunks y selectores del catálogo
│   │   ├── catalogSlice.test.js
│   │   ├── loansSlice.js            # Estado, thunks y selectores de préstamos
│   │   ├── loansSlice.test.js
│   │   └── store.js                 # Configuración del store de Redux Toolkit
│   ├── test-utils/
│   │   └── renderWithProviders.jsx  # Helper de renderizado con Redux Provider y MemoryRouter
│   ├── App.css
│   ├── App.jsx                      # Definición de rutas y proveedores de la app
│   ├── App.test.jsx                 # Pruebas de integración de rutas, Redux y acceso directo
│   ├── index.css                    # Estilos globales y configuración Tailwind
│   └── main.jsx                     # Punto de entrada e inicio del worker MSW
├── .nycrc.json                      # Configuración y umbrales de cobertura E2E (>= 50%)
├── babel.config.cjs                 # Configuración Babel para Jest
├── cypress.config.js                # Configuración de Cypress y plugin de cobertura
├── eslint.config.js                 # Reglas de ESLint
├── index.html                       # Documento HTML principal
├── jest.config.cjs                  # Configuración de Jest y umbrales (>= 70%)
├── jest.env.cjs                     # Entorno JSDOM personalizado con APIs Fetch/Web
├── jest.setup.js                    # Matchers de jest-dom y polyfills para pruebas
├── package.json                     # Dependencias y scripts del proyecto
└── vite.config.js                   # Configuración de Vite, React, Tailwind e Istanbul
```

---

## Requisitos previos e instalación

- **Node.js** (v20 o superior recomendado) y **npm**.

1. Clona o ubica el proyecto en tu equipo y entra al directorio raíz:

   ```bash
   cd lecturas-para-todos-app
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

> **Nota para Windows PowerShell:** Si la política de ejecución de scripts restringe `npm` (`npm.ps1`), puedes ejecutar los mismos comandos usando `npm.cmd` (por ejemplo, `npm.cmd run dev` o `npm.cmd run test:coverage`).

---

## Cómo ejecutar la aplicación

- **Servidor de desarrollo** (inicia Vite con MSW activo en `http://localhost:5173`):

  ```bash
  npm run dev
  ```

- **Compilación para producción** (genera el bundle en `dist/`):

  ```bash
  npm run build
  ```

- **Previsualizar el build de producción**:

  ```bash
  npm run preview
  ```

- **Verificar reglas de linter (ESLint)**:

  ```bash
  npm run lint
  ```

---

## Ejecución de pruebas

### 1. Pruebas unitarias y de integración (Jest + React Testing Library)

La suite de Jest incluye:
- **Pruebas unitarias**:
  - Datos y lógica de negocio mock (`src/mocks/data.test.js`)
  - Cliente de servicios REST y GraphQL (`src/services/libraryApi.test.js`)
  - Slices, thunks y selectores de Redux (`src/store/catalogSlice.test.js`, `src/store/loansSlice.test.js`)
  - Componentes de interfaz (`BookCard.test.jsx`, `BookDetailModal.test.jsx`, `GenreFilter.test.jsx`, `LoansTable.test.jsx`, `LoansToolbar.test.jsx`)
- **Pruebas de integración**:
  - Flujos completos por página conectando UI + Redux + rutas + MSW REST/GraphQL (`src/pages/CatalogPage.test.jsx`, `src/pages/UsersLoansPage.test.jsx`, `src/App.test.jsx`)

Comandos disponibles:

- **Ejecutar toda la suite (unitarias + integración)**:

  ```bash
  npm test
  ```

- **Ejecutar toda la suite con reporte de cobertura** (genera el reporte en `coverage/` y valida el umbral mínimo del **70%**):

  ```bash
  npm run test:coverage
  ```

- **Ejecutar únicamente pruebas unitarias** (componentes, store, servicios y datos mock):

  ```bash
  npx jest src/components src/store src/services src/mocks
  ```

- **Ejecutar únicamente pruebas de integración** (páginas y enrutamiento completo con MSW):

  ```bash
  npx jest src/pages src/App.test.jsx
  ```

### 2. Pruebas End-to-End / E2E (Cypress)

La suite E2E en `cypress/e2e/library.cy.js` verifica en un navegador real:
1. Acceso directo sin login y cumplimiento de reglas de solo lectura.
2. Filtrado por género literario vía REST y restricción máxima de 10 libros por género.
3. Búsqueda en el catálogo activo y apertura/cierre del modal de detalle.
4. Navegación desde el lector en una tarjeta del catálogo hacia `/usuarios` pre-filtrado y limpieza de filtros.
5. Consulta de préstamos vía GraphQL, KPIs, filtro de próximas devoluciones, búsqueda por ISBN/texto y ordenamiento.
6. Redirección de rutas desconocidas hacia `/` y comportamiento en viewport móvil (`375x812`).

Comandos disponibles:

- **Ejecución automatizada completa con cobertura E2E** (inicia Vite en `http://localhost:5173`, espera a que esté disponible, corre Cypress en modo headless y genera el reporte en `coverage-e2e/` validando el umbral mínimo del **50%**):

  ```bash
  npm run coverage:e2e
  ```

- **Ejecutar Cypress en modo interactivo** (requiere tener corriendo `npm run dev` en otra terminal):

  ```bash
  npm run cy:open
  ```

- **Ejecutar Cypress en modo headless contra un servidor ya iniciado** (requiere `npm run dev` activo en `http://localhost:5173`):

  ```bash
  npm run cy:run
  ```

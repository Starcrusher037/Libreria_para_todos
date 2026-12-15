import { render } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { setupStore } from '../store/store.js'

export function renderWithProviders(
  ui,
  {
    preloadedState,
    store = setupStore(preloadedState),
    route = '/',
    withRouter = true,
    ...renderOptions
  } = {}
) {
  function Wrapper({ children }) {
    const content = withRouter ? (
      <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
    ) : (
      children
    )
    return <Provider store={store}>{content}</Provider>
  }

  return {
    store,
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
  }
}

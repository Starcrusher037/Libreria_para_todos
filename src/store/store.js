import { combineReducers, configureStore } from '@reduxjs/toolkit'
import catalogReducer from './catalogSlice.js'
import loansReducer from './loansSlice.js'

const rootReducer = combineReducers({
  catalog: catalogReducer,
  loans: loansReducer,
})

export function setupStore(preloadedState) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
  })
}

export const store = setupStore()

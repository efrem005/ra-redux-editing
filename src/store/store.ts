import { combineReducers, legacy_createStore as createStore, applyMiddleware } from 'redux'
import { formReducer } from './form/formReducer'
import { servicesReducer } from './services/servicesReducer'
import { deleteConfirmationReducer } from './deleteConfirmation/deleteConfirmationReducer'
import { sortReducer } from './sort/sortReducer'
import { localStorageMiddleware, loadFromLocalStorage } from './localStorageMiddleware'

const rootReducer = combineReducers({
  services: servicesReducer,
  form: formReducer,
  deleteConfirmation: deleteConfirmationReducer,
  sort: sortReducer,
})

// Загружаем данные из localStorage
const getPreloadedState = () => {
  const stored = loadFromLocalStorage()
  if (stored) {
    return {
      services: { items: stored.services },
      sort: { option: stored.sortOption },
    }
  }
  return undefined
}

// Создаем store
// Примечание: `as any` используется из-за ограничения TypeScript с combineReducers для решения этой задачи нужен Redux Toolkit
const store = createStore(rootReducer, getPreloadedState() as any, applyMiddleware(localStorageMiddleware))

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export { store }

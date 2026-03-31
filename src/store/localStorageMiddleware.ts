import type { Middleware } from 'redux'
import type { Service, SortOption } from '../types/types'


interface MiddlewareState {
  services: { items: Service[] }
  sort: { option: SortOption }
}

const STORAGE_KEY = 'services-data'

export const localStorageMiddleware: Middleware = (store) => (next) => (action) => {
  // Вызываем следующий reducer
  const result = next(action)

  // Получаем обновленное состояние
  const state = store.getState() as MiddlewareState

  // Сохраняем услуги и настройку сортировки в localStorage
  const dataToSave = {
    services: state.services.items,
    sortOption: state.sort.option,
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave))
  } catch (error) {
    console.error('Failed to save to localStorage:', error)
  }

  return result
}

// Функция для загрузки данных из localStorage
export function loadFromLocalStorage() {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY)
    if (storedData) {
      const parsed = JSON.parse(storedData)
      return {
        services: parsed.services || [],
        sortOption: parsed.sortOption || 'name-asc',
      }
    }
  } catch (error) {
    console.error('Failed to load from localStorage:', error)
  }
  return null
}

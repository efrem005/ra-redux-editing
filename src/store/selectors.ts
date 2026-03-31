import { createSelector } from 'reselect'
import type { RootState } from './store'

// Базовые селекторы
const selectServicesState = (state: RootState) => state.services
const selectSortState = (state: RootState) => state.sort

export const selectAllServices = createSelector(
  [selectServicesState],
  (services) => services.items
)

export const selectSortOption = createSelector(
  [selectSortState],
  (sort) => sort.option
)

// Селектор для отсортированных услуг
export const selectSortedServices = createSelector(
  [selectAllServices, selectSortOption],
  (services, sortOption) => {
    return [...services].sort((a, b) => {
      switch (sortOption) {
        case 'name-asc':
          return a.name.localeCompare(b.name)
        case 'name-desc':
          return b.name.localeCompare(a.name)
        case 'price-asc':
          return a.price - b.price
        case 'price-desc':
          return b.price - a.price
        default:
          return 0
      }
    })
  }
)

// Селектор для количества услуг
export const selectServicesCount = createSelector(
  [selectAllServices],
  (services) => services.length
)

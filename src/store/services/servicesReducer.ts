import type { ServicesState } from '../../types/types'
import {
  ADD_SERVICE,
  DELETE_SERVICE,
  UPDATE_SERVICE,
  type ServicesActions,
} from './servicesActions'

const initialState: ServicesState = {
  items: [],
}

export function servicesReducer(
  state: ServicesState = initialState,
  action: ServicesActions
): ServicesState {
  switch (action.type) {
    case ADD_SERVICE:
      return {
        ...state,
        items: [...state.items, action.payload],
      }
    case UPDATE_SERVICE:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id ? action.payload : item
        ),
      }
    case DELETE_SERVICE:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      }
    default:
      return state
  }
}

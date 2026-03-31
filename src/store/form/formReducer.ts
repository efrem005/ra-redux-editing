import type { FormState } from '../../types/types'
import {
  CANCEL_EDITING,
  CLEAR_FORM,
  SET_FORM_ERRORS,
  SET_FORM_FIELD,
  SET_VALIDATION_ERROR,
  START_EDITING,
  type FormActions,
} from './formActions'

const initialState: FormState = {
  name: '',
  price: '',
  editingId: null,
  errors: {},
}

export function formReducer(state: FormState = initialState, action: FormActions): FormState {
  switch (action.type) {
    case SET_FORM_FIELD: {
      const newState = {
        ...state,
        [action.payload.field]: action.payload.value,
      }
      // Очищаем ошибку при изменении поля
      if (newState.errors[action.payload.field]) {
        newState.errors = { ...newState.errors, [action.payload.field]: undefined }
      }
      return newState
    }
    case START_EDITING:
      return {
        ...state,
        name: action.payload.name,
        price: action.payload.price.toString(),
        editingId: action.payload.id,
        errors: {},
      }
    case CANCEL_EDITING:
      return {
        ...state,
        name: '',
        price: '',
        editingId: null,
        errors: {},
      }
    case CLEAR_FORM:
      return {
        ...state,
        name: '',
        price: '',
        editingId: null,
        errors: {},
      }
    case SET_VALIDATION_ERROR:
      return {
        ...state,
        errors: {
          ...state.errors,
          [action.payload.field]: action.payload.error,
        },
      }
    case SET_FORM_ERRORS:
      return {
        ...state,
        errors: action.payload,
      }
    default:
      return state
  }
}

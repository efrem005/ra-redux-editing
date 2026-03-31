import {
  SET_DELETE_CONFIRMATION,
  CLEAR_DELETE_CONFIRMATION,
  type DeleteConfirmationActions,
} from './deleteConfirmationActions';

export interface DeleteConfirmationState {
  isOpen: boolean;
  serviceId: string | null;
  serviceName: string | null;
}

const initialState: DeleteConfirmationState = {
  isOpen: false,
  serviceId: null,
  serviceName: null,
};

export function deleteConfirmationReducer(
  state: DeleteConfirmationState = initialState,
  action: DeleteConfirmationActions
): DeleteConfirmationState {
  switch (action.type) {
    case SET_DELETE_CONFIRMATION:
      return {
        ...state,
        isOpen: true,
        serviceId: action.payload.id,
        serviceName: action.payload.name,
      };
    case CLEAR_DELETE_CONFIRMATION:
      return {
        ...state,
        isOpen: false,
        serviceId: null,
        serviceName: null,
      };
    default:
      return state;
  }
}

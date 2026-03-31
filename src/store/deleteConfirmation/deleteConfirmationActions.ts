export const SET_DELETE_CONFIRMATION = 'SET_DELETE_CONFIRMATION';
export const CLEAR_DELETE_CONFIRMATION = 'CLEAR_DELETE_CONFIRMATION';

export interface SetDeleteConfirmationAction {
  type: typeof SET_DELETE_CONFIRMATION;
  payload: { id: string; name: string };
}

export interface ClearDeleteConfirmationAction {
  type: typeof CLEAR_DELETE_CONFIRMATION;
}

export type DeleteConfirmationActions = SetDeleteConfirmationAction | ClearDeleteConfirmationAction;

export const setDeleteConfirmation = (id: string, name: string): SetDeleteConfirmationAction => ({
  type: SET_DELETE_CONFIRMATION,
  payload: { id, name },
});

export const clearDeleteConfirmation = (): ClearDeleteConfirmationAction => ({
  type: CLEAR_DELETE_CONFIRMATION,
});

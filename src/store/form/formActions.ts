export const SET_FORM_FIELD = 'SET_FORM_FIELD';
export const START_EDITING = 'START_EDITING';
export const CANCEL_EDITING = 'CANCEL_EDITING';
export const CLEAR_FORM = 'CLEAR_FORM';
export const SET_VALIDATION_ERROR = 'SET_VALIDATION_ERROR';
export const SET_FORM_ERRORS = 'SET_FORM_ERRORS';

export interface SetFormFieldAction {
  type: typeof SET_FORM_FIELD;
  payload: { field: 'name' | 'price'; value: string };
}

export interface StartEditingAction {
  type: typeof START_EDITING;
  payload: { id: string; name: string; price: number };
}

export interface CancelEditingAction {
  type: typeof CANCEL_EDITING;
}

export interface ClearFormAction {
  type: typeof CLEAR_FORM;
}

export interface SetValidationErrorAction {
  type: typeof SET_VALIDATION_ERROR;
  payload: { field: 'name' | 'price'; error: string };
}

export interface SetFormErrorsAction {
  type: typeof SET_FORM_ERRORS;
  payload: { name?: string; price?: string };
}

export type FormActions =
  | SetFormFieldAction
  | StartEditingAction
  | CancelEditingAction
  | ClearFormAction
  | SetValidationErrorAction
  | SetFormErrorsAction;

// Action creators
export const setFormField = (field: 'name' | 'price', value: string): SetFormFieldAction => ({
  type: SET_FORM_FIELD,
  payload: { field, value },
});

export const startEditing = (data: {
  id: string;
  name: string;
  price: number;
}): StartEditingAction => ({
  type: START_EDITING,
  payload: data,
});

export const cancelEditing = (): CancelEditingAction => ({
  type: CANCEL_EDITING,
});

export const clearForm = (): ClearFormAction => ({
  type: CLEAR_FORM,
});

export const setValidationError = (
  field: 'name' | 'price',
  error: string
): SetValidationErrorAction => ({
  type: SET_VALIDATION_ERROR,
  payload: { field, error },
});

export const setFormErrors = (errors: {
  name?: string;
  price?: string;
}): SetFormErrorsAction => ({
  type: SET_FORM_ERRORS,
  payload: errors,
});

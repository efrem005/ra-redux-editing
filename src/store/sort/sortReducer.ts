import { SET_SORT_OPTION, type SortActions, type SortOption } from './sortActions';

export interface SortState {
  option: SortOption;
}

const initialState: SortState = {
  option: 'name-asc',
};

export function sortReducer(state: SortState = initialState, action: SortActions): SortState {
  switch (action.type) {
    case SET_SORT_OPTION:
      return {
        ...state,
        option: action.payload,
      };
    default:
      return state;
  }
}

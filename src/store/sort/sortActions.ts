export const SET_SORT_OPTION = 'SET_SORT_OPTION';

export type SortOption = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc';

export interface SetSortOptionAction {
  type: typeof SET_SORT_OPTION;
  payload: SortOption;
}

export type SortActions = SetSortOptionAction;

export const setSortOption = (option: SortOption): SetSortOptionAction => ({
  type: SET_SORT_OPTION,
  payload: option,
});

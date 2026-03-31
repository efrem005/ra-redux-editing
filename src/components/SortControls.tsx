import { useAppSelector } from '../store/hooks'
import { setSortOption, type SortOption } from '../store/sort/sortActions'
import { selectSortOption } from '../store/selectors'
import { useAppDispatch } from '../store/hooks'

export function SortControls() {
  const dispatch = useAppDispatch()
  const sortOption = useAppSelector(selectSortOption)

  const handleSortChange = (option: SortOption) => {
    dispatch(setSortOption(option))
  }

  return (
    <div className="sort-controls">
      <label htmlFor="sort-select">Сортировать по: </label>
      <select
        id="sort-select"
        value={sortOption}
        onChange={(e) => handleSortChange(e.target.value as SortOption)}
      >
        <option value="name-asc">Названию (А-Я)</option>
        <option value="name-desc">Названию (Я-А)</option>
        <option value="price-asc">Цене (возрастание)</option>
        <option value="price-desc">Цене (убывание)</option>
      </select>
    </div>
  )
}

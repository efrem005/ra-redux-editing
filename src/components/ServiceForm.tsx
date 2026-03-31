import { nanoid } from 'nanoid'
import {
  cancelEditing,
  clearForm,
  setFormErrors,
  setFormField,
} from '../store/form/formActions'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { addService, updateService } from '../store/services/servicesActions'
import type { RootState } from '../store/store'
import type { Service } from '../types/types'
import { validateForm } from '../utils/validateForm'

export function ServiceForm() {
  const dispatch = useAppDispatch()
  const { name, price, editingId, errors } = useAppSelector((state: RootState) => state.form)
  const services = useAppSelector((state: RootState) => state.services.items)

  const editingService = editingId ? services.find((s: Service) => s.id === editingId) : null

  const handleSubmit = () => {
    const validationErrors = validateForm(name, price)

    if (Object.keys(validationErrors).length > 0) {
      dispatch(setFormErrors(validationErrors))
      return
    }

    if (editingId) {
      // Режим редактирования
      dispatch(
        updateService({
          id: editingId,
          name: name.trim(),
          price: Number(price),
        })
      )
      dispatch(clearForm())
    } else {
      // Режим добавления
      dispatch(
        addService({
          id: nanoid(),
          name: name.trim(),
          price: Number(price),
        })
      )
      dispatch(clearForm())
    }
  }

  const handleCancel = () => {
    dispatch(cancelEditing())
  }

  return (
    <div className="service-form">
      <h2>{editingId ? 'Редактирование услуги' : 'Добавление услуги'}</h2>

      {editingId && editingService && (
        <p className="editing-info">
          Редактируется: <strong>{editingService.name}</strong>
        </p>
      )}

      <div className="form-group">
        <label htmlFor="name">Название услуги</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => dispatch(setFormField('name', e.target.value))}
          placeholder="Введите название услуги"
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="price">Цена</label>
        <input
          id="price"
          type="number"
          value={price}
          onChange={(e) => dispatch(setFormField('price', e.target.value))}
          placeholder="Введите цену"
          min="0"
          step="0.10"
        />
        {errors.price && <span className="error">{errors.price}</span>}
      </div>

      <div className="form-actions">
        <button onClick={handleSubmit} className="btn-save">
          {editingId ? 'Обновить' : 'Сохранить'}
        </button>
        {editingId && (
          <button onClick={handleCancel} className="btn-cancel">
            Cancel
          </button>
        )}
      </div>
    </div>
  )
}

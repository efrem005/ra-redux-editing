import { startEditing } from '../store/form/formActions'
import { setDeleteConfirmation } from '../store/deleteConfirmation/deleteConfirmationActions'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { SortControls } from './SortControls'
import { selectSortedServices, selectServicesCount } from '../store/selectors'
import type { Service } from '../types/types'

export function ServiceList() {
  const dispatch = useAppDispatch()
  const sortedServices = useAppSelector(selectSortedServices)
  const servicesCount = useAppSelector(selectServicesCount)
  const editingId = useAppSelector((state) => state.form.editingId)

  const handleEdit = (service: Service) => {
    dispatch(
      startEditing({
        id: service.id,
        name: service.name,
        price: service.price,
      })
    )
  }

  const handleDelete = (service: Service) => {
    dispatch(setDeleteConfirmation(service.id, service.name))
  }

  if (servicesCount === 0) {
    return (
      <div className="service-list">
        <h2>Список услуг</h2>
        <p className="empty-message">Список услуг пуст. Добавьте первую услугу!</p>
      </div>
    )
  }

  return (
    <div className="service-list">
      <h2>Список услуг</h2>
      <p className="total-count">Всего услуг: <strong>{servicesCount}</strong></p>

      <SortControls />

      <ul className="services">
        {sortedServices.map((service: Service) => (
          <li key={service.id} className={`service-item ${editingId === service.id ? 'editing' : ''}`}>
            <div className="service-info">
              <span className="service-name">{service.name}</span>
              <span className="service-price">{service.price.toFixed(2)} ₽</span>
            </div>
            <div className="service-actions">
              <button
                onClick={() => handleEdit(service)}
                className="btn-edit"
                title="Редактировать"
              >
                Редактировать
              </button>
              <button
                onClick={() => handleDelete(service)}
                className="btn-delete"
                title="Удалить"
              >
                ✕
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

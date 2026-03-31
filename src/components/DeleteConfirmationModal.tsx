import type { MouseEvent } from 'react'
import { clearDeleteConfirmation } from '../store/deleteConfirmation/deleteConfirmationActions'
import { clearForm } from '../store/form/formActions'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { deleteService } from '../store/services/servicesActions'
import type { RootState } from '../store/store'

export function DeleteConfirmationModal() {
  const dispatch = useAppDispatch()
  const { isOpen, serviceName, serviceId } = useAppSelector(
    (state: RootState) => state.deleteConfirmation
  )
  const editingId = useAppSelector((state: RootState) => state.form.editingId)

  if (!isOpen) return null

  const handleConfirm = () => {
    if (serviceId) {
      dispatch(deleteService(serviceId))

      if (editingId === serviceId) {
        dispatch(clearForm())
      }
    }
    dispatch(clearDeleteConfirmation())
  }

  const handleCancel = () => {
    dispatch(clearDeleteConfirmation())
  }

  const handleOverlayClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleCancel()
    }
  }

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <h3>Подтверждение удаления</h3>
        <p>
          Вы действительно хотите удалить услугу
          <strong>{serviceName}</strong>?
        </p>
        <div className="modal-actions">
          <button onClick={handleConfirm} className="btn-delete-confirm">
            Удалить
          </button>
          <button onClick={handleCancel} className="btn-cancel-confirm">
            Отмена
          </button>
        </div>
      </div>
    </div>
  )
}

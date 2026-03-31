import type { Service } from '../../types/types'

export const ADD_SERVICE = 'ADD_SERVICE'
export const UPDATE_SERVICE = 'UPDATE_SERVICE'
export const DELETE_SERVICE = 'DELETE_SERVICE'

export interface AddServiceAction {
  type: typeof ADD_SERVICE
  payload: Service
}

export interface UpdateServiceAction {
  type: typeof UPDATE_SERVICE
  payload: Service
}

export interface DeleteServiceAction {
  type: typeof DELETE_SERVICE
  payload: string
}

export type ServicesActions = AddServiceAction | UpdateServiceAction | DeleteServiceAction

// Action creators
export const addService = (service: Service): AddServiceAction => ({
  type: ADD_SERVICE,
  payload: service,
})

export const updateService = (service: Service): UpdateServiceAction => ({
  type: UPDATE_SERVICE,
  payload: service,
})

export const deleteService = (id: string): DeleteServiceAction => ({
  type: DELETE_SERVICE,
  payload: id,
})

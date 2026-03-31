export interface Service {
  id: string;
  name: string;
  price: number;
}

export interface ServicesState {
  items: Service[];
}

export interface FormState {
  name: string;
  price: string;
  editingId: string | null;
  errors: {
    name?: string;
    price?: string;
  };
}

export interface DeleteConfirmationState {
  isOpen: boolean;
  serviceId: string | null;
  serviceName: string | null;
}

export type SortOption = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc';

export interface SortState {
  option: SortOption;
}

export interface RootState {
  services: ServicesState;
  form: FormState;
  deleteConfirmation: DeleteConfirmationState;
  sort: SortState;
}

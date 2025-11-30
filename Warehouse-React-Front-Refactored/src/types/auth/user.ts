export interface User {
  id?: number;
  email: string;
  first_name: string;
  last_name?: string;
  phone_number?: string;
  application_prefix?: string;
  roles?: string[];
  role_id?: number;
  store_id?: number;
  stores?: number[]; // Array of store IDs the user has access to
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
  details?: any;
}

export const EMPTY_USER: User = {
  id: undefined,
  email: '',
  first_name: '',
  last_name: '',
  phone_number: '',
  application_prefix: undefined
};
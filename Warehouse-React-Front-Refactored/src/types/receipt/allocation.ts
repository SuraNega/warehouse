export interface Allocation {
  id?: number
  receipt_id: number
  item_id: number
  allocated_quantity: number
  allocated_location: string
  status: 'pending' | 'allocated' | 'completed'
  allocated_by: number
  allocated_at: string
  created_at: string
  updated_at: string
}

export const EMPTY_ALLOCATION: Allocation = {
  receipt_id: 0,
  item_id: 0,
  allocated_quantity: 0,
  allocated_location: '',
  status: 'pending',
  allocated_by: 0,
  allocated_at: '',
  created_at: '',
  updated_at: ''
}
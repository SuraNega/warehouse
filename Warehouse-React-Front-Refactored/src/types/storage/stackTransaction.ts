export interface StackTransaction {
  id: number | null;
  source_id: number | null;
  destination_id: number | null;
  transaction_date: string;
  quantity: number | null;
  unit_id: number | null;
  status: string;
}

export const EMPTY_STACK_TRANSACTION: StackTransaction = {
  id: null,
  source_id: null,
  destination_id: null,
  transaction_date: '',
  quantity: null,
  unit_id: null,
  status: ''
}
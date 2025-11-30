export interface ReceiptTransaction {
  id: number | null;
  receipt_number: string;
  receipt_id: number | null;
  destination_id: number | null;
  transaction_date: string;
  quantity: number | null;
  unit_id?: number | null;
  unit_abbreviation?: string;
  status: string;
  receipt_authorization_id?: number | null;
}

export const EMPTY_RECEIPT_TRANSACTION: ReceiptTransaction = {
  id: null,
  receipt_number: '',
  receipt_id: null,
  destination_id: null,
  transaction_date: '',
  quantity: null,
  status: ''
}
export interface DispatchTransaction {
  id?: number;
  reference_no: string;
  source_id: number;
  dispatch_authorization_id: number;
  transaction_date: string;
  quantity: number;
  unit_id?: number;
  unit_abbreviation?: string;
  status?: string;
  remark?: string;
}

export const EMPTY_DISPATCH_TRANSACTION: DispatchTransaction = {
  id: undefined,
  reference_no: '',
  source_id: 0,
  dispatch_authorization_id: 0,
  transaction_date: '',
  quantity: 0,
};
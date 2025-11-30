export interface Receipt {
  id?: number
  receipt_authorization_id: number
  commodity_status: string
  commodity_grade?: string
  quantity: number
  remark?: string
  unit_id: number
  unit_abbreviation: string
  reference_no: string
}

export const EMPTY_RECEIPT: Receipt = {
  receipt_authorization_id: 0,
  commodity_status: '',
  commodity_grade: '',
  quantity: 0,
  remark: '',
  unit_id: 0,
  unit_abbreviation: '',
  reference_no: ''
}
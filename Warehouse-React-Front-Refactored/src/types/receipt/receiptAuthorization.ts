export interface ReceiptAuthorization {
  id: number
  dispatch_id: number
  dispatch_reference_no: string
  store_id: number
  store_name: string
  quantity: number
  received_quantity: number
  remark?: string
  status: string
  authorized_by_id: number
  authorizer_full_name: string
  auth_details?: string
  plate_no: string
  driver_name: string
  dispatch_status: string
  unit_id: number
  unit_abbreviation: string
  driver_confirmed: boolean
}
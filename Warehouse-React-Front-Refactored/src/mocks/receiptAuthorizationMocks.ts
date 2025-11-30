import type { ReceiptAuthorization } from '../types/receipt/receiptAuthorization'

export const mockReceiptAuthorizations: ReceiptAuthorization[] = [
  {
    id: 1,
    dispatch_id: 1,
    dispatch_reference_no: 'DISP-001',
    store_id: 1,
    store_name: 'Main Warehouse',
    quantity: 1000,
    received_quantity: 950,
    remark: 'Authorized for receipt',
    status: 'Authorized',
    authorized_by_id: 1,
    authorizer_full_name: 'John Doe',
    auth_details: 'Details here',
    plate_no: 'ABC-123',
    driver_name: 'Driver One',
    dispatch_status: 'Started',
    unit_id: 1,
    unit_abbreviation: 'kg',
    driver_confirmed: true
  },
  {
    id: 2,
    dispatch_id: 2,
    dispatch_reference_no: 'DISP-002',
    store_id: 2,
    store_name: 'Branch Warehouse',
    quantity: 500,
    received_quantity: 500,
    remark: 'Complete receipt',
    status: 'Confirmed',
    authorized_by_id: 2,
    authorizer_full_name: 'Jane Smith',
    auth_details: 'All good',
    plate_no: 'XYZ-456',
    driver_name: 'Driver Two',
    dispatch_status: 'Completed',
    unit_id: 1,
    unit_abbreviation: 'kg',
    driver_confirmed: true
  }
]
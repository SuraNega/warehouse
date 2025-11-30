export interface Dispatch {
  id?: number;
  reference_no?: string;
  dispatch_plan_item_id: number;
  transporter_id?: number;
  transporter_name?: string;
  plate_no?: string;
  driver_name?: string;
  driver_phone?: string;
  quantity: number;
  commodity_status?: string;
  remark?: string;
  prepared_by_id?: number;
  dispatch_status?: string;
}

export const EMPTY_DISPATCH: Dispatch = {
  id: undefined,
  reference_no: '',
  dispatch_plan_item_id: 0,
  transporter_id: undefined,
  plate_no: 'SUP-PLATE-NO',
  driver_name: 'SUP-DRIVER-NAME',
  driver_phone: '0912323232',
  quantity: 0,
  commodity_status: 'Good',
  remark: '',
  prepared_by_id: undefined,
  dispatch_status: '',
};
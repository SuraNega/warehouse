export interface GinFormData {
  receipt_no: string;
  department?: string;
  account_no?: string;
  wt_bridge_ticket_no?: string;
  container_type: string;
  no_of_containers: string;
  gross: string;
  net?: string;
  license_no: string;
  driver_region: string;
  driver_woreda: string;
  driver_kebele?: string;
  driver_house_no?: string;
  driver_id_no: string;
}

export const EMPTY_GIN_FORM: GinFormData = {
  receipt_no: '',
  department: '',
  account_no: '',
  wt_bridge_ticket_no: '',
  container_type: '',
  no_of_containers: '',
  gross: '',
  net: '',
  license_no: '',
  driver_region: '',
  driver_woreda: '',
  driver_kebele: '',
  driver_house_no: '',
  driver_id_no: '',
};
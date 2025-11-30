export interface DispatchPlanItem {
  id?: number;
  commodity_id: number;
  dispatch_plan_id: number;
  destination_id: number;
  source_id: number;
  quantity: number;
  destination_location_type?: string;
  source_location_type?: string;
  destination_name?: string;
  source_name?: string;
  commodity_status?: string;
}

export const EMPTY_DISPATCH_PLAN_ITEM: DispatchPlanItem = {
  id: undefined,
  commodity_id: 0,
  dispatch_plan_id: 0,
  destination_id: 0,
  source_id: 0,
  quantity: 0,
  destination_location_type: '',
  source_location_type: '',
  destination_name: '',
  source_name: '',
  commodity_status: '',
};
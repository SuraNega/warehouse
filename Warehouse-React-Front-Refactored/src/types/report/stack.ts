export interface Stack {
  id?: number;
  code: string;
  length: number;
  width: number;
  height: number;
  start_x: number;
  start_y: number;
  commodity_id: number;
  store_id: number;
  commodity_status?: string;
  stack_status?: string;
  quantity: number;
  unit_id?: number;
  unit_abbreviation?: string;
}

export const EMPTY_STACK: Stack = {
  id: undefined,
  code: '',
  length: 0,
  width: 0,
  height: 0,
  start_x: 0,
  start_y: 0,
  commodity_id: 0,
  store_id: 0,
  commodity_status: '',
  stack_status: '',
  quantity: 0,
};
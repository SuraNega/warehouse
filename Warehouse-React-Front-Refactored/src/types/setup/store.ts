export interface Store {
  id?: number;
  name: string;
  code?: string;
  store_keeper_name: string;
  store_keeper_phone: string;
  length: number;
  width: number;
  height: number;
  temporary?: boolean;
  has_gangway: boolean;
  gangway_length?: number;
  gangway_width?: number;
  gangway_corner_dist?: number;
  warehouse_id: number;
  stacks?: any[];
}

export const EMPTY_STORE: Store = {
  id: undefined,
  name: '',
  code: '',
  store_keeper_name: '',
  store_keeper_phone: '',
  length: 0,
  width: 0,
  height: 0,
  has_gangway: false,
  warehouse_id: 0,
  stacks: [],
  temporary: false
};
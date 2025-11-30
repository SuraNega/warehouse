export interface Location {
  id?: number;
  name: string;
  description: string;
  location_type: string;
  parent_id?: number;
  code?: string;
  parent_name?: string;
}

export const EMPTY_LOCATION: Location = {
  id: undefined,
  name: '',
  description: '',
  location_type: '',
  parent_id: undefined,
  code: '',
  parent_name: ''
};

export const LOCATION_TYPES = [
  'Region',
  'Zone',
  'Woreda',
  'Fdp',
  'Kebele',
  'Hub',
  'Warehouse'
];

export const LOCATION_TYPES_OBJ = {
  REGION: 'Region',
  ZONE: 'Zone',
  WOREDA: 'Woreda',
  FDP: 'Fdp',
  KEBELE: 'Kebele',
  HUB: 'Hub',
  WAREHOUSE: 'Warehouse'
};
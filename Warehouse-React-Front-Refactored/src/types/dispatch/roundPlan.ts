export interface RoundPlan {
  id: number;
  reference_no: string;
  program_code?: string;
  region_name?: string;
  rounds?: number;
  plan_reference_no?: string;
  status?: string;
  no_of_days?: number;
  month?: number;
  plan_id?: number;
}

export const EMPTY_ROUND_PLAN: RoundPlan = {
  id: 0,
  reference_no: '',
  program_code: '',
  region_name: '',
  rounds: 0,
  plan_reference_no: '',
  status: '',
  no_of_days: 0,
  month: 0,
  plan_id: 0,
};
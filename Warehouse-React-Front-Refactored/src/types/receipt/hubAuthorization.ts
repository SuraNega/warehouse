export interface HubAuthorization {
    id: number | null
    dispatch_plan_item_id: number | null
    store_id: number | null
    store_name?: string
    quantity: number | null
    unit_abbreviation?: string
    authorized_by_id?: number | null
    authorization_type?: string
}

export interface AllocationItem {
    id: number
    reference_no: string
    quantity: number
    unit_abbreviation: string
    commodity_status: string
    status: string
    source_id?: number
    destination_id?: number
}

export interface AuthorizationType {
    name: string
    value: 'source' | 'destination'
}

export const EMPTY_HUB_AUTHORIZATION: HubAuthorization = {
    id: null,
    dispatch_plan_item_id: null,
    store_id: null,
    quantity: null,
    authorization_type: ''
}

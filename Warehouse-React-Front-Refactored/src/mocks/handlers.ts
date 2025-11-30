import { http, HttpResponse } from 'msw'
import { mockReceipts } from './receiptMocks'
import { mockReceiptAuthorizations } from './receiptAuthorizationMocks'
import type { Receipt } from '../types/receipt/receipt'

// Mock API handlers
export const handlers = [
  // Auth handlers
  http.post('/api/auth/login', async ({ request }) => {
    const body = await request.json() as { email: string; password: string }
    if (body.email === 'admin@example.com') {
      return HttpResponse.json({
        user: { id: 1, email: body.email, role_id: 1 },
        token: 'mock-jwt-token'
      })
    }
    if (body.email === 'storekeeper@cats.com') {
      return HttpResponse.json({
        user: { id: 3, email: body.email, role_id: 3 },
        token: 'mock-jwt-token'
      })
    }
    return HttpResponse.json({ error: 'Invalid credentials' }, { status: 401 })
  }),

  // Role handlers
  http.get('/api/roles', () => {
    return HttpResponse.json([
      { id: 1, name: 'Admin' },
      { id: 2, name: 'Manager' },
      { id: 3, name: 'Store Keeper' },
      { id: 4, name: 'Operator' }
    ])
  }),

  http.post('/api/roles', async ({ request }) => {
    const body = await request.json() as { name: string }
    return HttpResponse.json({
      id: Date.now(),
      name: body.name
    })
  }),

  // Receipt handlers
  http.get('/api/receipts', () => {
    return HttpResponse.json(mockReceipts)
  }),

  http.post('/api/receipts', async ({ request }) => {
    const body = await request.json() as Omit<Receipt, 'id'>
    const newReceipt: Receipt = {
      id: Date.now(),
      receipt_authorization_id: body.receipt_authorization_id,
      commodity_status: body.commodity_status,
      commodity_grade: body.commodity_grade || '',
      quantity: body.quantity,
      remark: body.remark || '',
      unit_id: body.unit_id,
      unit_abbreviation: body.unit_abbreviation,
      reference_no: body.reference_no
    }
    mockReceipts.push(newReceipt)
    return HttpResponse.json(newReceipt, { status: 201 })
  }),

  http.get('/api/receipt_authorizations', () => {
    return HttpResponse.json(mockReceiptAuthorizations)
  }),

  // Storage handlers
  http.get('/api/locations', () => {
    return HttpResponse.json([
      { id: 1, name: 'Aisle A-01', zone: 'Zone A', capacity: 2000, current_stock: { 1: 500, 2: 300 } },
      { id: 2, name: 'Aisle B-02', zone: 'Zone B', capacity: 1500, current_stock: { 1: 200, 3: 400 } },
      { id: 3, name: 'Aisle C-03', zone: 'Zone C', capacity: 1800, current_stock: { 2: 150, 3: 600 } }
    ])
  }),

  http.get('/api/commodities', () => {
    return HttpResponse.json([
      { id: 1, name: 'Rice', unit: 'kg', current_stock: 1000 },
      { id: 2, name: 'Wheat', unit: 'kg', current_stock: 800 },
      { id: 3, name: 'Maize', unit: 'kg', current_stock: 1200 },
      { id: 4, name: 'Beans', unit: 'kg', current_stock: 500 }
    ])
  }),

  http.get('/api/stack-transactions', () => {
    return HttpResponse.json([
      {
        id: 1,
        source_location_id: 1,
        destination_location_id: 2,
        commodity_id: 1,
        quantity: 100,
        reason: 'Rebalancing stock',
        transaction_date: '2024-01-15',
        performed_by: 'Store Keeper'
      }
    ])
  }),

  http.post('/api/stack-transactions', async ({ request }) => {
    const body = await request.json()
    const newTransaction = {
      id: Date.now(),
      ...body
    }
    return HttpResponse.json(newTransaction, { status: 201 })
  }),

  http.get('/api/inventory-adjustments', () => {
    return HttpResponse.json([
      {
        id: 1,
        commodity_id: 1,
        location_id: 1,
        adjustment_type: 'add',
        quantity: 50,
        reason: 'Stock count correction',
        adjustment_date: '2024-01-15',
        performed_by: 'Store Keeper'
      }
    ])
  }),

  http.post('/api/inventory-adjustments', async ({ request }) => {
    const body = await request.json()
    const newAdjustment = {
      id: Date.now(),
      ...body
    }
    return HttpResponse.json(newAdjustment, { status: 201 })
  }),

  // Dispatch handlers
  http.post('/cats_core/round_plans/filter', () => {
    return HttpResponse.json({
      data: [
        {
          id: 1,
          name: 'Round Plan Q1 2024',
          status: 'in_progress',
          total_beneficiaries: 150,
          total_quantity: 5000
        }
      ]
    })
  }),

  http.post('/cats_core/dispatch_plans/filter', () => {
    return HttpResponse.json({
      data: [
        {
          id: 1,
          reference_no: 'DP-001',
          request_type: 'Monthly',
          request_reference_no: 'REQ-001',
          commodity_name: 'Rice',
          quantity: 1000,
          status: 'Draft'
        }
      ]
    })
  }),

  http.post('/cats_core/dispatch_plans', async ({ request }) => {
    const body = await request.json() as { payload: any }
    const newPlan = {
      id: Date.now(),
      ...body.payload,
      status: 'Draft'
    }
    return HttpResponse.json({ data: newPlan }, { status: 201 })
  }),

  http.put('/cats_core/dispatch_plans/:id/approve', () => {
    return HttpResponse.json({
      data: {
        id: 1,
        status: 'Approved'
      }
    })
  }),

  http.get('/cats_core/dispatch_plans/:id/dispatch_plan_items', () => {
    return HttpResponse.json({
      data: [
        {
          id: 1,
          dispatch_plan_id: 1,
          commodity_id: 1,
          quantity: 500,
          location_type: 'Warehouse A'
        }
      ]
    })
  }),

  http.post('/cats_core/dispatch_plan_items', async ({ request }) => {
    const body = await request.json() as { payload: any }
    const newItem = {
      id: Date.now(),
      ...body.payload
    }
    return HttpResponse.json({ data: newItem }, { status: 201 })
  }),

  http.post('/cats_core/dispatches/filter', () => {
    return HttpResponse.json({
      data: [
        {
          id: 1,
          reference_no: 'DISP-001',
          status: 'in_transit'
        }
      ]
    })
  }),

  http.get('/cats_core/dispatches/:id/dispatch_authorizations', () => {
    return HttpResponse.json({
      data: [
        {
          id: 1,
          dispatch_id: 1,
          quantity: 500,
          authorized_by: 'Manager',
          status: 'authorized'
        }
      ]
    })
  }),

  http.post('/cats_core/dispatch_authorizations', async ({ request }) => {
    const body = await request.json() as { payload: any }
    const newAuth = {
      id: Date.now(),
      ...body.payload,
      status: 'pending'
    }
    return HttpResponse.json({ data: newAuth }, { status: 201 })
  }),

  // Add more handlers as needed
]
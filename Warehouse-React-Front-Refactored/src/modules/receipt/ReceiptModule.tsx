import { Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import { useReceipts, useCreateReceipt } from '../../hooks/useReceiptApi'
import type { Receipt } from '../../types/receipt/receipt'

// Placeholder components - to be implemented
const ReceiptList = () => {
  const { data: receipts, isLoading, error } = useReceipts()
  const createReceipt = useCreateReceipt()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<Partial<Receipt>>({
    receipt_authorization_id: 1,
    commodity_status: 'good',
    quantity: 100,
    unit_id: 1,
    reference_no: `REC-${Date.now()}`
  })

  const handleCreate = async () => {
    if (formData.receipt_authorization_id && formData.commodity_status && formData.quantity && formData.unit_id && formData.reference_no) {
      await createReceipt.mutateAsync(formData as Omit<Receipt, 'id'>)
      setShowForm(false)
      setFormData({
        receipt_authorization_id: 1,
        commodity_status: 'good',
        quantity: 100,
        unit_id: 1,
        reference_no: `REC-${Date.now()}`
      })
    }
  }

  if (isLoading) return <div>Loading receipts...</div>
  if (error) return <div>Error loading receipts: {error.message}</div>

  return (
    <div>
      <h2>Receipts</h2>
      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Create receipt'}
      </button>

      {showForm && (
        <div style={{ margin: '20px 0', padding: '20px', border: '1px solid #ccc' }}>
          <h3>Create New Receipt</h3>
          <div style={{ marginBottom: '10px' }}>
            <label>Receipt Authorization ID: </label>
            <input
              type="number"
              value={formData.receipt_authorization_id}
              onChange={(e) => setFormData({ ...formData, receipt_authorization_id: Number(e.target.value) })}
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label>Commodity Status: </label>
            <select
              value={formData.commodity_status}
              onChange={(e) => setFormData({ ...formData, commodity_status: e.target.value })}
            >
              <option value="good">Good</option>
              <option value="damaged">Damaged</option>
            </select>
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label>Quantity: </label>
            <input
              type="number"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label>Unit ID: </label>
            <input
              type="number"
              value={formData.unit_id}
              onChange={(e) => setFormData({ ...formData, unit_id: Number(e.target.value) })}
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label>Reference No: </label>
            <input
              type="text"
              value={formData.reference_no}
              onChange={(e) => setFormData({ ...formData, reference_no: e.target.value })}
            />
          </div>
          <button onClick={handleCreate} disabled={createReceipt.isPending}>
            {createReceipt.isPending ? 'Creating...' : 'Create'}
          </button>
        </div>
      )}

      {receipts && receipts.length > 0 ? (
        <ul>
          {receipts.map((receipt) => (
            <li key={receipt.id}>
              Receipt #{receipt.reference_no} - Quantity: {receipt.quantity} {receipt.unit_abbreviation}
            </li>
          ))}
        </ul>
      ) : (
        <p>No receipts found</p>
      )}
    </div>
  )
}
const ReceiptDetail = () => <div>Receipt Detail Component</div>
const AllocationList = () => <div>Allocation List Component</div>

const ReceiptModule = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="list" replace />} />
      <Route path="list" element={<ReceiptList />} />
      <Route path=":id" element={<ReceiptDetail />} />
      <Route path="allocation" element={<AllocationList />} />
    </Routes>
  )
}

export default ReceiptModule
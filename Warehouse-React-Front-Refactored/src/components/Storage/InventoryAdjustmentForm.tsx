import React, { useState } from 'react'
import { Button } from '../shared'
import { useCommodities, useCreateInventoryAdjustment, type Commodity, type InventoryAdjustment } from '../../hooks/useStorageApi'

export const InventoryAdjustmentForm: React.FC = () => {
  const [selectedCommodity, setSelectedCommodity] = useState<Commodity | null>(null)
  const [adjustmentType, setAdjustmentType] = useState<'add' | 'remove'>('add')
  const [quantity, setQuantity] = useState('')
  const [reason, setReason] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { data: commodities = [] } = useCommodities()
  const createAdjustment = useCreateInventoryAdjustment()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedCommodity) return

    setIsSubmitting(true)
    try {
      const adjustment: InventoryAdjustment = {
        commodity_id: selectedCommodity.id,
        location_id: 1, // Default location - this should be configurable
        adjustment_type: adjustmentType,
        quantity: parseFloat(quantity),
        reason: reason,
        adjustment_date: new Date().toISOString().split('T')[0],
        performed_by: 'Current User' // This would come from auth context
      }

      await createAdjustment.mutateAsync(adjustment)
      // Reset form
      setSelectedCommodity(null)
      setAdjustmentType('add')
      setQuantity('')
      setReason('')
    } catch (error) {
      console.error('Failed to create inventory adjustment:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="inventory-adjustment-form">
      <h3>Inventory Adjustment</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="commodity">Commodity:</label>
          <select
            id="commodity"
            value={selectedCommodity?.id || ''}
            onChange={(e) => {
              const commodity = commodities.find(c => c.id === parseInt(e.target.value))
              setSelectedCommodity(commodity || null)
            }}
            required
          >
            <option value="">Select Commodity</option>
            {commodities.map(commodity => (
              <option key={commodity.id} value={commodity.id}>
                {commodity.name} (Current: {commodity.current_stock} {commodity.unit})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Adjustment Type:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                value="add"
                checked={adjustmentType === 'add'}
                onChange={(e) => setAdjustmentType(e.target.value as 'add')}
              />
              Add Stock
            </label>
            <label>
              <input
                type="radio"
                value="remove"
                checked={adjustmentType === 'remove'}
                onChange={(e) => setAdjustmentType(e.target.value as 'remove')}
              />
              Remove Stock
            </label>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="quantity">Quantity ({selectedCommodity?.unit}):</label>
          <input
            id="quantity"
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            min="0"
            step="0.01"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reason">Reason:</label>
          <textarea
            id="reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Enter reason for adjustment"
            required
          />
        </div>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit Adjustment'}
        </Button>
      </form>
    </div>
  )
}
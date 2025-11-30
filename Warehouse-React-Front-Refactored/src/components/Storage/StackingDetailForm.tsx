import React, { useState } from 'react'
import { Button } from '../shared'
import { useLocations, useCommodities, useCreateStackTransaction, type Location, type Commodity, type StackTransaction } from '../../hooks/useStorageApi'

export const StackingDetailForm: React.FC = () => {
  const [selectedCommodity, setSelectedCommodity] = useState<Commodity | null>(null)
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)
  const [quantity, setQuantity] = useState('')
  const [stackingDate, setStackingDate] = useState('')
  const [remarks, setRemarks] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { data: locations = [] } = useLocations()
  const { data: commodities = [] } = useCommodities()
  const createTransaction = useCreateStackTransaction()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedCommodity || !selectedLocation) return

    setIsSubmitting(true)
    try {
      const transaction: StackTransaction = {
        source_location_id: 0, // This would be the receiving location for initial stacking
        destination_location_id: selectedLocation.id,
        commodity_id: selectedCommodity.id,
        quantity: parseFloat(quantity),
        reason: remarks || 'Initial stacking',
        transaction_date: stackingDate || new Date().toISOString().split('T')[0],
        performed_by: 'Current User' // This would come from auth context
      }

      await createTransaction.mutateAsync(transaction)
      // Reset form
      setSelectedCommodity(null)
      setSelectedLocation(null)
      setQuantity('')
      setStackingDate('')
      setRemarks('')
    } catch (error) {
      console.error('Failed to create stacking detail:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="stacking-detail-form">
      <h3>Stacking Detail</h3>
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
                {commodity.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="location">Location:</label>
          <select
            id="location"
            value={selectedLocation?.id || ''}
            onChange={(e) => {
              const location = locations.find(l => l.id === parseInt(e.target.value))
              setSelectedLocation(location || null)
            }}
            required
          >
            <option value="">Select Location</option>
            {locations.map(location => (
              <option key={location.id} value={location.id}>
                {location.name} ({location.zone}) - Capacity: {location.capacity} kg
              </option>
            ))}
          </select>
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
          <label htmlFor="stackingDate">Stacking Date:</label>
          <input
            id="stackingDate"
            type="date"
            value={stackingDate}
            onChange={(e) => setStackingDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="remarks">Remarks:</label>
          <textarea
            id="remarks"
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            placeholder="Additional notes"
          />
        </div>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save Stacking Detail'}
        </Button>
      </form>
    </div>
  )
}
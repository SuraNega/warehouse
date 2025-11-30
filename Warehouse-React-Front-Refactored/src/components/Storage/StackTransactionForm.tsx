import React, { useState } from 'react'
import { Button } from '../shared'
import { useLocations, useCommodities, useCreateStackTransaction, type Location, type Commodity, type StackTransaction } from '../../hooks/useStorageApi'

export const StackTransactionForm: React.FC = () => {
  const [sourceLocation, setSourceLocation] = useState<Location | null>(null)
  const [destinationLocation, setDestinationLocation] = useState<Location | null>(null)
  const [selectedCommodity, setSelectedCommodity] = useState<Commodity | null>(null)
  const [quantity, setQuantity] = useState('')
  const [reason, setReason] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { data: locations = [] } = useLocations()
  const { data: commodities = [] } = useCommodities()
  const createTransaction = useCreateStackTransaction()

  const availableCommodities = sourceLocation ?
    Object.keys(sourceLocation.current_stock).map(id => parseInt(id)) : []

  const maxQuantity = sourceLocation && selectedCommodity ?
    sourceLocation.current_stock[selectedCommodity.id] || 0 : 0

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!sourceLocation || !destinationLocation || !selectedCommodity) return

    setIsSubmitting(true)
    try {
      const transaction: StackTransaction = {
        source_location_id: sourceLocation.id,
        destination_location_id: destinationLocation.id,
        commodity_id: selectedCommodity.id,
        quantity: parseFloat(quantity),
        reason: reason,
        transaction_date: new Date().toISOString().split('T')[0],
        performed_by: 'Current User' // This would come from auth context
      }

      await createTransaction.mutateAsync(transaction)
      // Reset form
      setSourceLocation(null)
      setDestinationLocation(null)
      setSelectedCommodity(null)
      setQuantity('')
      setReason('')
    } catch (error) {
      console.error('Failed to complete stack transaction:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="stack-transaction-form">
      <h3>Stack Transaction</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="sourceLocation">Source Location:</label>
          <select
            id="sourceLocation"
            value={sourceLocation?.id || ''}
            onChange={(e) => {
              const location = locations.find(l => l.id === parseInt(e.target.value))
              setSourceLocation(location || null)
              setSelectedCommodity(null) // Reset commodity when source changes
            }}
            required
          >
            <option value="">Select Source Location</option>
            {locations.map(location => (
              <option key={location.id} value={location.id}>
                {location.name} ({location.zone})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="commodity">Commodity:</label>
          <select
            id="commodity"
            value={selectedCommodity?.id || ''}
            onChange={(e) => {
              const commodity = commodities.find(c => c.id === parseInt(e.target.value))
              setSelectedCommodity(commodity || null)
            }}
            disabled={!sourceLocation}
            required
          >
            <option value="">Select Commodity</option>
            {commodities
              .filter(commodity => availableCommodities.includes(commodity.id))
              .map(commodity => (
                <option key={commodity.id} value={commodity.id}>
                  {commodity.name} (Available: {sourceLocation?.current_stock[commodity.id] || 0} {commodity.unit})
                </option>
              ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="destinationLocation">Destination Location:</label>
          <select
            id="destinationLocation"
            value={destinationLocation?.id || ''}
            onChange={(e) => {
              const location = locations.find(l => l.id === parseInt(e.target.value))
              setDestinationLocation(location || null)
            }}
            disabled={!sourceLocation || !selectedCommodity}
            required
          >
            <option value="">Select Destination Location</option>
            {locations
              .filter(location => location.id !== sourceLocation?.id)
              .map(location => (
                <option key={location.id} value={location.id}>
                  {location.name} ({location.zone})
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
            max={maxQuantity}
            step="0.01"
            disabled={!selectedCommodity}
            required
          />
          {selectedCommodity && (
            <small>Maximum available: {maxQuantity} {selectedCommodity.unit}</small>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="reason">Reason:</label>
          <textarea
            id="reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Enter reason for transaction"
            required
          />
        </div>

        <Button type="submit" disabled={!sourceLocation || !destinationLocation || !selectedCommodity || isSubmitting}>
          {isSubmitting ? 'Processing...' : 'Execute Transaction'}
        </Button>
      </form>
    </div>
  )
}
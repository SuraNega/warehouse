import React from 'react'
import { useParams } from 'react-router-dom'
import { Button } from 'primereact/button'
import { Card } from 'primereact/card'

const GrnPrintView: React.FC = () => {
  const { id } = useParams<{ id: string }>()

  // Mock data - in real app this would come from API
  const mockReceipt = {
    id: parseInt(id || '1'),
    reference_no: 'REC-001',
    receipt_authorization_id: 1,
    commodity_status: 'good',
    commodity_grade: 'A',
    quantity: 1000,
    unit_abbreviation: 'kg',
    remark: 'Received in good condition',
    store_name: 'Store A',
    driver_name: 'John Doe',
    plate_no: 'ABC-123',
    received_date: new Date().toLocaleDateString(),
    authorized_by: 'Jane Smith'
  }

  const handlePrint = () => {
    window.print()
  }

  const handleDownloadPDF = () => {
    // TODO: Implement PDF generation
    alert('PDF download functionality will be implemented')
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Goods Receipt Note</h1>
        <div className="flex gap-2">
          <Button
            label="Print"
            icon="pi pi-print"
            onClick={handlePrint}
            className="p-button-primary"
          />
          <Button
            label="Download PDF"
            icon="pi pi-download"
            onClick={handleDownloadPDF}
            className="p-button-secondary"
          />
        </div>
      </div>

      <Card className="mb-6">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">Receipt Information</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-medium">Reference No:</span>
                <span>{mockReceipt.reference_no}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Receipt ID:</span>
                <span>{mockReceipt.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Store:</span>
                <span>{mockReceipt.store_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Received Date:</span>
                <span>{mockReceipt.received_date}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Commodity Details</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-medium">Status:</span>
                <span className="capitalize">{mockReceipt.commodity_status}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Grade:</span>
                <span>{mockReceipt.commodity_grade}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Quantity:</span>
                <span>{mockReceipt.quantity} {mockReceipt.unit_abbreviation}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Authorized By:</span>
                <span>{mockReceipt.authorized_by}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-2">Transport Information</h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-medium">Driver Name:</span>
                <span>{mockReceipt.driver_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Plate Number:</span>
                <span>{mockReceipt.plate_no}</span>
              </div>
            </div>
          </div>
        </div>

        {mockReceipt.remark && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Remarks</h3>
            <p className="text-gray-700 bg-gray-50 p-3 rounded">{mockReceipt.remark}</p>
          </div>
        )}
      </Card>

      <Card>
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-4">Quality Inspection</h3>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="font-medium mb-2">Visual Inspection</div>
              <div className="border-2 border-gray-300 rounded p-4 h-20 flex items-center justify-center">
                {mockReceipt.commodity_status === 'good' ? '✓ Passed' : '✗ Failed'}
              </div>
            </div>
            <div className="text-center">
              <div className="font-medium mb-2">Quantity Verification</div>
              <div className="border-2 border-gray-300 rounded p-4 h-20 flex items-center justify-center">
                ✓ Verified
              </div>
            </div>
            <div className="text-center">
              <div className="font-medium mb-2">Documentation</div>
              <div className="border-2 border-gray-300 rounded p-4 h-20 flex items-center justify-center">
                ✓ Complete
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="mt-8 flex justify-between">
        <div>
          <div className="border-t border-gray-400 w-48 pt-2">
            <div className="text-sm text-gray-600">Received By</div>
            <div className="text-lg font-medium">{mockReceipt.authorized_by}</div>
          </div>
        </div>
        <div>
          <div className="border-t border-gray-400 w-48 pt-2 text-right">
            <div className="text-sm text-gray-600">Store Keeper</div>
            <div className="text-lg font-medium">Store Keeper Name</div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media print {
          .p-button {
            display: none !important;
          }
          .p-card-body {
            box-shadow: none !important;
          }
        }
      `}</style>
    </div>
  )
}

export default GrnPrintView
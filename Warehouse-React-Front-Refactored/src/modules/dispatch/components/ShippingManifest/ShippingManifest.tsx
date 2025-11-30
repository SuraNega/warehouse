import { useNavigate } from 'react-router-dom'
import { Card } from 'primereact/card'
import { Button } from 'primereact/button'

const ShippingManifest = () => {
  const navigate = useNavigate()

  return (
    <div className="p-6">
      <div className="mb-6">
        <Button
          icon="pi pi-arrow-left"
          label="Back to Dashboard"
          className="p-button-text p-button-sm"
          onClick={() => navigate('/dispatch/dashboard')}
        />
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Shipping Manifest</h1>
        <p className="text-gray-600">Generate and manage shipping manifests for dispatch operations</p>
      </div>

      <Card className="bg-teal-50 border-teal-200">
        <div className="text-center py-12">
          <i className="pi pi-truck text-6xl text-teal-400 mb-4"></i>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Shipping Manifest Management</h3>
          <p className="text-gray-600 mb-6">
            This feature is currently under development. It will allow you to:
          </p>
          <ul className="text-left max-w-md mx-auto text-gray-600 space-y-2 mb-6">
            <li>• Generate shipping manifests</li>
            <li>• Track shipment progress</li>
            <li>• Manage carrier information</li>
            <li>• Print shipping labels</li>
          </ul>
          <Button
            label="Back to Dashboard"
            icon="pi pi-home"
            className="p-button-primary"
            onClick={() => navigate('/dispatch/dashboard')}
          />
        </div>
      </Card>
    </div>
  )
}

export default ShippingManifest
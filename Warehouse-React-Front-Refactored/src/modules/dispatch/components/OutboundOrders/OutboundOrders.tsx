import { useNavigate } from 'react-router-dom'
import { Card } from 'primereact/card'
import { Button } from 'primereact/button'

const OutboundOrders = () => {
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Outbound Orders</h1>
        <p className="text-gray-600">Manage and track outbound warehouse orders</p>
      </div>

      <Card className="bg-blue-50 border-blue-200">
        <div className="text-center py-12">
          <i className="pi pi-shopping-cart text-6xl text-blue-400 mb-4"></i>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Outbound Orders Management</h3>
          <p className="text-gray-600 mb-6">
            This feature is currently under development. It will allow you to:
          </p>
          <ul className="text-left max-w-md mx-auto text-gray-600 space-y-2 mb-6">
            <li>• View and manage outbound orders</li>
            <li>• Track order status and progress</li>
            <li>• Generate picking lists</li>
            <li>• Monitor order fulfillment</li>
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

export default OutboundOrders
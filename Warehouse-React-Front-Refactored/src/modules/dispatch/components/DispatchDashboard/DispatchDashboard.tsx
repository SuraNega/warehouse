import { useNavigate } from 'react-router-dom'
import { Card } from 'primereact/card'
import { Button } from 'primereact/button'

const DispatchDashboard = () => {
  const navigate = useNavigate()

  const dispatchModules = [
    {
      title: 'Dispatch Plans',
      description: 'Create and manage dispatch plans',
      icon: 'pi pi-calendar',
      path: 'plans',
      color: 'bg-blue-50 border-blue-200'
    },
    {
      title: 'Round Plan Completion',
      description: 'Complete round plans and track progress',
      icon: 'pi pi-check-circle',
      path: 'round-plan-completion',
      color: 'bg-green-50 border-green-200'
    },
    {
      title: 'Dispatch Authorization',
      description: 'Authorize and manage dispatch transactions',
      icon: 'pi pi-shield',
      path: 'authorization',
      color: 'bg-purple-50 border-purple-200'
    },
    {
      title: 'GIN Print View',
      description: 'Generate and print Goods Issue Notes',
      icon: 'pi pi-print',
      path: 'gin-print',
      color: 'bg-orange-50 border-orange-200'
    },
    {
      title: 'Outbound Orders',
      description: 'View and manage outbound orders',
      icon: 'pi pi-shopping-cart',
      path: 'orders',
      color: 'bg-indigo-50 border-indigo-200'
    },
    {
      title: 'Shipping Manifest',
      description: 'Generate shipping manifests',
      icon: 'pi pi-truck',
      path: 'shipping',
      color: 'bg-teal-50 border-teal-200'
    }
  ]

  const handleNavigate = (path: string) => {
    navigate(path)
  }

  return (
    <div className="p-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-primary mb-2">Dispatch Management</h1>
        <p className="text-secondary">Manage warehouse dispatch operations, plans, and authorizations</p>
      </div>

      <div className="d-flex flex-column gap-4">
        {dispatchModules.map((module, index) => (
          <Card
            key={index}
            className={`${module.color} cursor-pointer`}
            onClick={() => handleNavigate(module.path)}
          >
            <div className="d-flex flex-column align-center text-center">
              <div className="mb-3">
                <i className={`${module.icon} text-3xl text-primary`}></i>
              </div>
              <h3 className="text-lg font-semibold text-primary mb-2">{module.title}</h3>
              <p className="text-secondary mb-3">{module.description}</p>
              <Button
                label="Access"
                icon="pi pi-arrow-right"
                className="p-button-sm p-button-outlined"
                onClick={(e) => {
                  e.stopPropagation()
                  handleNavigate(module.path)
                }}
              />
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Stats Section */}
      <div className="mt-8">
        <h2 className="text-xl font-bold text-primary mb-4">Quick Overview</h2>
        <div className="d-flex flex-column gap-4">
          <Card className="bg-primary text-light">
            <div className="text-center">
              <i className="pi pi-calendar text-2xl mb-2"></i>
              <div className="text-xl font-bold">12</div>
              <div className="text-light opacity-75">Active Plans</div>
            </div>
          </Card>

          <Card className="bg-success text-light">
            <div className="text-center">
              <i className="pi pi-check-circle text-2xl mb-2"></i>
              <div className="text-xl font-bold">8</div>
              <div className="text-light opacity-75">Completed Today</div>
            </div>
          </Card>

          <Card className="bg-info text-light">
            <div className="text-center">
              <i className="pi pi-shield text-2xl mb-2"></i>
              <div className="text-xl font-bold">15</div>
              <div className="text-light opacity-75">Pending Authorizations</div>
            </div>
          </Card>

          <Card className="bg-warning text-light">
            <div className="text-center">
              <i className="pi pi-truck text-2xl mb-2"></i>
              <div className="text-xl font-bold">6</div>
              <div className="text-light opacity-75">In Transit</div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default DispatchDashboard
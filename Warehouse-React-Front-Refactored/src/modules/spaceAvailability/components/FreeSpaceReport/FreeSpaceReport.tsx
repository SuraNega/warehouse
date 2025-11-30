import { useState, useEffect } from 'react'
import { TreeTable } from 'primereact/treetable'
import { Column } from 'primereact/column'
import { Dropdown } from 'primereact/dropdown'
import { Button } from 'primereact/button'
import { Card } from 'primereact/card'
import { useLocations, useStores } from '../../../../hooks/useSetupApi'
import { useHubFreeSpace, useWarehouseFreeSpace, useStoreFreeSpace } from '../../../../hooks/useSpaceAvailabilityApi'
import type { Location } from '../../../../types/setup/location'
import type { Store } from '../../../../types/setup/store'
import type { FreeSpaceTreeNode } from '../../../../types/spaceAvailability/freeSpace'
import { LOCATION_TYPES_OBJ } from '../../../../types/setup/location'

export const FreeSpaceReport = () => {
  const [selectedHub, setSelectedHub] = useState<Location | null>(null)
  const [selectedWarehouse, setSelectedWarehouse] = useState<Location | null>(null)
  const [selectedStore, setSelectedStore] = useState<Store | null>(null)
  const [freeSpaces, setFreeSpaces] = useState<FreeSpaceTreeNode[]>([])

  // API calls
  const { data: hubs = [] } = useLocations({ location_type: LOCATION_TYPES_OBJ.HUB })
  const { data: warehouses = [] } = useLocations({
    location_type: LOCATION_TYPES_OBJ.WAREHOUSE,
    parent_id: selectedHub?.id
  })
  const { data: stores = [] } = useStores(selectedWarehouse?.id || 0)

  // Free space queries
  const { data: hubFreeSpace, isLoading: hubLoading } = useHubFreeSpace(selectedHub?.id || 0)
  const { data: warehouseFreeSpace, isLoading: warehouseLoading } = useWarehouseFreeSpace(selectedWarehouse?.id || 0)
  const { data: storeFreeSpace, isLoading: storeLoading } = useStoreFreeSpace(selectedStore?.id || 0)

  const isLoading = hubLoading || warehouseLoading || storeLoading

  // Convert API data to tree structure when data changes
  useEffect(() => {
    let data = null
    if (selectedStore && storeFreeSpace) {
      data = storeFreeSpace
    } else if (selectedWarehouse && warehouseFreeSpace) {
      data = warehouseFreeSpace
    } else if (selectedHub && hubFreeSpace) {
      data = hubFreeSpace
    }

    if (data) {
      convertToTree(data)
    }
  }, [hubFreeSpace, warehouseFreeSpace, storeFreeSpace, selectedHub, selectedWarehouse, selectedStore])

  const handleHubChange = (hub: Location | null) => {
    setSelectedHub(hub)
    setSelectedWarehouse(null)
    setSelectedStore(null)
    setFreeSpaces([])
  }

  const handleWarehouseChange = (warehouse: Location | null) => {
    setSelectedWarehouse(warehouse)
    setSelectedStore(null)
    setFreeSpaces([])
  }

  const handleStoreChange = (store: Store | null) => {
    setSelectedStore(store)
    setFreeSpaces([])
  }

  const handleFilterClick = () => {
    // The useEffect will handle the API calls and tree conversion
    // This is just to trigger the queries
    if (selectedStore) {
      // Store query will be triggered by the useStoreFreeSpace hook
    } else if (selectedWarehouse) {
      // Warehouse query will be triggered by the useWarehouseFreeSpace hook
    } else if (selectedHub) {
      // Hub query will be triggered by the useHubFreeSpace hook
    }
  }

  const convertToTree = (data: any) => {
    const tree: FreeSpaceTreeNode[] = []
    const parent: FreeSpaceTreeNode = {
      key: data.code,
      data: {
        code: data.code,
        name: data.name,
        freespace: data.total_space
      },
      expanded: true
    }
    tree.push(parent)
    constructSubtree(data, parent)
    setFreeSpaces(tree)
  }

  const constructSubtree = (node: any, parentNode: FreeSpaceTreeNode) => {
    if ('details' in node && node.details) {
      node.details.forEach((child: any, index: number) => {
        const newNode: FreeSpaceTreeNode = {
          key: `${parentNode.key}-${index}`,
          data: {
            code: child.code,
            name: child.name,
            freespace: child.total_space || child.freespace
          },
          expanded: false
        }

        if (parentNode.children) {
          parentNode.children.push(newNode)
        } else {
          parentNode.children = [newNode]
        }

        constructSubtree(child, newNode)
      })
    }
  }

  const freespaceTemplate = (node: FreeSpaceTreeNode) => {
    return <span>{node.data.freespace?.toLocaleString() || '0'}</span>
  }

  const canFilter = selectedHub !== null

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Free Space Report</h1>
      </div>

      {/* Selection Controls */}
      <Card className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="field">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Hub
            </label>
            <Dropdown
              value={selectedHub}
              options={hubs}
              optionLabel="name"
              optionValue="id"
              onChange={(e) => handleHubChange(hubs.find(h => h.id === e.value) || null)}
              placeholder="Select Hub"
              className="w-full"
            />
          </div>

          <div className="field">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Warehouse
            </label>
            <Dropdown
              value={selectedWarehouse}
              options={warehouses}
              optionLabel="name"
              optionValue="id"
              onChange={(e) => handleWarehouseChange(warehouses.find(w => w.id === e.value) || null)}
              placeholder="Select Warehouse"
              className="w-full"
              disabled={!selectedHub}
            />
          </div>

          <div className="field">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Store
            </label>
            <Dropdown
              value={selectedStore}
              options={stores}
              optionLabel="name"
              optionValue="id"
              onChange={(e) => handleStoreChange(stores.find(s => s.id === e.value) || null)}
              placeholder="Select Store"
              className="w-full"
              disabled={!selectedWarehouse}
            />
          </div>

          <div className="field flex items-end">
            <Button
              label="Filter"
              icon="pi pi-filter"
              onClick={handleFilterClick}
              disabled={!canFilter}
              loading={isLoading}
              className="w-full"
            />
          </div>
        </div>
      </Card>

      {/* Free Space Tree Table */}
      {freeSpaces.length > 0 && (
        <Card>
          <TreeTable
            value={freeSpaces}
            loading={isLoading}
            className="p-treetable-sm"
            scrollable
            scrollHeight="600px"
          >
            <Column
              field="code"
              header="Code"
              expander
              style={{ minWidth: '200px' }}
            />
            <Column
              field="name"
              header="Name"
              style={{ minWidth: '250px' }}
            />
            <Column
              field="freespace"
              header="Free Space (m²)"
              body={freespaceTemplate}
              style={{ minWidth: '150px', textAlign: 'right' }}
            />
          </TreeTable>
        </Card>
      )}

      {/* No Data Message */}
      {freeSpaces.length === 0 && !isLoading && selectedHub && (
        <Card className="text-center py-8">
          <div className="text-gray-500">
            <i className="pi pi-info-circle text-4xl mb-4"></i>
            <p className="text-lg">No free space data available</p>
            <p className="text-sm">Try selecting different criteria or check if data exists</p>
          </div>
        </Card>
      )}

      {/* Initial Message */}
      {!selectedHub && (
        <Card className="text-center py-8">
          <div className="text-gray-500">
            <i className="pi pi-info-circle text-4xl mb-4"></i>
            <p className="text-lg">Select a Hub to view free space information</p>
          </div>
        </Card>
      )}
    </div>
  )
}
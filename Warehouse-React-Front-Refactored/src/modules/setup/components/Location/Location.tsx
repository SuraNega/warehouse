import { useState, useEffect } from 'react'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button } from 'primereact/button'
import { Dropdown } from 'primereact/dropdown'
import { InputText } from 'primereact/inputtext'
import { useLocations, useCreateLocation, useUpdateLocation, useFilterLocations } from '../../../../hooks/useSetupApi'
import type { Location } from '../../../../types/setup/location'
import { LOCATION_TYPES, LOCATION_TYPES_OBJ } from '../../../../types/setup/location'
import { useNavigate } from 'react-router-dom'
import { Dialog } from 'primereact/dialog'
import { LocationForm } from './LocationForm'

export const Location = () => {
  const navigate = useNavigate()
  const [showForm, setShowForm] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState<Location | undefined>()
  const [selectedLocationType, setSelectedLocationType] = useState<string>('')
  const [searchKey, setSearchKey] = useState('')

  // Hierarchical selection state
  const [selectedRegion, setSelectedRegion] = useState<Location | null>(null)
  const [selectedZone, setSelectedZone] = useState<Location | null>(null)
  const [selectedWoreda, setSelectedWoreda] = useState<Location | null>(null)
  const [selectedFdp, setSelectedFdp] = useState<Location | null>(null)
  const [selectedKebele, setSelectedKebele] = useState<Location | null>(null)
  const [selectedHub, setSelectedHub] = useState<Location | null>(null)

  // API calls
  const { data: regions = [] } = useLocations({ location_type: LOCATION_TYPES_OBJ.REGION })
  const { data: zones = [] } = useLocations({
    location_type: LOCATION_TYPES_OBJ.ZONE,
    parent_id: selectedRegion?.id
  })
  const { data: woredas = [] } = useLocations({
    location_type: LOCATION_TYPES_OBJ.WOREDA,
    parent_id: selectedZone?.id
  })
  const { data: fdps = [] } = useLocations({
    location_type: LOCATION_TYPES_OBJ.FDP,
    parent_id: selectedWoreda?.id
  })
  const { data: kebeles = [] } = useLocations({
    location_type: LOCATION_TYPES_OBJ.KEBELE,
    parent_id: selectedFdp?.id
  })
  const { data: hubs = [] } = useLocations({
    location_type: LOCATION_TYPES_OBJ.HUB,
    parent_id: selectedKebele?.id
  })
  const { data: locations = [], isLoading, error } = useLocations(
    selectedLocationType ? {
      location_type: selectedLocationType,
      parent_id: getCurrentParentId()
    } : undefined
  )

  const createLocationMutation = useCreateLocation()
  const updateLocationMutation = useUpdateLocation()
  const filterLocationsMutation = useFilterLocations()

  const getCurrentParentId = () => {
    switch (selectedLocationType) {
      case LOCATION_TYPES_OBJ.REGION: return undefined
      case LOCATION_TYPES_OBJ.ZONE: return selectedRegion?.id
      case LOCATION_TYPES_OBJ.WOREDA: return selectedZone?.id
      case LOCATION_TYPES_OBJ.FDP: return selectedWoreda?.id
      case LOCATION_TYPES_OBJ.KEBELE: return selectedKebele?.id
      case LOCATION_TYPES_OBJ.HUB: return selectedHub?.id
      case LOCATION_TYPES_OBJ.WAREHOUSE: return selectedHub?.id
      default: return undefined
    }
  }

  const resetHierarchy = (level: string) => {
    switch (level) {
      case 'region':
        setSelectedZone(null)
      case 'zone':
        setSelectedWoreda(null)
      case 'woreda':
        setSelectedFdp(null)
      case 'fdp':
        setSelectedKebele(null)
      case 'kebele':
        setSelectedHub(null)
      case 'hub':
        // Warehouse is the last level
        break
    }
  }

  const handleLocationTypeChange = (locationType: string) => {
    setSelectedLocationType(locationType)
    // Reset all selections when changing location type
    setSelectedRegion(null)
    setSelectedZone(null)
    setSelectedWoreda(null)
    setSelectedFdp(null)
    setSelectedKebele(null)
    setSelectedHub(null)
  }

  const handleCreate = () => {
    setSelectedLocation(undefined)
    setShowForm(true)
  }

  const handleEdit = (location: Location) => {
    setSelectedLocation(location)
    setShowForm(true)
  }

  const handleFormClose = () => {
    setShowForm(false)
    setSelectedLocation(undefined)
  }

  const handleSearch = () => {
    if (searchKey.trim()) {
      filterLocationsMutation.mutate({ code_cont: searchKey })
    }
  }

  const actionBodyTemplate = (rowData: Location) => {
    return (
      <Button
        icon="pi pi-pencil"
        className="p-button-rounded p-button-warning p-button-text"
        onClick={() => handleEdit(rowData)}
        tooltip="Edit"
        tooltipOptions={{ position: 'top' }}
      />
    )
  }

  const canCreate = selectedLocationType && getCurrentParentId() !== undefined

  if (error) {
    return (
      <div className="p-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <i className="pi pi-exclamation-triangle text-red-400"></i>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">
                Error loading locations
              </h3>
              <div className="mt-2 text-sm text-red-700">
                {error.message || 'An error occurred while loading locations.'}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold text-gray-900">Location Management</h1>
      </div>

      {/* Location Type Selection */}
      <div className="bg-white rounded-lg shadow p-4 mb-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="field">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location Type
            </label>
            <Dropdown
              value={selectedLocationType}
              options={LOCATION_TYPES.map(type => ({ label: type, value: type }))}
              onChange={(e) => handleLocationTypeChange(e.value)}
              placeholder="Select location type"
              className="w-full"
            />
          </div>

          {/* Hierarchical Dropdowns */}
          {selectedLocationType && selectedLocationType !== LOCATION_TYPES_OBJ.REGION && (
            <>
              <div className="field">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Region
                </label>
                <Dropdown
                  value={selectedRegion}
                  options={regions}
                  optionLabel="name"
                  optionValue="id"
                  onChange={(e) => {
                    setSelectedRegion(regions.find(r => r.id === e.value) || null)
                    resetHierarchy('region')
                  }}
                  placeholder="Select region"
                  className="w-full"
                />
              </div>

              {selectedLocationType !== LOCATION_TYPES_OBJ.ZONE && selectedRegion && (
                <div className="field">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Zone
                  </label>
                  <Dropdown
                    value={selectedZone}
                    options={zones}
                    optionLabel="name"
                    optionValue="id"
                    onChange={(e) => {
                      setSelectedZone(zones.find(z => z.id === e.value) || null)
                      resetHierarchy('zone')
                    }}
                    placeholder="Select zone"
                    className="w-full"
                  />
                </div>
              )}

              {/* Add more hierarchical dropdowns as needed */}
            </>
          )}
        </div>
      </div>

      {/* Search and Actions */}
      <div className="bg-white rounded-lg shadow p-4 mb-4">
        <div className="flex gap-4 items-end">
          <div className="field flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search by Code
            </label>
            <div className="flex gap-2">
              <InputText
                value={searchKey}
                onChange={(e) => setSearchKey(e.target.value)}
                placeholder="Enter location code"
                className="flex-1"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              <Button
                label="Search"
                icon="pi pi-search"
                onClick={handleSearch}
                loading={filterLocationsMutation.isPending}
              />
            </div>
          </div>

          <Button
            label={`New ${selectedLocationType || 'Location'}`}
            icon="pi pi-plus"
            onClick={handleCreate}
            disabled={!canCreate}
            className="p-button-primary"
          />
        </div>
      </div>

      {/* Locations Table */}
      <div className="bg-white rounded-lg shadow">
        <DataTable
          value={locations}
          loading={isLoading}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25, 50]}
          className="p-datatable-sm"
          emptyMessage="No locations found."
          stripedRows
          showGridlines={false}
        >
          <Column
            field="code"
            header="Code"
            sortable
            style={{ minWidth: '120px' }}
          />
          <Column
            field="name"
            header="Name"
            sortable
            style={{ minWidth: '200px' }}
          />
          <Column
            field="parent_name"
            header="Parent"
            sortable
            style={{ minWidth: '200px' }}
          />
          <Column
            field="description"
            header="Description"
            style={{ minWidth: '250px' }}
          />
          <Column
            header="Actions"
            body={actionBodyTemplate}
            style={{ minWidth: '80px', textAlign: 'center' }}
            exportable={false}
          />
        </DataTable>
      </div>

      <Dialog
        header={selectedLocation ? `Edit ${selectedLocationType}` : `Add New ${selectedLocationType}`}
        visible={showForm}
        onHide={handleFormClose}
        style={{ width: '600px' }}
        modal
        closable
      >
        <LocationForm
          location={selectedLocation}
          locationType={selectedLocationType}
          parentId={getCurrentParentId()}
          onClose={handleFormClose}
        />
      </Dialog>
    </div>
  )
}
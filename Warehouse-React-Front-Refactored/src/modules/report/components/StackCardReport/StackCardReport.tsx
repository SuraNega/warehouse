import { useState } from 'react'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Dropdown } from 'primereact/dropdown'
import { Card } from 'primereact/card'
import { useCurrentUserStores, useStacks, useReceiptTransactions, useDispatchTransactions, useStackTransactions } from '../../../../hooks/useReportApi'
import { useAuthStore } from '../../../../store/auth/authStore'
import type { Stack } from '../../../../types/report/stack'
import type { ReceiptTransaction } from '../../../../types/storage/receiptTransaction'
import type { DispatchTransaction } from '../../../../types/report/dispatchTransaction'

const STACK_STATUSES = [
  { name: 'Allocated', value: 'Allocated' },
  { name: 'Destroyed', value: 'Destroyed' }
]

export const StackCardReport = () => {
  const { user } = useAuthStore()
  const [selectedStore, setSelectedStore] = useState<any>(null)
  const [selectedStack, setSelectedStack] = useState<Stack | null>(null)
  const [selectedStackStatus, setSelectedStackStatus] = useState<string>('')
  const [balance, setBalance] = useState<number>(0)

  // API calls
  const { data: stores = [] } = useCurrentUserStores(user?.id || 0)
  const { data: stacks = [] } = useStacks(selectedStore?.id || 0, selectedStackStatus ? { stack_status_eq: selectedStackStatus } : undefined)

  // Transaction queries - only fetch when stack is selected
  const { data: receiptTransactions = [] } = useReceiptTransactions(
    selectedStack ? { destination_id_eq: selectedStack.id, status_eq: 'Committed' } : {}
  )

  const { data: dispatchTransactions = [] } = useDispatchTransactions(
    selectedStack ? { source_id_eq: selectedStack.id, status_eq: 'Committed' } : {}
  )

  // Stack-to-stack transactions
  const { data: receiptStackTransactions = [] } = useStackTransactions(
    selectedStack ? { destination_id_eq: selectedStack.id, status: 'Committed' } : {}
  )

  const { data: dispatchStackTransactions = [] } = useStackTransactions(
    selectedStack ? { source_id_eq: selectedStack.id, status: 'Committed' } : {}
  )

  // Combine transactions
  const allReceiptTransactions: ReceiptTransaction[] = [
    ...receiptTransactions,
    ...receiptStackTransactions.map((t: any) => ({
      ...t,
      receipt_number: 'STACK_TRANS',
      reference_no: 'STACK_TRANS'
    }))
  ]

  const allDispatchTransactions: DispatchTransaction[] = [
    ...dispatchTransactions,
    ...dispatchStackTransactions.map((t: any) => ({
      ...t,
      receipt_number: 'STACK_TRANS',
      reference_no: 'STACK_TRANS'
    }))
  ]

  const handleStoreChange = (store: any) => {
    setSelectedStore(store)
    setSelectedStack(null)
    setSelectedStackStatus('')
  }

  const handleStackStatusChange = (status: string) => {
    setSelectedStackStatus(status)
    setSelectedStack(null)
  }

  const handleStackChange = (stack: Stack | null) => {
    setSelectedStack(stack)
    // Calculate balance when stack changes
    if (stack) {
      calculateBalance(stack)
    } else {
      setBalance(0)
    }
  }

  const calculateBalance = (stack: Stack) => {
    // TODO: Implement balance calculation with unit conversions
    // For now, just set the quantity
    setBalance(stack.quantity || 0)
  }

  const receiptColumns = [
    { field: 'transaction_date', header: 'Date' },
    { field: 'receipt_number', header: 'Receipt No.' },
    { field: 'quantity', header: 'Quantity' },
    { field: 'unit_abbreviation', header: 'Unit' },
    { field: 'remark', header: 'Remark' },
  ]

  const dispatchColumns = [
    { field: 'transaction_date', header: 'Date' },
    { field: 'reference_no', header: 'Receipt No.' },
    { field: 'quantity', header: 'Quantity' },
    { field: 'unit_abbreviation', header: 'Unit' },
    { field: 'remark', header: 'Remark' },
  ]

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Stack Card Report</h1>
      </div>

      {/* Selection Controls */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="field">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Store
            </label>
            <Dropdown
              value={selectedStore}
              options={stores}
              optionLabel="name"
              optionValue="id"
              onChange={(e) => handleStoreChange(stores.find((s: any) => s.id === e.value))}
              placeholder="Select a store"
              className="w-full"
            />
          </div>

          <div className="field">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Stack Status
            </label>
            <Dropdown
              value={selectedStackStatus}
              options={STACK_STATUSES}
              optionLabel="name"
              optionValue="value"
              onChange={(e) => handleStackStatusChange(e.value)}
              placeholder="Select stack status"
              className="w-full"
              disabled={!selectedStore}
            />
          </div>

          <div className="field">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Stack
            </label>
            <Dropdown
              value={selectedStack}
              options={stacks}
              optionLabel="code"
              optionValue="id"
              onChange={(e) => handleStackChange(stacks.find((s: Stack) => s.id === e.value) || null)}
              placeholder="Select a stack"
              className="w-full"
              disabled={!selectedStore}
            />
          </div>
        </div>
      </div>

      {/* Balance Display */}
      {selectedStack && (
        <Card className="mb-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Stack: {selectedStack.code}
            </h3>
            <div className="text-3xl font-bold text-blue-600">
              Balance: {balance} {selectedStack.unit_abbreviation || 'units'}
            </div>
          </div>
        </Card>
      )}

      {/* Transaction Tables */}
      {selectedStack && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Receipt Transactions */}
          <Card title="Receipt Transactions" className="p-0">
            <DataTable
              value={allReceiptTransactions}
              paginator
              rows={10}
              rowsPerPageOptions={[5, 10, 25]}
              className="p-datatable-sm"
              emptyMessage="No receipt transactions found."
              stripedRows
              showGridlines={false}
              scrollable
              scrollHeight="400px"
            >
              {receiptColumns.map((col) => (
                <Column
                  key={col.field}
                  field={col.field}
                  header={col.header}
                  sortable
                  style={{ minWidth: '120px' }}
                />
              ))}
            </DataTable>
          </Card>

          {/* Dispatch Transactions */}
          <Card title="Dispatch Transactions" className="p-0">
            <DataTable
              value={allDispatchTransactions}
              paginator
              rows={10}
              rowsPerPageOptions={[5, 10, 25]}
              className="p-datatable-sm"
              emptyMessage="No dispatch transactions found."
              stripedRows
              showGridlines={false}
              scrollable
              scrollHeight="400px"
            >
              {dispatchColumns.map((col) => (
                <Column
                  key={col.field}
                  field={col.field}
                  header={col.header}
                  sortable
                  style={{ minWidth: '120px' }}
                />
              ))}
            </DataTable>
          </Card>
        </div>
      )}

      {/* No Stack Selected Message */}
      {!selectedStack && selectedStore && (
        <Card className="text-center py-8">
          <div className="text-gray-500">
            <i className="pi pi-info-circle text-4xl mb-4"></i>
            <p className="text-lg">Please select a stack to view the report</p>
          </div>
        </Card>
      )}

      {/* No Store Selected Message */}
      {!selectedStore && (
        <Card className="text-center py-8">
          <div className="text-gray-500">
            <i className="pi pi-info-circle text-4xl mb-4"></i>
            <p className="text-lg">Please select a store to begin</p>
          </div>
        </Card>
      )}
    </div>
  )
}
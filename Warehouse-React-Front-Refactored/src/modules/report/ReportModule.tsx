import { Routes, Route, Navigate } from 'react-router-dom'
import { StackCardReport } from './components/StackCardReport/StackCardReport'

const ReportDashboard = () => <div>Report Dashboard Component</div>
const InventoryReport = () => <div>Inventory Report Component</div>
const ReceiptReport = () => <div>Receipt Report Component</div>

const ReportModule = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="dashboard" replace />} />
      <Route path="dashboard" element={<ReportDashboard />} />
      <Route path="inventory" element={<InventoryReport />} />
      <Route path="receipts" element={<ReceiptReport />} />
      <Route path="stack-card-report" element={<StackCardReport />} />
    </Routes>
  )
}

export default ReportModule
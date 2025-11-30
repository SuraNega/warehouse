import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'

// Lazy load components to match Angular structure
const Dispatch = React.lazy(() => import('./components/Dispatch'))
const DispatchTransaction = React.lazy(() => import('./components/DispatchTransaction'))
const DispatchPlan = React.lazy(() => import('./components/DispatchPlan'))
const DispatchAuthorization = React.lazy(() => import('./components/DispatchAuthorization/DispatchAuthorizationContainer'))
const DispatchPlanItem = React.lazy(() => import('./components/DispatchPlanItem/DispatchPlanItemContainer'))
const GinPrintView = React.lazy(() => import('./components/GinPrintView/GinPrintView'))
const RoundPlanCompletion = React.lazy(() => import('./components/RoundPlanCompletion/RoundPlanCompletion'))

const DispatchModule = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Dispatch />} />
        <Route path="/dispatch-transactions" element={<DispatchTransaction />} />
        <Route path="/dispatch-plan" element={<DispatchPlan />} />
        <Route path="/dispatch-authorization" element={<DispatchAuthorization />} />
        <Route path="/dispatch-plan/:dispatch_plan_id/items" element={<DispatchPlanItem />} />
        <Route path="/goods-issue-note" element={<GinPrintView />} />
        <Route path="/round-plan-completion" element={<RoundPlanCompletion />} />
      </Routes>
    </Suspense>
  )
}

export default DispatchModule
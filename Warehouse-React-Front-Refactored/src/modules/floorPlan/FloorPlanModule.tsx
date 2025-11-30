import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'

const FloorPlan = React.lazy(() => import('./components/FloorPlan'))

const FloorPlanModule: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<FloorPlan />} />
      </Routes>
    </Suspense>
  )
}

export default FloorPlanModule
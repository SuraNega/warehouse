import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'

const DistributionCheckout = React.lazy(() => import('./components/DistributionCheckout'))

const DistributionModule: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<DistributionCheckout />} />
      </Routes>
    </Suspense>
  )
}

export default DistributionModule
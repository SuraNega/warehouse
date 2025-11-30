import React from 'react'

const Unauthorized: React.FC = () => {
  return (
    <div className="unauthorized-container">
      <div className="unauthorized-content">
        <h1>403 - Unauthorized Access</h1>
        <p>You don't have permission to access this resource.</p>
        <button onClick={() => window.history.back()}>Go Back</button>
      </div>
    </div>
  )
}

export default Unauthorized
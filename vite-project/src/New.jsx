import React from 'react'
import { Link } from 'react-router-dom'

function New() {
  return (
    <div>
      <h1>New Page</h1>

      <Link to="/about">
        <h1>Go to About</h1>
      </Link>

      <br /><br />

      <Link to="/mainn">
        <h1>Go to Mainn</h1>
      </Link>
    </div>
  )
}

export default New
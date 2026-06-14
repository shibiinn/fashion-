import React from 'react'
import { Link } from 'react-router-dom'

function Mainn() {
  return (
    <div>
      <h1>Mainn Page</h1>

      <Link to="/new">
        <h1>Go to New</h1>
      </Link>

      <br /><br />

      <Link to="/about">
        <h1>Go to About</h1>
      </Link>
    </div>
  )
}

export default Mainn
import React from 'react'
import { Link } from 'react-router-dom'

function About() {
  return (
    <div>
      <h1>About page</h1>
      <Link to="/new">
          <h1>Go to New</h1>
      </Link>
      <Link to="/mainn">
          <h1>Go to Mainn</h1>
      </Link>
    </div>
  )
}

export default About
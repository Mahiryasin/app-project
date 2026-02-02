import React from 'react'
import { Outlet } from 'react-router'
import { Link } from 'react-router-dom'

function Courserspage() {
  return (
    <div>
      <h1>Course-list</h1>
      <p><Link to="Create">CourseCreate</Link></p>
      
      <Outlet/>
    </div>
  )
}

export default Courserspage

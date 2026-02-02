import React from 'react'
import { Link, Outlet } from 'react-router'
import { NavLink } from 'react-router'

function SubLayout() {
  return (
    <div id='help-layout'>
    <span>SubLayout</span>
    <p>er took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of </p>

<div className='link'>
      <NavLink to={"/SubLayout"} end>root</NavLink>
      <NavLink to={"Comment"}>Comment</NavLink>
      <NavLink to={"Help"}>Link</NavLink>
</div> 
      
    <div className='main'>
    <Outlet/>
    </div>
         

    </div>
  )
}

export default SubLayout

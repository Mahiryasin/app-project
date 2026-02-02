import React from 'react'
import "../Css/Navbar.css"
import { Link,NavLink, Outlet, useNavigation } from 'react-router'

function Navbar() {

    const navigation=useNavigation();
    
  return (
    <div className='Navbar'>
    <div className='Header main'>
      <h1>Course App</h1>
      <ul>
        <li><NavLink to={"/"} end>Home</NavLink></li>
        <li><NavLink to={"About"}>About</NavLink></li>
        <li><NavLink to={"Coursers"}>Coursers</NavLink></li>
        <li><NavLink to={"SubLayout"}>Sublayout</NavLink></li>
        <li><NavLink to={"/Login"}>Login</NavLink></li>

      </ul>

    </div>
  
      <div className='main' id='main-layout'>
      {navigation.state=="loading" && <h1>Loading ...</h1>}
          <Outlet/>
      </div>
    

    </div>
  )
}

export default Navbar

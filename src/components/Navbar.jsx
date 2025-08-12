import React from 'react'
import {Link} from 'react-router-dom'
import Logo from "../img/logo.png"
const Navbar = () => {
  return (
    <div className ="navbar">
      <div className="container">
        <div className='logo'><img src={Logo} alt='' /></div>
        <div className='links'> links
          <Link className='link' to='/?cat=art' >
          <h6>ART</h6>
          </Link> 
          <Link className='link' to='/?cat=art' >
          <h6>SCIENCE</h6>
          </Link>
           <Link className='link' to='/?cat=art' >
          <h6>TECKNOLOGY</h6>
          </Link>
           <Link className='link' to='/?cat=art' >
          <h6>CINEMA</h6>
          </Link>
           <Link className='link' to='/?cat=art' >
          <h6>DESIGN</h6>
          </Link>
           <Link className='link' to='/?cat=art' >
          <h6>FOOD</h6>
          </Link>
         <span>John</span>
         <span>Logout</span>
         <span className='write'>
          <Link to="write">write</Link>
         </span>
        </div>
      </div>
    </div>
    
  )
}

export default Navbar
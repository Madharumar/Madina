import React from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
import logo_light from '../../assets/logo-black.png'

import search_icon_light from '../../assets/search-w.png'
import search_icon_dark from '../../assets/search-b.png'
import toggle_light from '../../assets/night.png'
import toggle_dark from '../../assets/day.png'

const Navbar = ({ theme, setTheme }) => {

  const toggleTheme = () => {
    theme === 'light' ? setTheme('dark') : setTheme('light');
  }

  return (
    <nav className="navbar">

      <div className="navbar-logo">
        <h2 className="logo">Almadina</h2>
      </div>

      <ul className="links">
        <li><Link className="link"  to="/">Home</Link></li>
        <li><Link className="link" to="/products">Products</Link></li>
        <li><Link className="link" to="/cart">Cart</Link></li>
        <li><Link className="link" to="/account">Account</Link></li>
      </ul>

      <div className="search-box">
        <input type="text" placeholder='Search' />
        <img 
          src={theme === 'light' ? search_icon_light : search_icon_dark} 
          alt="Search Icon" 
        />
      </div>

      <img
        onClick={toggleTheme}
        src={theme === 'light' ? toggle_light : toggle_dark}
        alt="Toggle Theme"
        className='toggle'
      />

    </nav>
  )
}

export default Navbar

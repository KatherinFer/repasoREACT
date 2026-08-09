//import React from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css';
const Navbar = () => {
  return (

    <nav>
      <NavLink to="/">Inicio</NavLink>
      <NavLink to="/cursos">Cursos</NavLink>
      <NavLink to="/contacto">Contacto</NavLink>
      <NavLink to="/acerca-de">Acerca de</NavLink>
    </nav>
    
  )
}

export default Navbar
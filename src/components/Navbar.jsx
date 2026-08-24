//import React from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css';
const Navbar = () => {
  return (

    <nav className="navbar">
      <NavLink to="/" className={({ isActive }) => isActive ? 'activo' : ''}>Inicio</NavLink>
      <NavLink to="/cursos" className={({ isActive }) => isActive ? 'activo' : ''}>Cursos</NavLink>
      <NavLink to="/contacto" className={({ isActive }) => isActive ? 'activo' : ''}>Contacto</NavLink>
      <NavLink to="/acerca-de" className={({ isActive }) => isActive ? 'activo' : ''}>Acerca de</NavLink>
    </nav>
    
  )
}

export default Navbar
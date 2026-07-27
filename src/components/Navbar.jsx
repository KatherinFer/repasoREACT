//import React from 'react'
import { Link } from "react-router-dom"
import './Navbar.css';

const Navbar = () => {
  return (
    <div className="navbar">
        <h1>Página Principal</h1>
        
        <Link to="/">Inicio</Link>
        <Link to="/cursos">Cursos</Link>
        <Link to="/contacto">Contacto</Link>
    </div>
  )
}

export default Navbar
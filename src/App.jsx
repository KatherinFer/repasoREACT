//import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Inicio from './pages/Inicio';
import Cursos from './pages/Cursos';
import Contacto from './pages/Contacto';

const App = () => {
  return (
    <>
    <Navbar />

    <Routes>

        <Route path='/' element={<Inicio/>}/>
        <Route path='/cursos' element={<Cursos/>}/>
        <Route path='/contacto' element={<Contacto/>}/>

    </Routes>
    </>
  )
}

export default App
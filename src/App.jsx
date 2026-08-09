//import React from 'react'
import { Routes, Route } from 'react-router-dom';

import Layout from './components/Layout';


import Inicio from './pages/Inicio';
import Cursos from './pages/Cursos';
import Contacto from './pages/Contacto';
import AcercaDe from './pages/AcercaDe';

const App = () => {
  return (
    <>

    <Routes>

        <Route path='/' element={<Layout />}>
          <Route index element= {<Inicio />}/>
          <Route path='cursos' element={<Cursos />}/>
          <Route path='contacto' element={<Contacto />}/>
          <Route path='acerca-de' element={<AcercaDe />}/>
        </Route>

    </Routes>
    </>
  )
}

export default App
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'

// Componentes globales
import Header from './Components/Header/Header.jsx'
import Nav from './Components/Nav/Nav.jsx'

// Páginas
import FilterSpecies from './Pages/FilterSpecies/FilterSpecies.jsx'
import Characters from './Pages/Characters/Characters.jsx'
import CharacterDetail from './Pages/CharactersDetails/CharacterDetails.jsx'
import Error from './Pages/Error/Error.jsx'

function App() {
  return (
    <Router>
      <Header />
      <Nav />
      <Routes>  
        {/* 📑 Rutas para Personajes (General y Filtrada) */}
        <Route path='/characters' element={<Characters />} />
        <Route path='/characters/species/:speciesName' element={<Characters />} />
        
        {/* Detalle del personaje */}
        <Route path='/characters/:id' element={<CharacterDetail />} />

        <Route path="/filter-species" element={<FilterSpecies />} />
        
        <Route path='*' element={<Error />} />
      </Routes>
    </Router>
  )
}

export default App
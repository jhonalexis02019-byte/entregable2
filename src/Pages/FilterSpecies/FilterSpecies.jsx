import { useEffect, useState } from 'react'
import './FilterSpecies.css'
import CardCharacter from '../../Components/CardCharacter/CardCharacter'
import { Link } from 'react-router-dom'

const FilterSpecies = () => {

  const [characters, setCharacters] = useState([])
  const [selectedSpecies, setSelectedSpecies] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {

    setLoading(true)

    let url = 'https://rickandmortyapi.com/api/character'

    if (selectedSpecies !== 'All') {

      url = `https://rickandmortyapi.com/api/character/?species=${selectedSpecies}`

    }

    fetch(url)
      .then(response => response.json())
      .then(data => {

        setCharacters(data.results)
        setLoading(false)

      })
      .catch(error => {

        console.error('Error fetching characters:', error)
        setError(true)
        setLoading(false)

      })

  }, [selectedSpecies])

  return (

    <div className='filter-page'>

      <h1 className='title'>
        Filtrar Personajes
      </h1>

      {/* FILTRO */}
      <div className="filter-container">

        <select
          className='filter-select'
          value={selectedSpecies}
          onChange={(e) =>
            setSelectedSpecies(e.target.value)
          }
        >

          <option value="All">Todos</option>
          <option value="Human">Humano</option>
          <option value="Alien">Alien</option>
          <option value="Robot">Robot</option>
          <option value="Mythological Creature"> Criatura mitologica  </option>

        </select>

      </div>

      {/* LOADING */}
      {
        loading && (
          <p className='message'>
            Cargando personajes...
          </p>
        )
      }

      {/* ERROR */}
      {
        error && (
          <p className='message error'>
            Error al cargar personajes
          </p>
        )
      }

      {/* PERSONAJES */}
      <div className="characters-container">

        {
          characters.map(character => (

            <Link
              key={character.id}
              to={`/characters/${character.id}`}
              className='character-link'
            >

              <CardCharacter
                name={character.name}
                image={character.image}
                gender={character.gender}
                race={character.species}
                status={character.status}
              />

            </Link>

          ))
        }

      </div>

    </div>

  )
}

export default FilterSpecies
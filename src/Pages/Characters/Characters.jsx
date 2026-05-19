import { useState, useEffect } from 'react'
import './Characters.css'
import CardCharacter from '../../Components/CardCharacter/CardCharacter'
import { Link } from 'react-router-dom'

const Characters = () => {

  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {

    fetch('https://rickandmortyapi.com/api/character')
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

  }, [])

  return (

    <div className='containerPage'>

      <h1 className='title'>
        Personajes
      </h1>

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

export default Characters
import { useEffect, useState } from 'react'
// import './CharacterDetails.css'
import { useNavigate, useParams } from 'react-router-dom'

const CharacterDetails = () => {
    const [character, setCharacter] = useState(null);
    const { id } = useParams()
    const navigate = useNavigate();

    useEffect(() => {
        fetch(`https://rickandmortyapi.com/api/character/${id}`)
          .then(response => response.json())
          .then(data => setCharacter(data))
          .catch(error => console.error('Error fetching character details:', error));
    }, [id]);

  return (
    <div className="details-container" style={{ padding: '20px', color: 'white', textAlign: 'center' }}>
      {character ? (
        <div className="details-card" style={{ backgroundColor: '#24282f', borderRadius: '15px', padding: '30px', display: 'inline-block', maxWidth: '400px' }}>
          
          <img src={character.image} alt={character.name} style={{ borderRadius: '50%', width: '200px', border: '4px solid #f5b041' }} />
          
          <h1 style={{ color: '#f5b041', margin: '15px 0' }}>{character.name}</h1>
          
          <div style={{ textAlign: 'left', fontSize: '1.1rem', lineHeight: '1.8' }}>
            <p><strong>Género:</strong> {character.gender}</p>
            <p><strong>Especie:</strong> {character.species}</p>
            <p>
              <strong>Estado:</strong> 
              <span style={{ color: character.status === 'Alive' ? '#55efc4' : character.status === 'Dead' ? '#ff7675' : '#b2bec3' }}>
                {` ${character.status}`}
              </span>
            </p>
            {/* 💡 EXTRAS GENIALES DE LA API: Origen y Ubicación */}
            <p><strong>Origen:</strong> {character.origin?.name}</p>
            <p><strong>Última ubicación:</strong> {character.location?.name}</p>
          </div>

          <button 
            onClick={() => navigate(-1)} 
            style={{ 
              marginTop: '20px', 
              padding: '10px 20px', 
              backgroundColor: '#f5b041', 
              border: 'none', 
              borderRadius: '5px', 
              cursor: 'pointer',
              fontWeight: 'bold',
              color: '#24282f'
            }}
          >
            Volver atrás
          </button>
        </div>
      ) : (
        <p>Cargando detalles del personaje...</p>
      )}
    </div>
  )
}

export default CharacterDetails;
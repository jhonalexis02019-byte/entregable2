import React from 'react'
import './Header.css'

const Header = () => {

  return (

    <header className='header'>

      <div className='overlay'>

        <h1 className='header-title'>
          Rick and Morty Universe
        </h1>

        <p className='header-subtitle'>
          Consumiendo la API de Rick and Morty
        </p>

      </div>

    </header>

  )
}

export default Header
import { NavLink } from 'react-router-dom'
import './Nav.css'

const Nav = () => {

  return (

    <nav className="main-nav">

      <ul>

        <li>

          <NavLink
            to="/characters"
            className={({ isActive }) =>
              isActive ? 'active-link' : ''
            }
          >
            Personajes
          </NavLink>

        </li>

        <li>

          <NavLink
            to="/filter-species"
            className={({ isActive }) =>
              isActive ? 'active-link' : ''
            }
          >
            Filtrar por especie
          </NavLink>

        </li>

      </ul>

    </nav>

  )
}

export default Nav
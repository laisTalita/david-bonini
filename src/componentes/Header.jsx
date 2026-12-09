import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/logo.png'
import BotaoAcao from './BotaoAcao'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header>
      <div className="header-container">

        <div className="container-logo">
          <NavLink  to="/" onClick={closeMenu}>
            <img src={logo} alt="David Bonini" />
          </NavLink >
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
        >
          Menu
        </button>

        <nav
          id="header-navigation"
          className={menuOpen ? 'nav-menu active' : 'nav-menu'}
        >
          <ul>
            <li><NavLink  to="/" onClick={closeMenu}>Início</NavLink ></li>
            <li><NavLink  to="/sobre" onClick={closeMenu}>Sobre</NavLink ></li>
            <li><NavLink  to="/especialidades" onClick={closeMenu}>Especialidades</NavLink ></li>
            <li><NavLink  to="/blog" onClick={closeMenu}>Blog</NavLink ></li>
          </ul>

          
          <BotaoAcao/>
        </nav>

        <BotaoAcao className="agendarWhatsDesktop" />


      </div>
    </header>
  )
}

export default Header
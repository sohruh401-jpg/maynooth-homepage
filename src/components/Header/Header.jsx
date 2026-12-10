import { useState } from 'react'
import { navLinks, headerIcons } from '../../data.js'
import './Header.css'

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="/" className="header__logo">
          <img src="/images/logo.png" alt="Maynooth" width="122" height="24" />
        </a>

        <nav className={open ? 'header__nav header__nav--open' : 'header__nav'}>
          <ul className="header__list">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={link.href} className="header__link" onClick={() => setOpen(false)}>
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__icons">
          {headerIcons.map((item) => (
            <button key={item.id} className="header__icon" type="button" aria-label={item.label}>
              <img src={item.icon} alt="" width="20" height="20" />
            </button>
          ))}

          <button
            className={open ? 'burger burger--open' : 'burger'}
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header

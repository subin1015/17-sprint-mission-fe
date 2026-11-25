import { NavLink } from 'react-router-dom'
import Logo from './Logo'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <nav className="header-nav">
          <Logo className="header-logo" />
          <ul className="header-menu">
            <li>
              <a href="#">자유게시판</a>
            </li>
            <li>
              <NavLink to="/items" end>
                중고마켓
              </NavLink>
            </li>
          </ul>
        </nav>
        <button type="button" className="header-login">
          로그인
        </button>
      </div>
    </header>
  )
}

export default Header

import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import logoMobile from '../assets/logo-mobile.png'

function Logo({ className }) {
  return (
    <Link to="/" className={className}>
      <picture>
        <source media="(max-width: 743px)" srcSet={logoMobile} />
        <img src={logo} alt="판다마켓" />
      </picture>
    </Link>
  )
}

export default Logo

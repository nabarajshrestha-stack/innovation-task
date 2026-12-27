import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="header">
      <div className="container row">
        <Link to="/#home" className="logo">
          Aadim Innovation
        </Link>

        <nav className="nav">
          <Link to="/#home">Home</Link>
          <Link to="/#about">About</Link>
          <Link to="/#features">Services</Link>
          <Link to="/#products">Products</Link>
          <Link to="/pop">Popup</Link>
          <Link to="/state">State</Link>
          <Link to="/render">Render</Link>
          <Link to="/#contact">Contact</Link>
        </nav>
      </div>
    </header>
  )
}

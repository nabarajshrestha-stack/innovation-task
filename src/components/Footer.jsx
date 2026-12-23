import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container row">
        <p>© Aadim Innovation</p>

        <nav className="links">
          <Link to="/#home">Home</Link>
          <Link to="/#contact">Contact</Link>
        </nav>
      </div>
    </footer>
  )
}

import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <p className="tag">Simple • Clean • Fast</p>

        <h1>Simple websites for modern businesses.</h1>

        <p>
          We design and build fast, clean websites that are easy for your
          customers to use.
        </p>

        <Link to="/#contact" className="btn">
          Get in Touch
        </Link>
      </div>
    </section>
  )
}

import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <p className="tag">Simple • Clean • Fast</p>

        <h1>Simple websites for modern businesses.</h1>

        <p>
          We design and build fast, clean websites that are easy for your
          customers to use. Explore quality products with clear prices, real
          ratings and complete details before you buy.
        </p>

        <div className="hero-actions">
          <Link to="/home#contact" className="btn">
            Get in Touch
          </Link>
          <Link to="/home#products" className="btn btn-outline">
            Browse Products
          </Link>
        </div>

        <div className="hero-stats">
          <div>
            <strong>12+</strong>
            <span>Featured products</span>
          </div>
          <div>
            <strong>4.5★</strong>
            <span>Average rating</span>
          </div>
          <div>
            <strong>24/7</strong>
            <span>Customer support</span>
          </div>
        </div>
      </div>
    </section>
  )
}

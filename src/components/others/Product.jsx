import { Link } from 'react-router-dom'
import products from '../../data/products.jsx'
import SectionHeading from './SectionHeading.jsx'

function addCommas(number) {
  return number.toLocaleString('en-US')
}

export default function Product() {
  return (
    <div id="products" className="product-page">
      <div className="container">
        <SectionHeading
          eyebrow="Products"
          title="Featured products"
          subtitle="Browse popular products with clear prices, ratings and details."
        />
      </div>
      <div className="product-grid">
        {products.map((product, index) => (
          <article key={product.name} className="product-card">
            <img
              className="product-image"
              src={product.image}
              alt={product.name}
            />

            <div className="product-info">
              <p className="product-category">{product.category}</p>
              <h3 className="product-title">{product.name}</h3>

              <div className="product-price-row">
                <span className="product-price">Rs.{addCommas(product.price)}</span>

                {product.discount > 0 && (
                  <span className="product-discount">-{product.discount}%</span>
                )}
              </div>

              <p className="product-description">{product.description}</p>

              <div className="product-rating">
                <span className="product-stars">{product.stars}</span>

                {product.reviews > 0 && (
                  <span className="product-reviews">({product.reviews})</span>
                )}
              </div>
              <Link
                to={`/detail-page/${index}`}
                state={{ product }}
                className="product-link"
              >
                View Details
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

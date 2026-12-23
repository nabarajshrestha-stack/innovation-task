// Import the CSS file for this component
import { Link } from 'react-router-dom'
import products from '../data/products'
import './Product.css'

// This array holds all the products we want to show on the page.
// Each product is an object with a few simple details.

// Helper function to add commas to big prices.
// Example: 2100 becomes "2,100"
function addCommas(number) {
  return number.toLocaleString('en-US')
}

// This is the main component that shows the product grid.
export default function Product() {
  return (
    // Gray background that covers the whole area
    <div className="product-page">
      {/* Flex container that places all cards in a row and wraps them */}
      <div className="product-grid">
        {/* Loop over every product and create one card for each */}
        {products.map((product, index) => (
          <article key={product.name} className="product-card">
            {/* Product image */}
            <img
              className="product-image"
              src={product.image}
              alt={product.name}
            />

            {/* Product details (title, price, rating) */}
            <div className="product-info">
              {/* Product name */}
              <h3 className="product-title">{product.name}</h3>

              {/* Price and discount on the same line */}
              <div className="product-price-row">
                <span className="product-price">Rs.{addCommas(product.price)}</span>

                {/* Only show the discount if it is more than 0 */}
                {product.discount > 0 && (
                  <span className="product-discount">-{product.discount}%</span>
                )}
              </div>

              {/* Stars and number of reviews */}
              <div className="product-rating">
                <span className="product-stars">{product.stars}</span>

                {/* Only show review count if it is more than 0 */}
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



import React, { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import products from '../data/products'
import './Product.css'

export default function DetailPage() {
  const location = useLocation()
  const { index } = useParams()
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')
  const fallback = products[Number(index)]
  const product = { ...fallback, ...location.state?.product }
  const currentIndex = Number(index)
  const related = products
    .map((item, itemIndex) => ({ item, itemIndex }))
    .filter(({ itemIndex }) => itemIndex !== currentIndex)
    .slice(0, 4)

  if (!product.name) {
    return (
      <div className="detail-page">
        <h1>Product not found</h1>
        <Link to="/home#products" className="btn">Back to Products</Link>
      </div>
    )
  }

  return (
    <div className="detail-page detail-product-page">
      <div className="detail-layout">
        <div className="detail-media">
          <img className="detail-image" src={product.image} alt={product.name} style={{ width: '100%', height: 'auto' }} />
        </div>
        <div className="detail-content">
          <p className="product-category">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="product-price">Rs.{typeof product.price === 'number' ? product.price.toLocaleString('en-US') : product.price}</p>
          {product.discount > 0 && <p className="product-discount">-{product.discount}% off</p>}
          <p className="product-rating"><span className="product-stars">{product.stars}</span> {product.reviews > 0 && <span className="product-reviews">({product.reviews} reviews)</span>}</p>
          <p>{product.description}</p>
          <div className="detail-info">
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Availability:</strong> In stock</p>
            <p><strong>Delivery:</strong> 2-5 business days</p>
            <p><strong>Returns:</strong> 7-day easy return</p>
            <p><strong>Payment:</strong> Cash on delivery available</p>
          </div>
          <div className="quantity-row">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)}>+</button>
          </div>
          <div className="detail-actions">
            <button className="btn" onClick={() => setMessage(`Added ${quantity} item(s) to cart.`)}>Add to Cart</button>
            <button className="btn" onClick={() => setMessage(`Order placed for ${quantity} item(s).`)}>Buy Now</button>
          </div>
          {message && <p className="detail-message">{message}</p>}
          <Link to="/home#products" className="btn">Back to Products</Link>
        </div>
      </div>
      <h2 className="related-title">Related Products</h2>
      <div className="related-grid">
        {related.map(({ item, itemIndex }) => (
          <Link key={item.name} to={`/detail-page/${itemIndex}`} state={{ product: item }} className="related-card">
            <img src={item.image} alt={item.name} />
            <p>{item.name}</p>
            <p className="product-price">Rs.{item.price.toLocaleString('en-US')}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

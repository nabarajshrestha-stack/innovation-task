import React, {useState} from 'react'

export default function SelectedProduct({product, onClose}) {
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-box" onClick={(event) => event.stopPropagation()}>
        <h1>{product.name}</h1>
        <img src={product.image} alt={product.name} style={{height:"140px",width:"140px",objectFit:"contain"}} />
        <p className="product-rating"><span className="product-stars">{product.stars}</span> {product.reviews > 0 && <span className="product-reviews">({product.reviews} reviews)</span>}</p>
        <p>{product.description}</p>
        <p className="product-price">Rs.{product.price.toLocaleString('en-US')} {product.discount > 0 && <span className="product-discount">{product.discount}% off</span>}</p>
        <div className="popup-details">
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
        <button className="btn" onClick={onClose}>Close</button>
      </div>
    </div>
  )
}

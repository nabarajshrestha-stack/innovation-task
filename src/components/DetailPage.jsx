import React from 'react'
import { useLocation, useParams } from 'react-router-dom'
import products from '../data/products'

export default function DetailPage() {
  const location = useLocation()
  const { index } = useParams()
  const product = location.state?.product ?? products[Number(index)]

  if (!product) {
    return <h1>Product not found</h1>
  }

  return (
    <div>
        <h1>{product.name}</h1>
        <img src={product.image} style={{ width: '100%', height: 'auto' }} />
        <p>{product.price}</p>
        <p>{product.description}</p>
    </div>
  )
}

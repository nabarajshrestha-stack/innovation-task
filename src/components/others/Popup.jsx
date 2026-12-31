import React, {useState} from 'react'
import SelectedProduct from './SelectedProduct.jsx'
import products from '../../data/products.jsx'

export default function Popup() {
  let [selectedProduct, setSelectedProduct] = useState(null)

  return (
    <>
  <div style={{display:"flex",justifyContent:"space-evenly",margin:"10px" ,flexWrap:"wrap"}}>

       {products.map((product)=>(
            <div 
              key={product.name}
              className="popup-product-card"
              style={{minHeight:"600px", height:"auto", width:"400px",border:"2px solid black",margin:"10px",padding:"10px"}}>
                <img src={product.image} alt={product.name} style={{height:"260px",width:"100%",objectFit:"contain"}} />
                <p>{product.category}</p>
                <h1>{product.name}</h1>
                <h3>Rs.{product.price.toLocaleString("en-US")}</h3>
                <p>{product.stars} {product.reviews > 0 && `(${product.reviews})`}</p>
                {product.discount > 0 && <p>{product.discount}% off</p>}
                <p>{product.description}</p>
                <button onClick ={()=>setSelectedProduct(product)}>View Details</button>
                
     </div>

        ))}      
    </div>

    {selectedProduct && 
    <SelectedProduct 
    product={selectedProduct}
    onClose={() => setSelectedProduct(null)}
    />
    }
    </>
  )
}

  

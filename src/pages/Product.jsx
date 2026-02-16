import React from 'react'
import Products from '../data/Product.js';
import { Link } from 'react-router-dom';
import './Product.css';
function Product() {
  return (
   <div>
    <h1>Products</h1>
    <div className='product-container'>
        {Products.map((product)=>(
           <div key={product.id} className='product-card'>
            <h3>{product.name}</h3>
            <p>Price:{product.price}</p>
            <Link to={`/Products/${product.id}`}>
            <button>View Details</button>
            </Link>
           </div>
        ))}
    </div>
   </div>
  )
}

export default Product
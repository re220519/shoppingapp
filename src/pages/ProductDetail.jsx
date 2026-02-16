import React from 'react'
import { useParams ,useNavigate} from 'react-router-dom';
import Products from "../data/Product";
//import {CartContext} from '../context/CartContext';
//import { useContext } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

function ProductDetail() {
    const {id}=useParams();
    //const {addToCart}=useContext(CartContext)
    const navigate=useNavigate()
       const dispatch=useDispatch();
    const product=Products.find(
        (item)=>item.id === Number(id)
    );
    function handleAddToCart(){
        //addToCart(product)
           dispatch(addToCart(product))
        alert("product added to cart");
    }
  return (
    <>
    <div style={{
        background:"white",
        padding:"30px",
        borderRadius:"8px",
        maxWidth:"600px"
    }}>
        <button onClick={()=>navigate(-1)}
            style={{
                marginBottom:"15px",
                padding:"6px 12px",
                cursor:"pointer",
            }}>Back</button>
        <h1>{product.name}</h1>
        <p>price:{product.price}</p>
        <p>{product.description}</p>
        <button onClick={handleAddToCart}
        style={{
            padding:"10px 15px",
            background:"#ff6600",
            color:"white",
            border:"none",
            cursor:"pointer"
        }}>Add To Cart</button>
    </div>
    </>
  )
}

export default ProductDetail
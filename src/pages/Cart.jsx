//import React, { useContext } from 'react'
import { useSelector } from 'react-redux';
import { CartContext } from '../context/CartContext'
import { useNavigate } from 'react-router-dom';


function Cart() {
    /*const {cartItems}=useContext(CartContext)*/
    const cartItems=useSelector((state)=>state.cart.items)
    const navigate=useNavigate();
    if(cartItems.length===0){
        return <h2>Your cart is empty</h2>
    }
    const totalAmount=cartItems.reduce(
        (sum,item)=>sum+item.price,0
    )
  return (
    <div style={{
        maxWidth:"700px"
    }}>
        <h1>Cart</h1>
        {cartItems.map((item,index)=>(
            <div
            key={index}
            style={{
                background:"white",
                padding:"15px",
                marginBottom:"10px",
                borderRadius:"6px"
            }}>
                <h3>{item.name}</h3>
                <p>{item.price}</p>

                 </div>
        ))}
        <hr/>
        <h2>Total Amount:{totalAmount}</h2>
        <button onClick={()=>navigate("/checkout")}
            style={{
                padding:"12px 20px",
                background:"#28a745",
                color:"white",
                border:"none",
                cursor:"pointer",
                marginTop:"10px"
            }}>
 Proceed to Checkout
        </button>

    </div>
  )
}

export default Cart
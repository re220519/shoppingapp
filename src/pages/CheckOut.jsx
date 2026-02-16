import React from 'react'
//import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useSelector } from 'react-redux';
function CheckOut() {
    //const {cartItems}=useContext(CartContext)
    const cartItems=useSelector((state)=>state.cart.items)
    const totalAmount=cartItems.reduce((sum,item)=>sum+item.price,0)
  return (
    <>
    <div style={{maxWidth:"600px"}}>
        <h1>CheckOut</h1>
        <p>Please review your order before payment</p>
        <hr />
        {
            cartItems.map((item,index)=>(
                <p key={index}>
                    {item.name}-{item.price}
                    </p>
            ))
        }
        <hr />
        <h2>Total Payable:{totalAmount}</h2>
        <button style={{
            padding:"12px 20px",
            background:"#007bff",
            color:"white",
            border:"none",
            cursor:"pointer",
            marginTop:"10px"
        }}>Pay Now</button>
    </div>
    </>
  )
}

export default CheckOut
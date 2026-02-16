import React from 'react'
import { NavLink,useNavigate } from 'react-router-dom'
import './Navbar.css';
import Home from '../pages/Home';
import Product from '../pages/Product';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import ProductDetail from '../pages/ProductDetail';
import Cart from '../pages/Cart';
//import { useContext } from 'react';
import { useSelector } from 'react-redux';
import { CartContext } from '../context/CartContext';

function Navbar() {
   // const {cartItems}=useContext(CartContext)
   const cartItems=useSelector((state)=>state.cart.items)
      const navigate=useNavigate()
      const isLoggedIn=localStorage.getItem("isLoggedIn")
    function handleLogout(){
        localStorage.removeItem("isLoggedIn")
        navigate("/login")
    }
  return (
    <div className='Navbar'>
        <h2 className='logo'>MiniShop</h2>
        <div className='nav-links'>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/products">Products</NavLink>
            {!isLoggedIn && 
            <NavLink to="/login">Login</NavLink>
            }
           {isLoggedIn &&
           <NavLink to="/dashboard">Dashboard</NavLink>}
           <button onClick={handleLogout}>Logout</button>
           <NavLink to="/cart">Cart ({cartItems.length})</NavLink>
        </div>
    </div>
  )
}

export default Navbar
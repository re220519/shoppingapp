import { useState } from "react"
import { CartContext } from "./CartContext";
function CartProvider({children}) {
    const [cartItems,setCartItems]=useState([])
    function addToCart(product){
        setCartItems([...cartItems,product])
    }

  return (
    <div>
        <CartContext.Provider value={{cartItems,addToCart}}>
          {children}
        </CartContext.Provider>
    </div>
  )
}

export default CartProvider;
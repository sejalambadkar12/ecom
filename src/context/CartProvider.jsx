import { useState } from "react";

import { CartContext } from "./cartContext";

function CartProvider({ children }) {

  // Cart State

  const [cart, setCart] = useState([]);

  // Orders State

  const [orders, setOrders] = useState([]);

  // Add To Cart

  const addToCart = (product) => {

    setCart([...cart, product]);

  };

  // Place Order

  const placeOrder = () => {

    setOrders([...orders, ...cart]);

    setCart([]);

  };

  return (

    <CartContext.Provider
      value={{
        cart,
        addToCart,
        orders,
        placeOrder,
      }}
    >

      {children}

    </CartContext.Provider>

  );

}

export default CartProvider;
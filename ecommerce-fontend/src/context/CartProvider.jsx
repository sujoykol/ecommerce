import { useState, useEffect } from "react";
import { CartContext } from "./CartContext";

function CartProvider({ children }) {

  const [cart, setCart] = useState(() => {
    const storedCart = sessionStorage.getItem("cart");
    return storedCart ? JSON.parse(storedCart) : [];
  });

  useEffect(() => {
    sessionStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

 const addToCart = (product, quantity = 1) => {
  const exist = cart.find(item => item.id === product.id);

  if (exist) {
    setCart(
      cart.map(item =>
        item.id === product.id
          ? { ...item, qty: item.qty + quantity }
          : item
      )
    );
  } else {
    setCart([...cart, { ...product, qty: quantity }]);
  }
};

  const increaseQty = (id) => {
  setCart(
    cart.map(item =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    )
  );
};

const decreaseQty = (id) => {
  setCart(
    cart
      .map(item =>
        item.id === id ? { ...item, qty: item.qty - 1 } : item
      )
      .filter(item => item.qty > 0)
  );
};

const removeFromCart = (id) => {
  setCart(cart.filter(item => item.id !== id));
};
const clearCart = () => {
  setCart([]);
};

  return (
    <CartContext.Provider value={{ cart, addToCart, increaseQty, decreaseQty, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
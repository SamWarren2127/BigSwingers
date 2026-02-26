/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';

export const CartContext = createContext(null);

// useCart is a custom hook — call it inside any component to access the cart
export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  // Rehydrate cart from sessionStorage on first load
  const [cartItems, setCartItems] = useState(() => {
    const saved = sessionStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Helper: update state AND keep sessionStorage in sync
  function updateCart(updater) {
    setCartItems((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      sessionStorage.setItem('cart', JSON.stringify(next));
      return next;
    });
  }

  function addToCart(product) {
    updateCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function removeFromCart(productId) {
    updateCart((prev) => prev.filter((item) => item.id !== productId));
  }

  function updateQty(productId, qty) {
    if (qty <= 0) return removeFromCart(productId);
    updateCart((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, qty } : item))
    );
  }

  function clearCart() {
    updateCart([]);
  }

  // Total number of items (sum of quantities)
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  // Total price
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQty, clearCart, cartCount, cartTotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

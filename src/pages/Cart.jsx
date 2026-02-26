import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const { cartItems, removeFromCart, updateQty, clearCart, cartTotal } = useCart();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [checkedOut, setCheckedOut] = useState(false);
  const [orderSummary, setOrderSummary] = useState(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');

  async function handleCheckout() {
    setCheckoutLoading(true);
    setCheckoutError('');

    try {
      const res = await fetch('https://fakestoreapi.com/carts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 1, // FakeStoreAPI uses numeric user IDs 1-10
          date: new Date().toISOString().split('T')[0],
          products: cartItems.map((item) => ({
            productId: item.id,
            quantity: item.qty,
          })),
        }),
      });

      if (!res.ok) throw new Error('Order failed');

      const data = await res.json();

      // Save snapshot before clearing cart
      setOrderSummary({ items: cartItems, total: cartTotal, orderId: data.id });
      clearCart();
      setCheckedOut(true);
    } catch {
      setCheckoutError('Something went wrong placing your order. Please try again.');
    } finally {
      setCheckoutLoading(false);
    }
  }

  // ── Order confirmed screen ──────────────────────────────────────────────
  if (checkedOut) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="font-heading text-3xl font-black text-forest-600 mb-2">Order Confirmed!</h1>
        <p className="text-gray-500 mb-2">
          Thanks for your purchase. Your clubs are on the way.
        </p>
        {orderSummary.orderId && (
          <p className="text-sm text-sand-600 font-mono mb-8">
            Order ID: <span className="font-bold text-bark">#{orderSummary.orderId}</span>
          </p>
        )}

        {/* Order summary */}
        <div className="bg-white rounded-xl shadow p-6 text-left mb-8">
          <h2 className="font-semibold text-bark mb-4">Order Summary</h2>
          <div className="space-y-2">
            {orderSummary.items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm text-gray-600">
                <span>
                  {item.name}{' '}
                  <span className="text-gray-400">× {item.qty}</span>
                </span>
                <span className="font-medium text-gray-800">
                  ${(item.price * item.qty).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t border-sand-300 mt-4 pt-4 flex justify-between font-bold text-forest-600 text-lg">
            <span>Total Paid</span>
            <span>${orderSummary.total.toFixed(2)}</span>
          </div>
        </div>

        <Link
          to="/shop"
          className="bg-green-700 hover:bg-green-800 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="text-gray-400 text-2xl mb-4">Your cart is empty 🛍️</p>
        <Link
          to="/shop"
          className="bg-forest-600 hover:bg-forest-500 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="font-heading text-4xl font-black text-bark mb-8">Your Cart</h1>

      <div className="space-y-4">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow p-4"
          >
            {/* Top row: image + info */}
            <div className="flex items-start gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-800 truncate">{item.name}</h3>
                <p className="text-gray-500 text-sm">{item.brand}</p>
                <p className="text-forest-600 font-bold mt-1">${item.price.toFixed(2)}</p>
              </div>
              {/* Remove — top right on all sizes */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-400 hover:text-red-600 text-xl flex-shrink-0"
                aria-label="Remove item"
              >
                ×
              </button>
            </div>

            {/* Bottom row: qty controls + line total */}
            <div className="flex items-center justify-between mt-3 pl-20 sm:pl-24">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQty(item.id, item.qty - 1)}
                  className="w-8 h-8 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 flex items-center justify-center font-bold"
                >
                  −
                </button>
                <span className="w-6 text-center font-semibold">{item.qty}</span>
                <button
                  onClick={() => updateQty(item.id, item.qty + 1)}
                  className="w-8 h-8 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 flex items-center justify-center font-bold"
                >
                  +
                </button>
              </div>
              <span className="font-semibold text-gray-800">
                ${(item.price * item.qty).toFixed(2)}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-8 bg-gray-50 rounded-xl p-6 flex flex-col gap-4">
        {checkoutError && (
          <p className="text-red-500 text-sm">{checkoutError}</p>
        )}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-gray-400 text-sm">Order Total</p>
            <p className="font-heading text-4xl font-black text-forest-600">${cartTotal.toFixed(2)}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={clearCart}
              className="border border-sand-400 text-gray-500 hover:bg-sand-300 px-5 py-2 rounded-lg font-medium transition-colors"
            >
              Clear Cart
            </button>
          {isLoggedIn ? (
            <button
              className="bg-forest-600 hover:bg-forest-500 disabled:bg-forest-300 text-white font-semibold px-8 py-2 rounded-lg transition-colors flex items-center gap-2"
              onClick={handleCheckout}
              disabled={checkoutLoading}
            >
              {checkoutLoading ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Placing Order...
                </>
              ) : 'Checkout'}
            </button>
          ) : (
            <button
              className="bg-sand-500 hover:bg-sand-400 text-bark font-semibold px-8 py-2 rounded-lg transition-colors"
              onClick={() => navigate('/login', { state: { from: '/cart' } })}
            >
              Sign in to Checkout
            </button>
          )}
        </div>
      </div>
    </div>
  </div>
  );
}

import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { cartCount } = useCart();
  const { user, logout, isLoggedIn } = useAuth();

  return (
    <nav className="bg-forest-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-heading text-2xl font-bold tracking-tight text-white">
          🏌️ BigSwingers
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-6 text-sm font-medium">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'underline underline-offset-4 text-sand-300' : 'hover:text-sand-300 transition-colors'
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              isActive ? 'underline underline-offset-4 text-sand-300' : 'hover:text-sand-300 transition-colors'
            }
          >
            Shop
          </NavLink>
          <Link to="/cart" className="relative hover:text-sand-300 transition-colors">
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-sand-500 text-forest-600 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Auth */}
          {isLoggedIn ? (
            <div className="flex items-center gap-3 border-l border-forest-500 pl-4">
              <span className="text-sand-300 text-xs">👋 {user.username}</span>
              <button
                onClick={logout}
                className="text-xs bg-forest-700 hover:bg-forest-500 border border-forest-400 px-3 py-1 rounded-lg transition-colors"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `border border-sand-500 text-sand-300 px-3 py-1 rounded-lg text-xs transition-colors ${
                  isActive ? 'bg-forest-500' : 'hover:bg-forest-500'
                }`
              }
            >
              Sign In
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}

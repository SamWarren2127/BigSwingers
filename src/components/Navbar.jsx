import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { cartCount } = useCart();
  const { user, logout, isLoggedIn } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on navigation
  function closeMenu() { setMenuOpen(false); }

  const linkClass = ({ isActive }) =>
    isActive ? 'text-sand-300 underline underline-offset-4' : 'hover:text-sand-300 transition-colors';

  return (
    <nav className="bg-forest-600 text-white shadow-md relative z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="font-heading text-2xl font-bold tracking-tight text-white">
          🏌️ BigSwingers
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/shop" className={linkClass}>Shop</NavLink>
          <Link to="/cart" className="relative hover:text-sand-300 transition-colors">
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-sand-500 text-forest-600 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          {isLoggedIn ? (
            <div className="flex items-center gap-3 border-l border-forest-500 pl-4">
              <span className="text-sand-300 text-xs">👋 {user.username}</span>
              <button onClick={logout} className="text-xs bg-forest-700 hover:bg-forest-500 border border-forest-400 px-3 py-1 rounded-lg transition-colors">
                Sign Out
              </button>
            </div>
          ) : (
            <NavLink to="/login" className={({ isActive }) =>
              `border border-sand-500 text-sand-300 px-3 py-1 rounded-lg text-xs transition-colors ${isActive ? 'bg-forest-500' : 'hover:bg-forest-500'}`
            }>
              Sign In
            </NavLink>
          )}
        </div>

        {/* Mobile right side: cart icon + hamburger */}
        <div className="flex items-center gap-4 md:hidden">
          <Link to="/cart" onClick={closeMenu} className="relative hover:text-sand-300 transition-colors text-sm font-medium">
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-sand-500 text-forest-600 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="p-1 rounded focus:outline-none"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              // X icon
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Hamburger icon
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden bg-forest-700 border-t border-forest-500 px-4 py-4 flex flex-col gap-4 text-sm font-medium">
          <NavLink to="/" end className={linkClass} onClick={closeMenu}>Home</NavLink>
          <NavLink to="/shop" className={linkClass} onClick={closeMenu}>Shop</NavLink>
          {isLoggedIn ? (
            <>
              <span className="text-sand-300 text-xs">👋 {user.username}</span>
              <button onClick={() => { logout(); closeMenu(); }} className="text-left text-xs bg-forest-600 hover:bg-forest-500 border border-forest-400 px-3 py-2 rounded-lg transition-colors w-fit">
                Sign Out
              </button>
            </>
          ) : (
            <NavLink to="/login" onClick={closeMenu} className={({ isActive }) =>
              `border border-sand-500 text-sand-300 px-3 py-2 rounded-lg text-xs transition-colors w-fit ${isActive ? 'bg-forest-500' : 'hover:bg-forest-500'}`
            }>
              Sign In
            </NavLink>
          )}
        </div>
      )}
    </nav>
  );
}

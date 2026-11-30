import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  FiChevronDown,
  FiHeart,
  FiLock,
  FiLogOut,
  FiMenu,
  FiShoppingCart,
  FiUser,
  FiX,
} from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

const publicLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/categories', label: 'Categories' },
  { to: '/brands', label: 'Brands' },
]

const privateLinks = [
  { to: '/cart', label: 'Cart' },
  { to: '/wishlist', label: 'Wishlist' },
  { to: '/orders', label: 'Orders' },
]

export default function Navbar() {
  const { token, user, logout } = useAuth()
  const { count: cartCount } = useCart()
  const { count: wishlistCount } = useWishlist()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)

  const links = token ? [...publicLinks, ...privateLinks] : publicLinks

  const linkClass = ({ isActive }) =>
    `px-2 py-1 text-sm font-medium transition-colors ${
      isActive ? 'text-main' : 'text-gray-600 hover:text-main'
    }`

  const handleLogout = () => {
    logout()
    setAccountOpen(false)
    setMenuOpen(false)
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-gray-900">
          <span className="bg-main text-white rounded-lg p-1.5">
            <FiShoppingCart size={18} />
          </span>
          Fresh<span className="text-main">Cart</span>
        </Link>

        {/* desktop links */}
        <ul className="hidden lg:flex items-center gap-4">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.to === '/'} className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {token && (
            <>
              <Link to="/wishlist" className="relative p-2 text-gray-600 hover:text-main" aria-label="Wishlist">
                <FiHeart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <Link to="/cart" className="relative p-2 text-gray-600 hover:text-main" aria-label="Cart">
                <FiShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-main text-white text-[10px] min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* account dropdown */}
              <div className="relative hidden lg:block">
                <button
                  onClick={() => setAccountOpen((open) => !open)}
                  className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-main cursor-pointer"
                >
                  <FiUser size={18} />
                  <span className="max-w-24 truncate">{user?.name?.split(' ')[0] || 'Account'}</span>
                  <FiChevronDown size={14} />
                </button>
                {accountOpen && (
                  <>
                    <div className="fixed inset-0" onClick={() => setAccountOpen(false)} />
                    <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-100 rounded-lg shadow-lg py-1 text-sm">
                      <Link
                        to="/account"
                        onClick={() => setAccountOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50"
                      >
                        <FiUser size={15} /> My account
                      </Link>
                      <Link
                        to="/change-password"
                        onClick={() => setAccountOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50"
                      >
                        <FiLock size={15} /> Change password
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2 text-left text-red-600 hover:bg-gray-50 cursor-pointer"
                      >
                        <FiLogOut size={15} /> Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            </>
          )}

          {!token && (
            <div className="hidden lg:flex items-center gap-3 text-sm font-medium">
              <Link to="/login" className="text-gray-700 hover:text-main">
                Login
              </Link>
              <Link to="/register" className="btn-main !py-1.5 !px-4">
                Register
              </Link>
            </div>
          )}

          <button
            className="lg:hidden p-2 text-gray-700 cursor-pointer"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </nav>

      {/* mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-3 flex flex-col gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={linkClass}
            >
              {link.label}
            </NavLink>
          ))}
          {token ? (
            <>
              <NavLink to="/account" onClick={() => setMenuOpen(false)} className={linkClass}>
                My account
              </NavLink>
              <NavLink to="/change-password" onClick={() => setMenuOpen(false)} className={linkClass}>
                Change password
              </NavLink>
              <button onClick={handleLogout} className="px-2 py-1 text-sm font-medium text-left text-red-600 cursor-pointer">
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={() => setMenuOpen(false)} className={linkClass}>
                Login
              </NavLink>
              <NavLink to="/register" onClick={() => setMenuOpen(false)} className={linkClass}>
                Register
              </NavLink>
            </>
          )}
        </div>
      )}
    </header>
  )
}

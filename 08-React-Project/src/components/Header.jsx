import { Link } from 'react-router';
import navLogo from '../assets/images.png';
import { useAuth } from '../context/AuthContext';
import { cartsCount, useCartStor } from '../store/cartStore';
export default function Header({ storeName }) {
  // const storeName = 'Kayfa store';

  const { user, logout } = useAuth();
  console.log('user header', user);
  const cartCount = useCartStor(cartsCount);
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <img
            src={navLogo}
            alt={`${storeName} logo`}
            className="w-12 h-12 object-contain rounded-lg"
          />
        </Link>
        <nav className="flex gap-6 text-lg font-medium text-gray-600">
          <Link to="/" className="hover:text-indigo-600 transition-colors">
            Home
          </Link>
          <Link
            to="/products"
            className="hover:text-indigo-600 transition-colors"
          >
            Products
          </Link>
          <Link to="/cart" className="hover:text-indigo-600 transition-colors">
            Cart({cartCount})
          </Link>

          {user ? (
            <>
              <span>Hola,{user.firstName}</span>
              <button onClick={logout}>logout</button>
            </>
          ) : (
            <Link
              to="/login"
              className="hover:text-indigo-600 transition-colors"
            >
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

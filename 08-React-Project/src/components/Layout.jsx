import { Outlet } from 'react-router';
import Footer from './Footer';
import Header from './Header';

export default function Layout({ storeName, cartCount }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header storeName={storeName} cartCount={cartCount} />

      <main className="flex-grow">
        <Outlet />
      </main>

      <Footer storeName={storeName} />
    </div>
  );
}

import { Route, Routes } from 'react-router';
import './App.css';
import Layout from './components/Layout';
import CartPage from './pages/CartPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import ProudctPage from './pages/ProductPage';

function App() {
  return (
    <Routes>
      <Route element={<Layout storeName="Kayfa Store" />}>
        <Route index element={<HomePage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="/products/:id" element={<ProudctPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;

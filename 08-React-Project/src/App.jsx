import { useState } from 'react';
import { Route, Routes } from 'react-router';
import './App.css';
import Layout from './components/Layout';
import CartPage from './pages/CartPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ProudctPage from './pages/ProductPage';

function App() {
  const [cart, setCart] = useState([]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  function addToCart(product) {
    const exists = cart.find((item) => item.id === product.id);

    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        ),
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  }
  function decreaseQty(id) {
    setCart(
      cart.map((item) =>
        item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item,
      ),
    );
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  return (
    <Routes>
      <Route element={<Layout storeName="Kayfa Store" cartCount={cartCount} />}>
        <Route index element={<HomePage onAdd={addToCart} />} />
        <Route
          path="cart"
          element={
            <CartPage
              cart={cart}
              onAdd={addToCart}
              onDecrease={decreaseQty}
              onRemove={removeFromCart}
            />
          }
        />
        <Route
          path="/products/:id"
          element={<ProudctPage onAdd={addToCart} />}
        />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;

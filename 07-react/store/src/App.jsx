import { useState } from 'react';
import './App.css';
import Cart from './components/Cart';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import SearchBar from './components/SearchBar';
import { useFetch } from './Hooks/useFetch';

const api_url = import.meta.env.VITE_API_URL;
console.log(api_url);

function App() {
  const storeName = 'asdasdsad store';
  const bio = 'All things Here';
  const [cart, setCart] = useState([]);
  const [query, setQuery] = useState('');
  const { data, error, loading } = useFetch(`${api_url}/products`);

  const products = data?.products ?? [];

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const searchedProducts = products.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase()),
  );
  const cats = searchedProducts.map((product) => product.category);

  const categories = cats.filter((item, index) => {
    return cats.indexOf(item) === index;
  });

  console.log(searchedProducts);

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

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header storeName={storeName} cartCount={cartCount} />

      <main className="flex-grow">
        <Hero storeName={storeName} bio={bio} />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <SearchBar query={query} onQueryChange={setQuery} />
          {searchedProducts.length}
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2>Your Cart</h2>
          <Cart cart={cart} onRemove={removeFromCart} />
        </section>
        {categories.map((category) => (
          <section
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
            key={category}
          >
            <h2 className="text-4xl mx-auto font-bold text-gray-900 ">
              {category}
            </h2>
            <div className="">
              <ProductGrid
                products={searchedProducts.filter(
                  (product) => product.category === category,
                )}
                onAdd={addToCart}
              />
            </div>
          </section>
        ))}
      </main>

      <Footer storeName={storeName} />
    </div>
  );
}

export default App;

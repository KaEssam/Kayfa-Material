import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { getProducts } from '../api/products';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';

export default function HomePage({ onAdd }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('all');
  // const { data, error, loading } = useFetch(`${api_url}/products?limit=20`);

  const { data, isPending, isError, error, refetch } = useQuery({
    queryFn: () => getProducts(),
    queryKey: ['products'],
  });

  const products = data?.products ?? [];

  const categories = [...new Set(products.map((product) => product.category))];

  const filteredProducts = products.filter(
    (product) =>
      (selected === 'all' || product.category === selected) &&
      product.title.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <Hero storeName="Kayfa Store" bio="All Things Here" />

      <div
        id="products"
        className="max-w-7xl mx-auto scroll-mt-24 px-4 sm:px-6 lg:px-8 py-12"
      >
        <SearchBar query={query} onQueryChange={setQuery} />

        {isError ? (
          <p className="mt-8 rounded-xl bg-red-50 p-4 text-center text-red-700">
            {error.message}
          </p>
        ) : isPending ? (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-96 animate-pulse rounded-lg bg-gray-200"
              />
            ))}
          </div>
        ) : (
          <>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {['all', ...categories].map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelected(category)}
                  aria-pressed={selected === category}
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 text-sm capitalize ${
                    selected === category
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {category.replaceAll('-', ' ')}
                </button>
              ))}
            </div>

            <div className="mt-8">
              {filteredProducts.length > 0 ? (
                <ProductGrid products={filteredProducts} onAdd={onAdd} />
              ) : (
                <p className="text-center text-gray-500">
                  No products match your search.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
}

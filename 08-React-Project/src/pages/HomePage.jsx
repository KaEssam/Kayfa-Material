import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { getProducts, pageSize } from '../api/products';
import Hero from '../components/Hero';
import Pagination from '../components/Pagination';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';
import StatusMsg from '../components/StatusMsg';
import { useDebounce } from '../Hooks/useDebounce';

export default function HomePage() {
  // const [query, setQuery] = useState('');

  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const search = useDebounce(query.trim(), 2000);

  const [selected, setSelected] = useState('all');
  // const { data, error, loading } = useFetch(`${api_url}/products?limit=20`);

  const page = Math.max(1, Number(searchParams.get('page') || 1));
  const { data, isPending, isError, error, refetch } = useQuery({
    // queryFn: () => getProducts(),
    // queryKey: ['products'],
    queryFn: () => getProducts({ search, page }),
    queryKey: ['product', search, page],
  });

  const products = data?.products ?? [];
  const totalPages = Math.ceil((data?.total ?? 0) / pageSize);

  const categories = [...new Set(products.map((product) => product.category))];

  const filteredProducts = products.filter(
    (product) =>
      (selected === 'all' || product.category === selected) &&
      product.title.toLowerCase().includes(query.toLowerCase()),
  );

  function handelQueryChange(value) {
    setSearchParams(value ? { q: value } : {}, { replace: true });
  }

  function handelPageChange(newPage) {
    const params = { page: newPage };
    if (query) {
      params.q = query;
    }
    setSearchParams(params);
  }
  return (
    <>
      <Hero storeName="Kayfa Store" bio="All Things Here" />

      <div
        id="products"
        className="max-w-7xl mx-auto scroll-mt-24 px-4 sm:px-6 lg:px-8 py-12"
      >
        <SearchBar query={query} onQueryChange={handelQueryChange} />

        {isError ? (
          // <p className="mt-8 rounded-xl bg-red-50 p-4 text-center text-red-700">
          //   {error.message}
          // </p>

          <StatusMsg onRetry={fetch}>
            Could not load products. {error.message}
          </StatusMsg>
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
                <>
                  <ProductGrid products={filteredProducts} />
                  <Pagination
                    page={page}
                    totalPages={totalPages}
                    onPageChange={handelPageChange}
                  />
                </>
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

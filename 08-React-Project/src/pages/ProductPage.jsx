import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router';
import { getProduct } from '../api/products';
import StatusMsg from '../components/StatusMsg';
import StockLabel from '../components/StockLabel';

// const api_url = import.meta.env.VITE_API_URL;

export default function ProudctPage({ onAdd }) {
  const { id } = useParams();
  // const {
  //   data: product,
  //   error,
  //   loading,
  // } = useFetch(`${api_url}/products/${id}`);

  const {
    data: product,
    isPending,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProduct(id),
  });
  console.log(product);

  if (isError) {
    if (error.response.status === 404) {
      return (
        <div className="px-6 py-24 text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Product not found
          </h1>
          <Link
            to="/"
            className="mt-6 inline-block rounded-lg bg-indigo-500 px-6 py-3 font-semibold text-white hover:bg-indigo-600"
          >
            Back to products
          </Link>
        </div>
      );
    }
    return <StatusMsg onRetry={refetch}>Could not load data</StatusMsg>;
  }

  if (isPending) {
    return <StatusMsg>Loading...</StatusMsg>;
  }

  const {
    title,
    description,
    category,
    brand,
    price,
    rating,
    stock,
    thumbnail,
  } = product;

  // const inCart = cart.find((item) => item.id === product.id)?.qty ?? 0;
  const soldOut = stock === 0;

  let buttonText = 'Add to cart';
  if (soldOut) buttonText = 'Sold out';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <Link
        to="/"
        className="text-sm font-medium text-gray-500 hover:text-indigo-600"
      >
        Back to products
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-2 bg-white rounded-lg border border-gray-100 p-5 sm:p-8">
        <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-contain p-6"
          />
        </div>

        <div className="flex flex-col">
          <span className="text-sm capitalize text-gray-500">{category}</span>
          <h1 className="mt-3 text-3xl font-bold text-gray-900">{title}</h1>
          {brand && <p className="mt-1 text-gray-500">by {brand}</p>}

          <div className="mt-4 flex items-center gap-3">
            <span className="text-sm text-gray-500">Rating {rating}</span>
            <StockLabel stock={stock} />
          </div>

          <p className="mt-6 text-4xl font-bold text-gray-900">
            ${price.toFixed(2)}
          </p>
          <p className="mt-4 leading-relaxed text-gray-600">{description}</p>

          <div className="mt-8 border-t border-gray-100 pt-6">
            <button
              onClick={() => onAdd(product)}
              disabled={soldOut}
              className="w-full cursor-pointer rounded-lg bg-indigo-500 py-3 font-semibold text-white hover:bg-indigo-600 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              {buttonText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

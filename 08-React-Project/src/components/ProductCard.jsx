import { Link } from 'react-router';
import { useCartStor } from '../store/cartStore';
import StockLabel from './StockLabel';

export default function ProductCard({ product }) {
  const { id, title, category, price, rating, stock, thumbnail } = product;
  const addToCart = useCartStor((state) => state.addToCart);
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white">
      <Link to={`/products/${id}`} className="block aspect-square bg-gray-100">
        <img
          src={thumbnail}
          alt={title}
          loading="lazy"
          className="h-full w-full object-contain p-4"
        />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs capitalize text-gray-500">{category}</span>
        <h3 className="mt-1 line-clamp-2 min-h-12 font-medium text-gray-900">
          <Link to={`/products/${id}`} className="hover:text-indigo-600">
            {title}
          </Link>
        </h3>

        <p className="text-sm text-gray-500">Rating {rating}</p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          <span className="text-lg font-semibold text-gray-900">${price}</span>
          <StockLabel stock={stock} />
        </div>

        <button
          onClick={() => addToCart(product)}
          disabled={stock === 0}
          className="mt-4 w-full cursor-pointer rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {stock === 0 ? 'Sold out' : 'Add to cart'}
        </button>
      </div>
    </article>
  );
}

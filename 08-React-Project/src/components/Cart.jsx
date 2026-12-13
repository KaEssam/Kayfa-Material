import { Link } from 'react-router';
import { useCartStor } from '../store/cartStore';

export default function Cart() {
  const cart = useCartStor((state) => state.cart);
  const addToCart = useCartStor((state) => state.addToCart);
  const decreaseQty = useCartStor((state) => state.decreaseQty);

  const removeFromCart = useCartStor((state) => state.removeFromCart);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cart.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-100 px-6 py-16 text-center">
        <h2 className="text-xl font-semibold text-gray-800">
          Your cart is empty
        </h2>
        <p className="mt-1 mb-6 text-gray-500">
          Add some products and they will show up here.
        </p>
        <Link
          to="/"
          className="inline-block rounded-lg bg-indigo-500 px-6 py-3 font-semibold text-white hover:bg-indigo-600"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3 lg:items-start">
      <ul className="space-y-4 lg:col-span-2">
        {cart.map((item) => (
          <li
            key={item.id}
            className="flex gap-4 bg-white rounded-lg border border-gray-100 p-4"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-24 h-24 shrink-0 rounded-lg bg-gray-100 object-cover"
            />

            <div className="flex-1 min-w-0">
              <span className="text-xs capitalize text-gray-500">
                {item.category}
              </span>
              <h2 className="font-semibold text-gray-800 line-clamp-1">
                {item.title}
              </h2>
              <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
              <div className="mt-2 inline-flex items-center rounded-lg border border-gray-200">
                <button
                  onClick={() => decreaseQty(item.id)}
                  disabled={item.qty === 1}
                  aria-label={`Decrease quantity of ${item.title}`}
                  className="cursor-pointer px-3 py-1 text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  −
                </button>
                <span className="min-w-8 text-center text-sm font-semibold text-gray-800">
                  {item.qty}
                </span>
                <button
                  onClick={() => addToCart(item)}
                  disabled={item.qty >= item.stock}
                  aria-label={`Increase quantity of ${item.title}`}
                  className="cursor-pointer px-3 py-1 text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex flex-col items-end justify-between">
              <p className="text-lg font-bold text-gray-900">
                ${(item.price * item.qty).toFixed(2)}
              </p>
              <button
                onClick={() => removeFromCart(item.id)}
                className="cursor-pointer rounded-lg px-3 py-1 text-sm font-medium text-red-500 hover:bg-red-50"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <aside className="bg-white rounded-lg border border-gray-100 p-6 lg:sticky lg:top-24">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>

        <div className="flex justify-between border-t border-gray-100 py-4 text-lg font-bold text-gray-900">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>

        <Link
          to="/"
          className="block rounded-lg bg-indigo-500 py-3 text-center font-semibold text-white hover:bg-indigo-600"
        >
          Continue shopping
        </Link>
      </aside>
    </div>
  );
}

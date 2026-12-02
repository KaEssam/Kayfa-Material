import Cart from '../components/Cart';

export default function CartPage({ cart, onAdd, onDecrease, onRemove }) {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Your Cart</h1>
        <p className="mt-1 text-gray-500">
          {count} {count === 1 ? 'item' : 'items'}
        </p>
      </div>
      <Cart
        cart={cart}
        onAdd={onAdd}
        onDecrease={onDecrease}
        onRemove={onRemove}
      />
    </div>
  );
}

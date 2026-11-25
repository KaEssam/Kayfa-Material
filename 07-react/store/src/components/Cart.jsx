export default function Cart({ cart, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return (
    <div>
      <ul>
        {cart.map((item) => (
          <li key={item.id}>
            <p>
              {item.title} x {item.qty}
            </p>

            <p>{(item.price * item.qty).toFixed(2)}</p>
            <button onClick={() => onRemove(item.id)} className="text-red-400">
              Remove
            </button>
          </li>
        ))}
      </ul>

      <p>Total:{total}</p>
    </div>
  );
}

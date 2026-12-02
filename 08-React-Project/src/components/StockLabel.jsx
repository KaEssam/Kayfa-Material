const tones = {
  red: 'bg-red-50 text-red-700',
  amber: 'bg-amber-50 text-amber-700',
  green: 'bg-green-50 text-green-700',
};

export default function StockLabel({ stock }) {
  let tone = 'green';
  let text = 'In Stock';

  if (stock === 0) {
    tone = 'red';
    text = 'Out of Stock';
  } else if (stock < 10) {
    tone = 'amber';
    text = `Only ${stock} left`;
  }

  return (
    <span className={`rounded px-2 py-0.5 text-xs ${tones[tone]}`}>{text}</span>
  );
}

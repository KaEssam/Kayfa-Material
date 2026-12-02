import ProductCard from './ProductCard';

export default function ProductGrid({ products, onAdd }) {
  if (products.length === 0) {
    return <h4 className="text-gray-500">No Products here yet.</h4>;
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={onAdd} />
      ))}
    </div>
  );
}

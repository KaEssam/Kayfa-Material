export default function SearchBar({ query, onQueryChange }) {
  return (
    <input
      type="search"
      value={query}
      onChange={(e) => onQueryChange(e.target.value)}
      placeholder="Search products..."
      aria-label="Search products"
      className="mx-auto block w-full max-w-xl rounded-lg border border-gray-300 bg-white px-4 py-2 focus:border-indigo-600"
    />
  );
}

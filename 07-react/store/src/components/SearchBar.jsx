export default function SearchBar({ query, onQueryChange }) {
  return (
    <input
      type="search"
      value={query}
      onChange={(e) => onQueryChange(e.target.value)}
      placeholder="search products..."
      className="border-gray-400 bg-white px-4 py-2"
    />
  );
}

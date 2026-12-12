// Controlled input: the parent owns the search text.
export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      className="search"
      aria-label="Search products"
      placeholder="Search by name, origin or description"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
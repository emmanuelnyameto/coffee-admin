import { useState } from "react";
import { useProducts } from "../context/ProductContext";
import SearchBar from "../components/SearchBar";
import ProductCard from "../components/ProductCard";

export default function ProductList() {
  const { products, loading, error } = useProducts();
  const [term, setTerm] = useState("");

  // Search runs on every keystroke; no extra request needed.
  const query = term.trim().toLowerCase();
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query) ||
      p.origin.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
  );

  return (
    <section>
      <h1>Products</h1>
      <SearchBar value={term} onChange={setTerm} />

      {loading && <p>Loading…</p>}
      {error && <p role="alert">Could not load products. Is the server running?</p>}
      {!loading && !error && filtered.length === 0 && <p>No products match “{term}”.</p>}

      <ul className="grid">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </ul>
    </section>
  );
}